// Etape 2 : vous ouvrez le lien recu par e-mail, puis vous confirmez. L'abonne recoit alors son lien d'acces.
import { accessDays, accessToken, approveToken, cleanEmail, esc, htmlPage, same, sendMail, siteUrl, validEmail } from "../../../_lib/members";

function check(email: string, token: string): boolean {
  try {
    return validEmail(email) && token.length > 10 && same(approveToken(email), token);
  } catch {
    return false;
  }
}

const bad = () => htmlPage("Lien invalide", "<p>Ce lien n'est pas valide. Demandez à l'abonné de refaire sa demande.</p>", 400);

export async function GET(req: Request) {
  const u = new URL(req.url);
  const email = cleanEmail(u.searchParams.get("e"));
  const token = u.searchParams.get("t") || "";
  if (!check(email, token)) return bad();
  return htmlPage(
    "Accepter cet abonné ?",
    `<p>Vous allez donner accès au quiz membres et au chat à :</p><p><b>${esc(email)}</b></p><form method="post"><input type="hidden" name="e" value="${esc(email)}"><input type="hidden" name="t" value="${esc(token)}"><button type="submit">Oui, accepter</button></form>`,
  );
}

export async function POST(req: Request) {
  let email = "";
  let token = "";
  try {
    const fd = await req.formData();
    email = cleanEmail(fd.get("e"));
    token = String(fd.get("t") ?? "");
  } catch {
    return bad();
  }
  if (!check(email, token)) return bad();

  const days = accessDays();
  const exp = Math.floor(Date.now() / 1000) + days * 86400;
  const link = `${siteUrl()}/api/membres/acces?e=${encodeURIComponent(email)}&x=${exp}&t=${accessToken(email, exp)}`;
  const linkChat = link + "&go=echanger";
  try {
    await sendMail({
      to: email,
      subject: "Votre acces HCD (chat et quiz membres) est accepte",
      text: `Bonjour,\n\nVotre demande est acceptee. Votre acces comprend le quiz membres et le chat.\nOuvrir le chat :\n${linkChat}\n\nOuvrir le quiz membres :\n${link}\n\nCe lien est valable ${days} jours. Ne le partagez pas.\n\nHorizon Cyber Defense`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6"><p>Bonjour,</p><p>Votre demande est accept&eacute;e. Votre acc&egrave;s comprend le chat et le quiz membres :</p><p><a href="${esc(linkChat)}" style="background:#087afa;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Ouvrir le chat</a> &nbsp; <a href="${esc(link)}" style="background:#0b2a4a;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Ouvrir le quiz</a></p><p style="color:#666">Ce lien personnel est valable ${days} jours. Ne le partagez pas.</p><p>Horizon Cyber Defense</p></div>`,
    });
  } catch (e) {
    const err = e as { code?: string; responseCode?: number; message?: string };
    console.error("[membres] envoi acceptation refuse :", err.code, err.responseCode, String(err.message || "").slice(0, 200));
    return htmlPage("Échec de l'envoi", "<p>L'e-mail n'a pas pu être envoyé. Réessayez dans un instant.</p>", 502);
  }
  return htmlPage("Accès accordé", `<p>Un e-mail avec son lien d'accès a été envoyé à <b>${esc(email)}</b>.</p>`);
}
