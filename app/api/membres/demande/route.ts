// Etape 1 : un visiteur demande l'acces membre. Vous recevez un e-mail avec un bouton "Accepter".
import { recordRequest } from "../../../_lib/db"; import { humanIp, verifyPass } from "../../../_lib/humain";
import { approveToken, cleanEmail, cleanRole, clientIp, configured, esc, limited, oneLine, ownerAddress, sendMail, siteUrl, validEmail } from "../../../_lib/members";

export async function POST(req: Request) {
  if (!configured()) {
    console.error("[membres] MEMBERS_SECRET, SMTP_USER ou SMTP_PASS absent");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }
  if (limited("demande:" + clientIp(req), 3, 10 * 60 * 1000)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  let b: Record<string, unknown> = {};
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  if (oneLine(b.website, 50)) return Response.json({ ok: true }); // piege anti-robots

  if (!verifyPass(b.human, humanIp(req))) return Response.json({ error: "human" }, { status: 403 }); const name = oneLine(b.name, 100);
  const email = cleanEmail(b.email);
  if (!name || !validEmail(email)) return Response.json({ error: "invalid" }, { status: 400 });

  const wanted = cleanRole(b.type);
  await recordRequest(wanted, email, name);
  const wantedLabel = wanted === "client" ? "Client" : "Adherent";
  const link = `${siteUrl()}/api/membres/accepter?e=${encodeURIComponent(email)}&t=${approveToken(email)}&r=${wanted}`;
  try {
    await sendMail({
      to: ownerAddress(),
      replyTo: email,
      subject: `[HCD Academy] Demande d'acces ${wantedLabel.toLowerCase()} - ${name}`,
      text: `Nouvelle demande d'acces au quiz membres.\n\nNom : ${name}\nE-mail : ${email}\nStatut demande (a verifier) : ${wantedLabel}\n\nPour accepter cet abonne, ouvrez ce lien puis cliquez sur le bouton :\n${link}\n\nSi vous ne souhaitez pas l'accepter, ignorez ce message.`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6"><p><b>Nouvelle demande d'acc&egrave;s au quiz membres.</b></p><p>Nom : ${esc(name)}<br>E-mail : ${esc(email)}<br>Statut demand&eacute; (&agrave; v&eacute;rifier) : <b>${wantedLabel}</b></p><p><a href="${esc(link)}" style="background:#087afa;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Accepter cet abonn&eacute;</a></p><p style="color:#666">Vous pourrez confirmer sur la page qui s'ouvre. Pour refuser, ignorez ce message.</p></div>`,
    });
  } catch (e) {
    const err = e as { code?: string; responseCode?: number; message?: string };
    console.error("[membres] envoi demande refuse :", err.code, err.responseCode, String(err.message || "").slice(0, 200));
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
