// Deux bases Postgres distinctes (Neon) : une pour les adherents, une pour les clients.
// Variables Vercel : MEMBERS_DATABASE_URL (adherents) et CLIENTS_DATABASE_URL (clients). Sans elles, le site fonctionne comme avant.
import { neon } from "@neondatabase/serverless";
import type { Role } from "./members";
import type { Line, VatMode } from "./billing";

type Row = Record<string, string | number | null>;
type Sql = (strings: TemplateStringsArray, ...values: unknown[]) => Promise<Row[]>;

const conns: Partial<Record<Role, Sql>> = {};
const ready: Partial<Record<Role, Promise<void>>> = {};

function urlFor(role: Role): string {
  const e = process.env;
  const v = role === "client"
    ? e.CLIENTS_DATABASE_URL || e.HCD_CLIENTS_DATABASE_URL || e.HCD_CLIENTS_POSTGRES_URL || e.CLIENTS_POSTGRES_URL
    : e.MEMBERS_DATABASE_URL || e.HCD_MEMBERS_DATABASE_URL || e.HCD_MEMBERS_POSTGRES_URL || e.MEMBERS_POSTGRES_URL;
  return v || "";
}

export const dbConfigured = (role: Role) => Boolean(urlFor(role));

async function schema(sql: Sql, role: Role) {
  if (role === "client") {
    await sql`CREATE TABLE IF NOT EXISTS clients (email text PRIMARY KEY, name text NOT NULL DEFAULT '', status text NOT NULL DEFAULT 'pending', requested_at timestamptz NOT NULL DEFAULT now(), accepted_at timestamptz, expires_at timestamptz)`;
    await sql`CREATE TABLE IF NOT EXISTS interventions (id bigserial PRIMARY KEY, client_email text NOT NULL, done_on date NOT NULL, duration_min int, subject text NOT NULL, report text NOT NULL DEFAULT '', tool text NOT NULL DEFAULT '')`;
    await sql`CREATE TABLE IF NOT EXISTS invoices (id bigserial PRIMARY KEY, client_email text NOT NULL, number text NOT NULL UNIQUE, issued_on date NOT NULL, amount_cents int NOT NULL, status text NOT NULL DEFAULT 'due')`;
    await sql`ALTER TABLE invoices ADD COLUMN IF NOT EXISTS client_name text NOT NULL DEFAULT ''`;
    await sql`ALTER TABLE invoices ADD COLUMN IF NOT EXISTS client_address text NOT NULL DEFAULT ''`;
    await sql`ALTER TABLE invoices ADD COLUMN IF NOT EXISTS client_siren text NOT NULL DEFAULT ''`;
    await sql`ALTER TABLE invoices ADD COLUMN IF NOT EXISTS service_on date`;
    await sql`ALTER TABLE invoices ADD COLUMN IF NOT EXISTS due_on date`;
    await sql`ALTER TABLE invoices ADD COLUMN IF NOT EXISTS lines jsonb`;
    await sql`ALTER TABLE invoices ADD COLUMN IF NOT EXISTS vat_mode text NOT NULL DEFAULT 'franchise'`;
    await sql`CREATE INDEX IF NOT EXISTS interventions_email_idx ON interventions (client_email)`;
    await sql`CREATE INDEX IF NOT EXISTS invoices_email_idx ON invoices (client_email)`;
  } else {
    await sql`CREATE TABLE IF NOT EXISTS adherents (email text PRIMARY KEY, name text NOT NULL DEFAULT '', status text NOT NULL DEFAULT 'pending', requested_at timestamptz NOT NULL DEFAULT now(), accepted_at timestamptz, expires_at timestamptz)`;
    await sql`CREATE TABLE IF NOT EXISTS quiz_scores (id bigserial PRIMARY KEY, email text NOT NULL, domain text NOT NULL, level text NOT NULL DEFAULT '', score int NOT NULL, total int NOT NULL, taken_at timestamptz NOT NULL DEFAULT now())`;
    await sql`CREATE INDEX IF NOT EXISTS quiz_scores_email_idx ON quiz_scores (email)`;
  }
}

async function db(role: Role): Promise<Sql | null> {
  const url = urlFor(role);
  if (!url) return null;
  try {
    if (!conns[role]) conns[role] = neon(url) as unknown as Sql;
    const sql = conns[role] as Sql;
    if (!ready[role]) ready[role] = schema(sql, role).catch((e) => { ready[role] = undefined; throw e; });
    await ready[role];
    return sql;
  } catch (e) {
    console.error("[db] connexion impossible (" + role + ") :", String((e as Error)?.message || e).slice(0, 160));
    return null;
  }
}

