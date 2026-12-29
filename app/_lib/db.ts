// Deux bases Postgres distinctes (Neon) : une pour les adherents, une pour les clients.
// Variables Vercel : MEMBERS_DATABASE_URL (adherents) et CLIENTS_DATABASE_URL (clients). Sans elles, le site fonctionne comme avant.
import { neon } from "@neondatabase/serverless";
import type { Role } from "./members";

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
