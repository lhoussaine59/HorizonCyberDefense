// API du forum : reservee aux membres acceptes (cookie de l'espace membres).
import { isActive } from "../../_lib/db";
import { addPost, displayName, forumConfigured, getTopic, hasBadWords, listTopics, looksLikeSpam, reportPost } from "../../_lib/forum";
import { clientIp, esc, limited, memberInfoFromRequest, ownerAddress, sendMail, siteUrl } from "../../_lib/members";

const H = { "Cache-Control": "no-store" };
const J = (o: unknown, status = 200) => Response.json(o, { status, headers: H });

async function who(req: Request): Promise<string | null> {
  const m = memberInfoFromRequest(req);
  if (!m) return null;
  return (await isActive(m.role, m.email)) ? m.email : null;
}

export async function GET(req: Request) {
  const email = await who(req);
  if (!email) return J({ error: "auth" }, 401);
  if (!forumConfigured()) return J({ error: "not_configured" }, 503);
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (Number.isInteger(id) && id > 0) {
    const t = await getTopic(id, email);
    return t ? J(t) : J({ error: "not_found" }, 404);
  }
  const topics = await listTopics();
  return topics ? J({ topics }) : J({ error: "unavailable" }, 503);
}

const clean = (v: unknown, max: number) => String(v ?? "").replace(/\r\n/g, "\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max);

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.get("host")) return J({ error: "forbidden" }, 403);
    } catch {
      return J({ error: "forbidden" }, 403);
    }
  }
  const email = await who(req);
  if (!email) return J({ error: "auth" }, 401);
  if (!forumConfigured()) return J({ error: "not_configured" }, 503);
  if (limited("forum:" + email, 6, 10 * 60 * 1000) || limited("forumip:" + clientIp(req), 20, 10 * 60 * 1000)) return J({ error: "rate_limited" }, 429);

  let b: Record<string, unknown> = {};
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return J({ error: "invalid" }, 400);
  }

  if (b.action === "report") {
    const id = Number(b.id);
    if (!Number.isInteger(id) || id <= 0) return J({ error: "invalid" }, 400);
    const ok = await reportPost(id, email);
    if (ok) {
      try {
        await sendMail({
          to: ownerAddress(),
          subject: "[HCD Forum] Message signalé",
          text: `Un membre a signalé un message du forum (n° ${id}).\nModération : ${siteUrl()}/admin/forum`,
          html: `<p>Un membre a signal&eacute; un message du forum (n&deg; ${id}).</p><p><a href="${esc(siteUrl())}/admin/forum">Ouvrir la mod&eacute;ration</a></p>`,
        });
      } catch {
        /* le signalement reste enregistre meme si l'e-mail echoue */
      }
    }
    return ok ? J({ ok: true }) : J({ error: "not_found" }, 404);
  }

  if (b.rules !== true) return J({ error: "rules_not_accepted" }, 422);
  const isReply = b.action === "reply";
  const parent = isReply ? Number(b.topic) : null;
  if (isReply && (!Number.isInteger(parent) || (parent as number) <= 0)) return J({ error: "invalid" }, 400);
  const title = isReply ? "" : clean(b.title, 120).replace(/\n+/g, " ");
  const body = clean(b.body, 3000);
  if (body.length < 2 || (!isReply && title.length < 3)) return J({ error: "invalid" }, 400);
  if (hasBadWords(title + " " + body)) return J({ error: "bad_words" }, 422);
  if (looksLikeSpam(title + " " + body)) return J({ error: "spam" }, 422);

  const id = await addPost({ parent, email, author: await displayName(email), title, body });
  return id ? J({ ok: true, id }) : J({ error: "failed" }, 500);
}