/** Enregistre une demande d'acces (statut "pending"), sans jamais retrograder un acces deja actif. */
export async function recordRequest(role: Role, email: string, name: string): Promise<void> {
  const sql = await db(role);
  if (!sql) return;
  try {
    if (role === "client") {
      await sql`INSERT INTO clients (email, name, status) VALUES (${email}, ${name}, 'pending') ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, requested_at = now(), status = CASE WHEN clients.status = 'active' THEN clients.status ELSE 'pending' END`;
    } else {
      await sql`INSERT INTO adherents (email, name, status) VALUES (${email}, ${name}, 'pending') ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, requested_at = now(), status = CASE WHEN adherents.status = 'active' THEN adherents.status ELSE 'pending' END`;
    }
  } catch (e) {
    console.error("[db] recordRequest :", String((e as Error)?.message || e).slice(0, 160));
  }
}

/** Passe la fiche en "active" dans la base du statut accorde, et ferme la demande dans l'autre base. */
export async function recordAccepted(role: Role, email: string, expSeconds: number): Promise<void> {
  const exp = new Date(expSeconds * 1000).toISOString();
  const sql = await db(role);
  if (sql) {
    try {
      if (role === "client") {
        await sql`INSERT INTO clients (email, status, accepted_at, expires_at) VALUES (${email}, 'active', now(), ${exp}) ON CONFLICT (email) DO UPDATE SET status = 'active', accepted_at = now(), expires_at = ${exp}`;
      } else {
        await sql`INSERT INTO adherents (email, status, accepted_at, expires_at) VALUES (${email}, 'active', now(), ${exp}) ON CONFLICT (email) DO UPDATE SET status = 'active', accepted_at = now(), expires_at = ${exp}`;
      }
    } catch (e) {
      console.error("[db] recordAccepted :", String((e as Error)?.message || e).slice(0, 160));
    }
  }
  const other = await db(role === "client" ? "adherent" : "client");
  if (other) {
    try {
      if (role === "client") await other`UPDATE adherents SET status = 'refused' WHERE email = ${email} AND status = 'pending'`;
      else await other`UPDATE clients SET status = 'refused' WHERE email = ${email} AND status = 'pending'`;
    } catch {
      /* sans importance */
    }
  }
}

/** Faux si la fiche existe et n'est plus "active" (revoque, refuse, expire). Vrai si pas de base ou pas de fiche (acces anterieurs). */
export async function isActive(role: Role, email: string): Promise<boolean> {
  const sql = await db(role);
  if (!sql) return true;
  try {
    const rows = role === "client"
      ? await sql`SELECT status, expires_at < now() AS expired FROM clients WHERE email = ${email}`
      : await sql`SELECT status, expires_at < now() AS expired FROM adherents WHERE email = ${email}`;
    if (!rows.length) return true;
    return rows[0].status === "active" && !rows[0].expired;
  } catch {
    return true;
  }
}

export type ClientData = {
  interventions: { done_on: string; duration_min: number | null; subject: string }[];
  invoices: { number: string; issued_on: string; amount_cents: number; status: string }[];
};

/** Interventions et references de factures d'UN client (jamais d'autre adresse que celle du cookie). */
export async function clientData(email: string): Promise<ClientData | null> {
  const sql = await db("client");
  if (!sql) return null;
  try {
    const interventions = (await sql`SELECT to_char(done_on, 'YYYY-MM-DD') AS done_on, duration_min, subject FROM interventions WHERE client_email = ${email} ORDER BY done_on DESC, id DESC LIMIT 8`) as unknown as ClientData["interventions"];
    const invoices = (await sql`SELECT number, to_char(issued_on, 'YYYY-MM-DD') AS issued_on, amount_cents, status FROM invoices WHERE client_email = ${email} ORDER BY issued_on DESC, id DESC LIMIT 12`) as unknown as ClientData["invoices"];
    return { interventions, invoices };
  } catch {
    return null;
  }
}

export async function addScore(email: string, domain: string, level: string, score: number, total: number): Promise<boolean> {
  const sql = await db("adherent");
  if (!sql) return false;
  try {
    await sql`INSERT INTO quiz_scores (email, domain, level, score, total) VALUES (${email}, ${domain}, ${level}, ${score}, ${total})`;
    return true;
  } catch {
    return false;
  }
}

