// Moderation du forum (proprietaire seul : cookie d'administration).
import { adminList, adminSet } from "../../../_lib/forum";
import { isAdminRequest } from "../../../_lib/members";

const H = { "Cache-Control": "no-store" };

export async function GET(req: Request) {
  if (!isAdminRequest(req)) return Response.json({ error: "forbidden" }, { status: 403, headers: H });
  return Response.json({ posts: await adminList() }, { headers: H });
}

export async function POST(req: Request) {
  if (!isAdminRequest(req)) return Response.json({ error: "forbidden" }, { status: 403, headers: H });
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.get("host")) return Response.json({ error: "forbidden" }, { status: 403, headers: H });
    } catch {
      return Response.json({ error: "forbidden" }, { status: 403, headers: H });
    }
  }
  let b: Record<string, unknown> = {};
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid" }, { status: 400, headers: H });
  }
  const id = Number(b.id);
  const action = b.action;
  if (!Number.isInteger(id) || id <= 0 || (action !== "hide" && action !== "show" && action !== "delete")) return Response.json({ error: "invalid" }, { status: 400, headers: H });
  return Response.json({ ok: await adminSet(id, action) }, { headers: H });
}
