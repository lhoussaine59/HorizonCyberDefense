// Verification "je suis un humain" : operation signee + Cloudflare Turnstile (si configure).
// Variables Vercel : HUMAN_SECRET (obligatoire), TURNSTILE_SECRET (facultatif : sans elle, seule l'operation est exigee).
import { createHmac, randomBytes, randomInt, timingSafeEqual } from "crypto";

const CH_TTL = 5 * 60 * 1000;
const PASS_TTL = 10 * 60 * 1000;

export const humanConfigured = () => Boolean(process.env.HUMAN_SECRET);

function sign(data: string): string {
  return createHmac("sha256", process.env.HUMAN_SECRET || "").update(data).digest("base64url");
}

function same(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function humanIp(req: Request): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "inconnu";
}

export function newChallenge() {
  const add = randomInt(0, 2) === 0;
  let a = add ? randomInt(2, 13) : randomInt(6, 16);
  const b = add ? randomInt(2, 13) : randomInt(1, a);
  if (!add && b >= a) a = b + 1;
  const exp = Date.now() + CH_TTL;
  const payload = [a, add ? "p" : "m", b, exp, randomBytes(6).toString("hex")].join(".");
  return { ch: payload + "~" + sign("c|" + payload), a, b, op: add ? "+" : "-" };
}

export function checkAnswer(ch: unknown, ans: unknown): boolean {
  if (typeof ch !== "string" || !humanConfigured()) return false;
  const i = ch.lastIndexOf("~");
  if (i < 0) return false;
  const payload = ch.slice(0, i);
  if (!same(ch.slice(i + 1), sign("c|" + payload))) return false;
  const [a, op, b, exp] = payload.split(".");
  if (!(Number(exp) > Date.now())) return false;
  const want = op === "p" ? Number(a) + Number(b) : Number(a) - Number(b);
  const got = String(ans ?? "").trim();
  return /^-?\d{1,3}$/.test(got) && Number(got) === want;
}

export function issuePass(ip: string): string {
  const exp = Date.now() + PASS_TTL;
  return exp + "~" + sign("p|" + exp + "|" + ip);
}

export function verifyPass(pass: unknown, ip: string): boolean {
  if (typeof pass !== "string" || !humanConfigured()) return false;
  const i = pass.indexOf("~");
  if (i < 0) return false;
  const exp = pass.slice(0, i);
  if (!(Number(exp) > Date.now())) return false;
  return same(pass.slice(i + 1), sign("p|" + exp + "|" + ip));
}

export async function verifyTurnstile(token: unknown, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) return true;
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip !== "inconnu") body.set("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
    });
    const d = (await r.json()) as { success?: boolean };
    return d.success === true;
  } catch {
    return false;
  }
}

const hits = new Map<string, number[]>();
export function humanLimited(key: string, max: number, windowMs = 10 * 60 * 1000): boolean {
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