/* ---------- Facturation (base clients uniquement) ---------- */
export type InvoiceRow = {
  number: string;
  client_email: string;
  client_name: string;
  client_address: string;
  client_siren: string;
  issued_on: string;
  service_on: string | null;
  due_on: string | null;
  lines: Line[] | null;
  vat_mode: string;
  amount_cents: number;
  status: string;
};

export async function activeClients(): Promise<{ email: string; name: string }[]> {
  const sql = await db("client");
  if (!sql) return [];
  try {
    return (await sql`SELECT email, name FROM clients WHERE status = 'active' ORDER BY lower(name), email`) as unknown as { email: string; name: string }[];
  } catch {
    return [];
  }
}

export async function recentInvoices(limit = 20): Promise<InvoiceRow[]> {
  const sql = await db("client");
  if (!sql) return [];
  try {
    return (await sql`SELECT i.number, i.client_email, COALESCE(NULLIF(i.client_name, ''), c.name, '') AS client_name, i.client_address, i.client_siren, to_char(i.issued_on, 'YYYY-MM-DD') AS issued_on, to_char(i.service_on, 'YYYY-MM-DD') AS service_on, to_char(i.due_on, 'YYYY-MM-DD') AS due_on, i.lines, i.vat_mode, i.amount_cents, i.status FROM invoices i LEFT JOIN clients c ON c.email = i.client_email ORDER BY i.issued_on DESC, i.id DESC LIMIT ${limit}`) as unknown as InvoiceRow[];
  } catch {
    return [];
  }
}

export async function getInvoice(number: string): Promise<InvoiceRow | null> {
  const sql = await db("client");
  if (!sql) return null;
  try {
    const rows = (await sql`SELECT i.number, i.client_email, COALESCE(NULLIF(i.client_name, ''), c.name, '') AS client_name, i.client_address, i.client_siren, to_char(i.issued_on, 'YYYY-MM-DD') AS issued_on, to_char(i.service_on, 'YYYY-MM-DD') AS service_on, to_char(i.due_on, 'YYYY-MM-DD') AS due_on, i.lines, i.vat_mode, i.amount_cents, i.status FROM invoices i LEFT JOIN clients c ON c.email = i.client_email WHERE i.number = ${number}`) as unknown as InvoiceRow[];
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export type NewInvoice = {
  email: string;
  name: string;
  address: string;
  siren: string;
  issuedOn: string;
  serviceOn: string;
  dueOn: string;
  lines: Line[];
  vat: VatMode;
  amountCents: number;
};

/** Cree la facture avec le numero suivant de l'annee (F-AAAA-NNN, sans trou). Retourne le numero ou null. */
export async function createInvoice(n: NewInvoice): Promise<string | null> {
  const sql = await db("client");
  if (!sql) return null;
  const year = n.issuedOn.slice(0, 4);
  const pattern = "^F-" + year + "-[0-9]+$";
  const json = JSON.stringify(n.lines);
  for (let i = 0; i < 4; i++) {
    try {
      const r = await sql`SELECT COALESCE(MAX(substring(number from 8)::int), 0) + 1 AS n FROM invoices WHERE number ~ ${pattern}`;
      const number = "F-" + year + "-" + String(r[0].n).padStart(3, "0");
      await sql`INSERT INTO invoices (client_email, number, issued_on, amount_cents, status, client_name, client_address, client_siren, service_on, due_on, lines, vat_mode) VALUES (${n.email}, ${number}, ${n.issuedOn}, ${n.amountCents}, 'due', ${n.name}, ${n.address}, ${n.siren}, ${n.serviceOn}, ${n.dueOn}, ${json}::jsonb, ${n.vat})`;
      return number;
    } catch (e) {
      const msg = String((e as Error)?.message || e);
      if (/duplicate|unique|23505/i.test(msg)) continue;
      console.error("[db] createInvoice :", msg.slice(0, 160));
      return null;
    }
  }
  return null;
}

export async function setInvoiceStatus(number: string, status: "due" | "paid"): Promise<boolean> {
  const sql = await db("client");
  if (!sql) return false;
  try {
    const r = await sql`UPDATE invoices SET status = ${status} WHERE number = ${number} RETURNING number`;
    return r.length > 0;
  } catch {
    return false;
  }
}
