import { memberFromRequest } from "../../../_lib/members";

export async function GET(req: Request) {
  return Response.json({ member: memberFromRequest(req) !== null }, { headers: { "Cache-Control": "no-store" } });
}
