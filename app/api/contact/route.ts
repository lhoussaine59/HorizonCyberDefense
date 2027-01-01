// Formulaire de contact HCD : envoi d'un e-mail via la boite Zimbra OVH (SMTP).
// Variables a definir dans .env.local et dans Vercel (Settings > Environment Variables) :
//   SMTP_USER  = adresse complete de la boite qui envoie (ex. contact@horizoncyberdefense.fr)
//   SMTP_PASS  = mot de passe de cette boite
//   CONTACT_TO = (facultatif) adresse qui recoit les messages ; par defaut SMTP_USER
//   SMTP_HOST  = (facultatif) smtp.mail.ovh.net par defaut ; SMTP_PORT = 465 par defaut
import nodemailer from "nodemailer"; import { humanIp, verifyPass } from "../../_lib/humain";

const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const oneLine = (v: unknown, max: number) =>
  String(v ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max);

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(req: Request) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    console.error("[contact] SMTP_USER ou SMTP_PASS absent : variables non definies ou pas de redeploiement");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "inconnu";
  if (limited(ip)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  let b: Record<string, unknown> = {};
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Piege anti-robots : champ cache qui doit rester vide (on repond OK sans rien envoyer)
  if (oneLine(b.website, 50)) {
    return Response.json({ ok: true });
  }

  if (!verifyPass(b.human, humanIp(req))) return Response.json({ error: "human" }, { status: 403 }); const name = oneLine(b.name, 100);
  const email = oneLine(b.email, 200);
  const company = oneLine(b.company, 120);
  const phone = oneLine(b.phone, 40);
  const who = oneLine(b.who, 60);
  const topic = oneLine(b.topic, 60);
  const concern = oneLine(b.concern, 80);
  const when = oneLine(b.when, 60);
  const message = String(b.message ?? "").trim().slice(0, 3000);
  const consent = b.consent === true || b.consent === "on";

  if (!name || !message || !consent || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.mail.ovh.net",
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10000,
    socketTimeout: 15000,
  });

  const lines = [
    `Nom : ${name}`,
    `E-mail : ${email}`,
    `Entreprise : ${company || "-"}`,
    `Telephone : ${phone || "-"}`,
    `Profil : ${who || "-"}`,
    `Sujet : ${topic || "-"}`,
    `Preoccupation : ${concern || "-"}`,
    `Meilleur moment pour rappeler : ${when || "-"}`,
    "",
    message,
  ];

  try {
    await transporter.sendMail({
      from: `"Site HCD" <${user}>`,
      to: process.env.CONTACT_TO || user,
      replyTo: email,
      subject: `[Site HCD] ${topic || "Contact"} - ${name}`,
      text: lines.join("\n"),
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">${lines
        .map((l) => esc(l))
        .join("<br>")}</div>`,
    });
  } catch (e) {
    // Trace visible dans Vercel > Logs (jamais le mot de passe)
    const err = e as { code?: string; responseCode?: number; command?: string; message?: string };
    console.error("[contact] envoi SMTP refuse :", err.code, err.responseCode, err.command, String(err.message || "").slice(0, 200));
    return Response.json({ error: "send_failed", code: err.code ?? null, smtp: err.responseCode ?? null }, { status: 502 });
  }
  return Response.json({ ok: true });
}

// Controle rapide dans le navigateur :
//   /api/contact              -> les variables sont-elles definies ?
//   /api/contact?test=1       -> test de connexion a OVH (aucun mail envoye)
//   /api/contact?test=send    -> envoie un mail de test a votre boite
export async function GET(req: Request) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const mode = new URL(req.url).searchParams.get("test");
  const base = { route: "ok", smtp_user_defini: Boolean(user), smtp_pass_defini: Boolean(pass) };
  if (!mode) return Response.json(base);
  if (!user || !pass) return Response.json({ ...base, test: "impossible : SMTP_USER ou SMTP_PASS absent (ajoutez-les puis redeployez)" }, { status: 503 });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "inconnu";
  if (limited("test:" + ip)) return Response.json({ ...base, test: "trop d'essais, attendez 10 minutes" }, { status: 429 });

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.mail.ovh.net",
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10000,
    socketTimeout: 15000,
  });
  try {
    await transporter.verify();
    if (mode === "send") {
      await transporter.sendMail({
        from: `"Site HCD" <${user}>`,
        to: process.env.CONTACT_TO || user,
        subject: "[Site HCD] Test de messagerie reussi",
        text: "Si vous lisez ce message, l'envoi depuis Vercel vers votre boite fonctionne.",
      });
      return Response.json({ ...base, test: "OK : connexion reussie et mail de test envoye. Regardez votre boite." });
    }
    return Response.json({ ...base, test: "OK : connexion a OVH reussie (identifiant et mot de passe acceptes)." });
  } catch (e) {
    const err = e as { code?: string; responseCode?: number; message?: string };
    console.error("[contact] test SMTP :", err.code, err.responseCode, String(err.message || "").slice(0, 200));
    const hint = err.code === "EAUTH"
      ? "OVH refuse l'identifiant ou le mot de passe : verifiez SMTP_USER (adresse complete) et SMTP_PASS, puis redeployez."
      : err.code === "ETIMEDOUT" || err.code === "ECONNECTION" || err.code === "ESOCKET"
      ? "Connexion impossible a OVH : essayez SMTP_HOST = ssl0.ovh.net."
      : "Voir les Logs de Vercel pour le detail.";
    return Response.json({ ...base, test: "ECHEC", code: err.code ?? null, smtp: err.responseCode ?? null, conseil: hint }, { status: 502 });
  }
}
