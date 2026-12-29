import { memberInfoFromRequest } from "../../../_lib/members";

export async function GET(req: Request) {
  const m = memberInfoFromRequest(req);
  return Response.json({ member: m !== null, role: m ? m.role : null }, { headers: { "Cache-Control": "no-store" } });
}
