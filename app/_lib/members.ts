// Outils de l'espace membres HCD Academy (serveur uniquement).
// Variables : MEMBERS_SECRET (obligatoire, 16+ caracteres), SMTP_USER / SMTP_PASS (deja utilises par le formulaire),
// CONTACT_TO (facultatif), SITE_URL (facultatif), MEMBERS_DAYS (duree d'acces, 365 par defaut),
// MEMBERS_REVOKED (facultatif : adresses retirees, separees par des virgules).
import { createHmac, timingSafeEqual } from "node:crypto";
import nodemailer from "nodemailer";

export const COOKIE = "hcd_member";

function secret(): string {
  const s = process.env.MEMBERS_SECRET;
  if (!s || s.length < 16) throw new Error("members_not_configured");
  return s;
}

export function configured(): boolean {
  return Boolean(process.env.MEMBERS_SECRET && process.env.MEMBERS_SECRET.length >= 16 && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function sign(data: string): string {
  return createHmac("sha256", secret()).update(data).digest("base64url");
}

export function same(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export const cleanEmail = (v: unknown) => String(v ?? "").trim().toLowerCase().slice(0, 200);
export const oneLine = (v: unknown, max: number) => String(v ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max);
export const validEmail = (e: string) => /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(e);
export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function siteUrl(): string {
  return (process.env.SITE_URL || "https://www.horizoncyberdefense.fr").replace(/\/+$/, "");
}

export function accessDays(): number {
  const n = Number(process.env.MEMBERS_DAYS);
  return n > 0 && n <= 3650 ? Math.floor(n) : 365;
}

export function revoked(email: string): boolean {
  return (process.env.MEMBERS_REVOKED || "").toLowerCase().split(/[\s,;]+/).filter(Boolean).includes(email);
}

/** Jeton du lien "Accepter" envoye au proprietaire. */
export const approveToken = (email: string) => sign("approve|" + email);
export type Role = "adherent" | "client";
export const cleanRole = (v: unknown): Role => (String(v ?? "").trim().toLowerCase() === "client" ? "client" : "adherent");

/** Jeton du lien d'acces envoye a l'abonne (valable jusqu'a exp, en secondes). Le statut client est signe ; adherent = format historique. */
export const accessToken = (email: string, exp: number, role: Role = "adherent") =>
  sign("access|" + email + "|" + exp + (role === "client" ? "|client" : ""));

export function cookieValue(email: string, exp: number, role: Role = "adherent"): string {
  const base = `${Buffer.from(email).toString("base64url")}.${exp}.${sign("cookie|" + email + "|" + exp + (role === "client" ? "|client" : ""))}`;
  return role === "client" ? base + ".c" : base;
}

/** Retourne l'adresse et le statut de l'abonne si le cookie est valide, sinon null. */
export function memberInfoFromRequest(req: Request): { email: string; role: Role } | null {
  try {
    const raw = req.headers.get("cookie") || "";
    const found = raw.split(/;\s*/).find((c) => c.startsWith(COOKIE + "="));
    if (!found) return null;
    const parts = found.slice(COOKIE.length + 1).split(".");
    if (parts.length !== 3 && parts.length !== 4) return null;
    const role: Role = parts.length === 4 ? "client" : "adherent";
    if (parts.length === 4 && parts[3] !== "c") return null;
    const email = Buffer.from(parts[0], "base64url").toString("utf8");
    const exp = Number(parts[1]);
    if (!validEmail(email) || !Number.isFinite(exp) || exp * 1000 < Date.now()) return null;
    if (!same(sign("cookie|" + email + "|" + exp + (role === "client" ? "|client" : "")), parts[2])) return null;
    if (revoked(email)) return null;
    return { email, role };
  } catch {
    return null;
  }
}

/** Retourne l'adresse de l'abonne (adherent ou client) si le cookie est valide, sinon null. */
export function memberFromRequest(req: Request): string | null {
  return memberInfoFromRequest(req)?.email ?? null;
}

const hits = new Map<string, number[]>();
export function limited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export function clientIp(req: Request): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "inconnu";
}

export const ownerAddress = () => process.env.CONTACT_TO || process.env.SMTP_USER || "";

export async function sendMail(o: { to: string; subject: string; text: string; html: string; replyTo?: string }) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) throw new Error("smtp_not_configured");
  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.mail.ovh.net",
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10000,
    socketTimeout: 15000,
  });
  await transporter.sendMail({ from: `"HCD Academy" <${user}>`, ...o });
}

/** Petite page HTML (reponses aux liens des e-mails). */
export function htmlPage(title: string, body: string, status = 200): Response {
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#061126;color:#fff;font-family:Arial,sans-serif;padding:20px}
main{max-width:520px;background:#0c1d39;border:1px solid #244c80;border-radius:18px;padding:34px;text-align:center}
h1{font-size:24px;margin:0 0 14px}p{color:#b8d1ee;line-height:1.7}
button,a.b{display:inline-block;margin-top:18px;border:0;border-radius:10px;background:linear-gradient(110deg,#00c8ef,#087afa);color:#fff;padding:15px 26px;font-size:16px;font-weight:700;cursor:pointer;text-decoration:none}
</style></head><body><main><h1>${esc(title)}</h1>${body}</main></body></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

/* ---------- Acces administration (proprietaire seul) ---------- */
export const ADMIN_COOKIE = "hcd_admin";
export const adminLinkToken = (exp: number) => sign("admin-link|" + exp);
export const adminCookieValue = (exp: number) => `${exp}.${sign("admin-cookie|" + exp)}`;

export function isAdminRequest(req: Request): boolean {
  try {
    const raw = req.headers.get("cookie") || "";
    const found = raw.split(/;\s*/).find((c) => c.startsWith(ADMIN_COOKIE + "="));
    if (!found) return false;
    const [expS, sig] = found.slice(ADMIN_COOKIE.length + 1).split(".");
    const exp = Number(expS);
    if (!sig || !Number.isFinite(exp) || exp * 1000 < Date.now()) return false;
    return same(sign("admin-cookie|" + exp), sig);
  } catch {
    return false;
  }
}
