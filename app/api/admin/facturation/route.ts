// Administration de la facturation (proprietaire seul : cookie signe obtenu par le lien envoye a votre e-mail).
import { activeClients, createInvoice, dbConfigured, recentInvoices, setInvoiceStatus } from "../../../_lib/db";
import { SERVICES, addDays, todayParis, totals, type Line } from "../../../_lib/billing";
import { issuerComplete, vatMention, vatMode } from "../../../_lib/issuer";
import { cleanEmail, isAdminRequest, limited, clientIp, oneLine } from "../../../_lib/members";

const H = { "Cache-Control": "no-store" };
const isDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

export async function GET(req: Request) {
  if (!isAdminRequest(req)) return Response.json({ error: "forbidden" }, { status: 403, headers: H });
  const [clients, invoices] = await Promise.all([activeClients(), recentInvoices(20)]);
  const today = todayParis();
  return Response.json(
    { dbOk: dbConfigured("client"), issuerOk: issuerComplete(), vat: vatMode(), vatMention: vatMention(today), today, services: SERVICES, clients, invoices },
    { headers: H },
  );
}

export async function POST(req: Request) {
  if (!isAdminRequest(req)) return Response.json({ error: "forbidden" }, { status: 403, headers: H });
  if (limited("facture:" + clientIp(req), 30, 10 * 60 * 1000)) return Response.json({ error: "rate_limited" }, { status: 429, headers: H });
  let b: Record<string, unknown> = {};
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid" }, { status: 400, headers: H });
  }
  const email = cleanEmail(b.email);
  const clients = await activeClients();
  const client = clients.find((c) => c.email === email);
  if (!client) return Response.json({ error: "client_unknown" }, { status: 400, headers: H });

  const raw = Array.isArray(b.lines) ? (b.lines as Record<string, unknown>[]) : [];
  if (raw.length < 1 || raw.length > 10) return Response.json({ error: "lines" }, { status: 400, headers: H });
  const lines: Line[] = [];
  for (const l of raw) {
    const label = oneLine(l.label, 140);
    const qty = Math.round(Number(l.qty) * 100) / 100;
    const unit_cents = Math.round(Number(l.unit_cents));
    const unit = oneLine(l.unit, 20);
    if (!label || !(qty > 0 && qty <= 1000) || !Number.isFinite(unit_cents) || unit_cents < 0 || unit_cents > 10_000_000) {
      return Response.json({ error: "lines" }, { status: 400, headers: H });
    }
    lines.push({ label, qty, unit, unit_cents });
  }

  const issuedOn = todayParis();
  const serviceOn = isDate(b.service_on) ? b.service_on : issuedOn;
  const days = [0, 15, 30, 45, 60].includes(Number(b.due_days)) ? Number(b.due_days) : 30;
  const vat = vatMode();
  const t = totals(lines, vat);
  if (t.ttc <= 0 || t.ttc > 100_000_000) return Response.json({ error: "amount" }, { status: 400, headers: H });
  const siren = String(b.siren ?? "").replace(/\s+/g, "").slice(0, 14);
  if (siren && !/^\d{9}(\d{5})?$/.test(siren)) return Response.json({ error: "siren" }, { status: 400, headers: H });

  const number = await createInvoice({
    email,
    name: client.name,
    address: String(b.address ?? "").replace(/[\t]+/g, " ").trim().slice(0, 300),
    siren,
    issuedOn,
    serviceOn,
    dueOn: addDays(issuedOn, days),
    lines,
    vat,
    amountCents: t.ttc,
  });
  if (!number) return Response.json({ error: "db" }, { status: 502, headers: H });
  return Response.json({ ok: true, number }, { headers: H });
}

export async function PATCH(req: Request) {
  if (!isAdminRequest(req)) return Response.json({ error: "forbidden" }, { status: 403, headers: H });
  let b: Record<string, unknown> = {};
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid" }, { status: 400, headers: H });
  }
  const number = String(b.number ?? "");
  const status = b.status === "paid" ? "paid" : b.status === "due" ? "due" : null;
  if (!/^F-\d{4}-\d{3,6}$/.test(number) || !status) return Response.json({ error: "invalid" }, { status: 400, headers: H });
  const ok = await setInvoiceStatus(number, status);
  return ok ? Response.json({ ok: true }, { headers: H }) : Response.json({ error: "db" }, { status: 502, headers: H });
}
