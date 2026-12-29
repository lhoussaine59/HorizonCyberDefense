import { isActive } from "../../../_lib/db";
import { memberInfoFromRequest } from "../../../_lib/members";

export async function GET(req: Request) {
  const m = memberInfoFromRequest(req);
  const ok = m !== null && (await isActive(m.role, m.email));
  return Response.json({ member: ok, role: ok && m ? m.role : null }, { headers: { "Cache-Control": "no-store" } });
}
