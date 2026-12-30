// PDF d'une facture : visible par vous (administration) ou par le client concerne uniquement.
import { getInvoice, isActive } from "../../../_lib/db";
import { buildInvoicePdf } from "../../../_lib/invoicePdf";
import { isAdminRequest, memberInfoFromRequest } from "../../../_lib/members";

export async function GET(req: Request) {
  const n = new URL(req.url).searchParams.get("n") || "";
  const H = { "Cache-Control": "no-store" };
  if (!/^F-\d{4}-\d{3,6}$/.test(n)) return Response.json({ error: "invalid" }, { status: 400, headers: H });
  const inv = await getInvoice(n);
  if (!inv) return Response.json({ error: "not_found" }, { status: 404, headers: H });
  let allowed = isAdminRequest(req);
  if (!allowed) {
    const m = memberInfoFromRequest(req);
    allowed = Boolean(m && m.role === "client" && m.email === inv.client_email && (await isActive("client", m.email)));
  }
  if (!allowed) return Response.json({ error: "forbidden" }, { status: 403, headers: H });
  const bytes = await buildInvoicePdf(inv);
  return new Response(Buffer.from(bytes), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${inv.number}.pdf"`, "Cache-Control": "private, no-store" },
  });
}
