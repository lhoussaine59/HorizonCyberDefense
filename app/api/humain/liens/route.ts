// Liens Teams / Slack : connus seulement du serveur, donnes apres verification humaine.
import { humanIp, humanLimited, verifyPass } from "../../../_lib/humain";

const NO_STORE = { "Cache-Control": "no-store" };
const T_RAW = process.env.NEXT_PUBLIC_TEAMS_URL ?? "";
const S_RAW = process.env.NEXT_PUBLIC_SLACK_URL ?? "";
const TEAMS = /^https:\/\/teams\.(microsoft|live)\.com\/\S+$/.test(T_RAW) ? T_RAW : "";
const SLACK = /^https:\/\/([a-z0-9-]+\.)?slack\.com\/\S+$/.test(S_RAW) ? S_RAW : "";

export async function GET(req: Request) {
  const ip = humanIp(req);
  if (humanLimited("l:" + ip, 120)) return Response.json({ teams: false, slack: false }, { status: 429, headers: NO_STORE });
  return Response.json({ teams: Boolean(TEAMS), slack: Boolean(SLACK) }, { headers: NO_STORE });
}

export async function POST(req: Request) {
  const ip = humanIp(req);
  if (humanLimited("lp:" + ip, 30)) return Response.json({ error: "rate_limited" }, { status: 429, headers: NO_STORE });
  let b: Record<string, unknown> = {};
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid" }, { status: 400, headers: NO_STORE });
  }
  if (!verifyPass(b.pass, ip)) return Response.json({ error: "human" }, { status: 403, headers: NO_STORE });
  return Response.json({ teams: TEAMS, slack: SLACK }, { headers: NO_STORE });
}
