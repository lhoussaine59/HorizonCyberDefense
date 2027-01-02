// Forum HCD (serveur uniquement) : messages stockes dans la base des adherents (Neon).
// Aucune nouvelle variable : meme base que l'espace membres (MEMBERS_DATABASE_URL).
import { neon } from "@neondatabase/serverless";

type Row = Record<string, string | number | null>;
type Sql = (strings: TemplateStringsArray, ...values: unknown[]) => Promise<Row[]>;

let conn: Sql | null = null;
let ready: Promise<void> | null = null;

function dbUrl(): string {
  const e = process.env;
  return e.MEMBERS_DATABASE_URL || e.HCD_MEMBERS_DATABASE_URL || e.HCD_MEMBERS_POSTGRES_URL || e.MEMBERS_POSTGRES_URL || "";
}

export const forumConfigured = () => Boolean(dbUrl());

async function db(): Promise<Sql | null> {
  const url = dbUrl();
  if (!url) return null;
  try {
    if (!conn) conn = neon(url) as unknown as Sql;
    const sql = conn;
    if (!ready) {
      ready = (async () => {
        await sql`CREATE TABLE IF NOT EXISTS forum_posts (id bigserial PRIMARY KEY, parent_id bigint, email text NOT NULL, author text NOT NULL, title text NOT NULL DEFAULT '', body text NOT NULL, status text NOT NULL DEFAULT 'visible', reports int NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now())`;
        await sql`CREATE INDEX IF NOT EXISTS forum_posts_parent_idx ON forum_posts (parent_id)`;
        await sql`CREATE TABLE IF NOT EXISTS forum_reports (post_id bigint NOT NULL, email text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (post_id, email))`;
      })().catch((e) => { ready = null; throw e; });
    }
    await ready;
    return sql;
  } catch (e) {
    console.error("[forum] base indisponible :", String((e as Error)?.message || e).slice(0, 160));
    return null;
  }
}

/** Prenom + initiale du nom : "Sophie Martin" -> "Sophie M." (l'e-mail n'est jamais affiche). */
export async function displayName(email: string): Promise<string> {
  const sql = await db();
  let name = "";
  if (sql) {
    try {
      const r = await sql`SELECT name FROM adherents WHERE email = ${email}`;
      name = String(r[0]?.name ?? "");
    } catch {
      name = "";
    }
  }
  const parts = name.replace(/[<>]/g, "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "Membre";
  const first = parts[0].slice(0, 24);
  return parts.length > 1 ? first + " " + parts[parts.length - 1].charAt(0).toUpperCase() + "." : first;
}

/* ---------- Regles : filtre anti-insultes et anti-spam ---------- */
const STEMS = [
  "encul", "enfoir", "connar", "connas", "salaud", "putain", "pute", "nique", "niquer", "batard", "pedale", "tapette", "bougnoul", "youpin", "negre", "fdp", "ntm", "tg",
  "pourriture", "ordure", "abruti", "cretin", "debile", "imbecile", "merde", "fuck", "shit", "bitch", "asshole", "cunt", "nigg", "fagg",
];
const PHRASES = ["ta gueule", "fils de pute", "va te faire foutre", "va te faire enculer", "sale arabe", "sale noir", "sale juif"];
const EXACT = new Set(["salope", "salopes", "salopard", "salopards", "tg", "ntm", "fdp", "con", "cons", "conne", "connes"]);

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s").replace(/@/g, "a").replace(/\$/g, "s");
}

/** Vrai si le texte contient une insulte ou un propos haineux connu. */
export function hasBadWords(text: string): boolean {
  const n = norm(text);
  const flat = n.replace(/[^a-z]+/g, " ").trim();
  if (PHRASES.some((p) => (" " + flat + " ").includes(" " + p))) return true;
  return flat.split(" ").some((w) => {
    if (!w) return false;
    const c = w.replace(/(.)\1{2,}/g, "$1$1").replace(/(.)\1+/g, "$1");
    if (EXACT.has(w) || EXACT.has(c)) return true;
    return STEMS.some((s) => s.length > 3 && (w.startsWith(s) || c.startsWith(s.replace(/(.)\1+/g, "$1"))));
  });
}

/** Trop de liens = spam probable. */
export function looksLikeSpam(text: string): boolean {
  return (text.match(/https?:\/\/|www\./gi) || []).length > 2;
}

/* ---------- Lecture ---------- */
export type Topic = { id: number; title: string; author: string; at: string; replies: number };
export type Post = { id: number; author: string; body: string; at: string; mine: boolean };

export async function listTopics(): Promise<Topic[] | null> {
  const sql = await db();
  if (!sql) return null;
  try {
    const rows = await sql`SELECT p.id, p.title, p.author, to_char(p.created_at at time zone 'Europe/Paris', 'DD/MM/YYYY HH24:MI') AS at, (SELECT count(*) FROM forum_posts r WHERE r.parent_id = p.id AND r.status = 'visible') AS replies FROM forum_posts p WHERE p.parent_id IS NULL AND p.status = 'visible' ORDER BY COALESCE((SELECT max(r.created_at) FROM forum_posts r WHERE r.parent_id = p.id AND r.status = 'visible'), p.created_at) DESC LIMIT 100`;
    return rows.map((r) => ({ id: Number(r.id), title: String(r.title), author: String(r.author), at: String(r.at), replies: Number(r.replies) }));
  } catch {
    return null;
  }
}

