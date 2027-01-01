// Verification humaine : GET = nouvelle operation ; POST = controle (operation + Turnstile) -> laissez-passer signe.
import { checkAnswer, humanConfigured, humanIp, humanLimited, issuePass, newChallenge, verifyTurnstile } from "../../_lib/humain";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET(req: Request) {
  const ip = humanIp(req);
  if (!humanConfigured()) return Response.json({ error: "not_configured" }, { status: 503, headers: NO_STORE });
  if (humanLimited("g:" + ip, 30)) return Response.json({ error: "rate_limited" }, { status: 429, headers: NO_STORE });
  return Response.json(newChallenge(), { headers: NO_STORE });
}

export async function POST(req: Request) {
  const ip = humanIp(req);
  if (!humanConfigured()) return Response.json({ error: "not_configured" }, { status: 503, headers: NO_STORE });
  if (humanLimited("p:" + ip, 20)) return Response.json({ error: "rate_limited" }, { status: 429, headers: NO_STORE });
  let b: Record<string, unknown> = {};
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid" }, { status: 400, headers: NO_STORE });
  }
  if (!checkAnswer(b.ch, b.ans)) return Response.json({ error: "wrong" }, { status: 400, headers: NO_STORE });
  if (!(await verifyTurnstile(b.cf, ip))) return Response.json({ error: "turnstile" }, { status: 403, headers: NO_STORE });
  return Response.json({ pass: issuePass(ip) }, { headers: NO_STORE });
}
