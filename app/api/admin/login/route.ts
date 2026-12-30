// Connexion a l'administration : un lien a usage court est envoye UNIQUEMENT a l'adresse du proprietaire.
import { ADMIN_COOKIE, adminCookieValue, adminLinkToken, clientIp, configured, esc, htmlPage, limited, ownerAddress, same, sendMail, siteUrl } from "../../../_lib/members";

export async function POST(req: Request) {
  if (!configured()) return Response.json({ error: "not_configured" }, { status: 503 });
  if (limited("admin:" + clientIp(req), 3, 10 * 60 * 1000)) return Response.json({ error: "rate_limited" }, { status: 429 });
  const exp = Math.floor(Date.now() / 1000) + 15 * 60;
  const link = `${siteUrl()}/api/admin/login?x=${exp}&t=${adminLinkToken(exp)}`;
  try {
    await sendMail({
      to: ownerAddress(),
      subject: "[HCD] Connexion à l'administration",
      text: `Pour ouvrir l'administration de facturation (lien valable 15 minutes) :\n${link}\n\nSi vous n'etes pas a l'origine de cette demande, ignorez ce message.`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6"><p><b>Connexion &agrave; l'administration HCD</b></p><p><a href="${esc(link)}" style="background:#087afa;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Ouvrir l'administration</a></p><p style="color:#666">Lien valable 15 minutes. Si vous n'&ecirc;tes pas &agrave; l'origine de cette demande, ignorez ce message.</p></div>`,
    });
  } catch (e) {
    console.error("[admin] envoi du lien refuse :", String((e as Error)?.message || e).slice(0, 160));
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}

export async function GET(req: Request) {
  const u = new URL(req.url);
  const exp = Number(u.searchParams.get("x"));
  const token = u.searchParams.get("t") || "";
  const now = Math.floor(Date.now() / 1000);
  let ok = false;
  try {
    ok = Number.isFinite(exp) && exp > now && same(adminLinkToken(exp), token);
  } catch {
    ok = false;
  }
  if (!ok) return htmlPage("Lien invalide ou expiré", `<p>Demandez un nouveau lien depuis la page d'administration.</p><a class="b" href="/admin">Retour</a>`, 400);
  const session = now + 8 * 3600;
  return new Response(null, {
    status: 302,
    headers: {
      Location: "/admin",
      "Set-Cookie": `${ADMIN_COOKIE}=${adminCookieValue(session)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${8 * 3600}`,
      "Cache-Control": "no-store",
    },
  });
}