export async function getTopic(id: number, viewer: string): Promise<{ topic: Post & { title: string }; replies: Post[] } | null> {
  const sql = await db();
  if (!sql) return null;
  try {
    const t = await sql`SELECT p.id, p.title, p.author, p.body, p.email, to_char(p.created_at at time zone 'Europe/Paris', 'DD/MM/YYYY HH24:MI') AS at FROM forum_posts p WHERE p.id = ${id} AND p.parent_id IS NULL AND p.status = 'visible'`;
    if (!t.length) return null;
    const r = await sql`SELECT p.id, p.author, p.body, p.email, to_char(p.created_at at time zone 'Europe/Paris', 'DD/MM/YYYY HH24:MI') AS at FROM forum_posts p WHERE p.parent_id = ${id} AND p.status = 'visible' ORDER BY p.created_at ASC LIMIT 300`;
    const map = (x: Row): Post => ({ id: Number(x.id), author: String(x.author), body: String(x.body), at: String(x.at), mine: String(x.email) === viewer });
    return { topic: { ...map(t[0]), title: String(t[0].title) }, replies: r.map(map) };
  } catch {
    return null;
  }
}

/* ---------- Ecriture ---------- */
export async function addPost(p: { parent: number | null; email: string; author: string; title: string; body: string }): Promise<number | null> {
  const sql = await db();
  if (!sql) return null;
  try {
    if (p.parent !== null) {
      const ok = await sql`SELECT id FROM forum_posts WHERE id = ${p.parent} AND parent_id IS NULL AND status = 'visible'`;
      if (!ok.length) return null;
    }
    const r = await sql`INSERT INTO forum_posts (parent_id, email, author, title, body) VALUES (${p.parent}, ${p.email}, ${p.author}, ${p.title}, ${p.body}) RETURNING id`;
    return Number(r[0].id);
  } catch (e) {
    console.error("[forum] addPost :", String((e as Error)?.message || e).slice(0, 160));
    return null;
  }
}

/** Un membre signale un message ; a 3 signalements distincts il est masque en attendant votre decision. */
export async function reportPost(id: number, email: string): Promise<boolean> {
  const sql = await db();
  if (!sql) return false;
  try {
    const ex = await sql`SELECT id FROM forum_posts WHERE id = ${id} AND status = 'visible'`;
    if (!ex.length) return false;
    await sql`INSERT INTO forum_reports (post_id, email) VALUES (${id}, ${email}) ON CONFLICT DO NOTHING`;
    await sql`UPDATE forum_posts SET reports = (SELECT count(*) FROM forum_reports WHERE post_id = ${id}) WHERE id = ${id}`;
    await sql`UPDATE forum_posts SET status = 'hidden' WHERE id = ${id} AND reports >= 3 AND status = 'visible'`;
    return true;
  } catch {
    return false;
  }
}

/* ---------- Administration (proprietaire) ---------- */
export type AdminPost = { id: number; parent: number | null; author: string; email: string; title: string; body: string; status: string; reports: number; at: string };

export async function adminList(): Promise<AdminPost[]> {
  const sql = await db();
  if (!sql) return [];
  try {
    const rows = await sql`SELECT p.id, p.parent_id, p.author, p.email, p.title, p.body, p.status, p.reports, to_char(p.created_at at time zone 'Europe/Paris', 'DD/MM/YYYY HH24:MI') AS at FROM forum_posts p ORDER BY (p.status = 'hidden' OR p.reports > 0) DESC, p.created_at DESC LIMIT 150`;
    return rows.map((r) => ({ id: Number(r.id), parent: r.parent_id === null ? null : Number(r.parent_id), author: String(r.author), email: String(r.email), title: String(r.title), body: String(r.body), status: String(r.status), reports: Number(r.reports), at: String(r.at) }));
  } catch {
    return [];
  }
}

export async function adminSet(id: number, action: "hide" | "show" | "delete"): Promise<boolean> {
  const sql = await db();
  if (!sql) return false;
  try {
    if (action === "delete") {
      await sql`DELETE FROM forum_reports WHERE post_id = ${id} OR post_id IN (SELECT id FROM forum_posts WHERE parent_id = ${id})`;
      await sql`DELETE FROM forum_posts WHERE id = ${id} OR parent_id = ${id}`;
    } else if (action === "hide") {
      await sql`UPDATE forum_posts SET status = 'hidden' WHERE id = ${id}`;
    } else {
      await sql`UPDATE forum_posts SET status = 'visible', reports = 0 WHERE id = ${id}`;
      await sql`DELETE FROM forum_reports WHERE post_id = ${id}`;
    }
    return true;
  } catch {
    return false;
  }
}
