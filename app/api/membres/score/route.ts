// Enregistre le score d'un quiz pour un adherent connecte (declaratif : le calcul se fait dans le navigateur).
import { addScore, isActive } from "../../../_lib/db";
import { clientIp, limited, memberInfoFromRequest, oneLine } from "../../../_lib/members";

export async function POST(req: Request) {
  const m = memberInfoFromRequest(req);
  if (!m || m.role !== "adherent" || !(await isActive(m.role, m.email))) return Response.json({ error: "members_only" }, { status: 401 });
  if (limited("score:" + m.email + clientIp(req), 30, 60 * 60 * 1000)) return Response.json({ error: "rate_limited" }, { status: 429 });
  let b: Record<string, unknown> = {};
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const domain = oneLine(b.domain, 60);
  const level = oneLine(b.level, 30);
  const score = Number(b.score);
  const total = Number(b.total);
  if (!domain || !Number.isInteger(score) || !Number.isInteger(total) || total < 1 || total > 100 || score < 0 || score > total) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const ok = await addScore(m.email, domain, level, score, total);
  return Response.json({ ok }, { headers: { "Cache-Control": "no-store" } });
}
