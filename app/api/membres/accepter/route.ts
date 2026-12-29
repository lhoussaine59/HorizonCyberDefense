// Etape 2 : vous ouvrez le lien recu par e-mail, vous choisissez le statut (adherent ou client), puis vous confirmez.
import { recordAccepted } from "../../../_lib/db";
import { accessDays, accessToken, approveToken, cleanEmail, cleanRole, esc, htmlPage, same, sendMail, siteUrl, validEmail, type Role } from "../../../_lib/members";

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
  const wanted: Role = cleanRole(u.searchParams.get("r"));
  const hidden = `<input type="hidden" name="e" value="${esc(email)}"><input type="hidden" name="t" value="${esc(token)}">`;
  const label = wanted === "client" ? "client" : "adhérent";
  return htmlPage(
    "Accepter cet abonné ?",
    `<p><b>${esc(email)}</b></p><p>Statut demandé : <b>${label}</b> (à vérifier). Choisissez le statut à accorder :</p><form method="post">${hidden}<button type="submit" name="role" value="adherent">Accepter comme adhérent</button> <button type="submit" name="role" value="client">Accepter comme client</button></form><p style="font-size:13px;opacity:.8">Un client voit l'espace Mes factures. Pour refuser, fermez cette page.</p>`,
  );
}

export async function POST(req: Request) {
  let email = "";
  let token = "";
  let role: Role = "adherent";
  try {
    const fd = await req.formData();
    email = cleanEmail(fd.get("e"));
    token = String(fd.get("t") ?? "");
    role = cleanRole(fd.get("role"));
  } catch {
    return bad();
  }
  if (!check(email, token)) return bad();

  const days = accessDays();
  const exp = Math.floor(Date.now() / 1000) + days * 86400;
  await recordAccepted(role, email, exp);
  const link = `${siteUrl()}/api/membres/acces?e=${encodeURIComponent(email)}&x=${exp}&t=${accessToken(email, exp, role)}${role === "client" ? "&r=client" : ""}`;
  const linkChat = link + "&go=echanger";
  const linkAssist = link + "&go=assistance";
  const isClient = role === "client";
  const intro = isClient ? "Votre espace client HCD est ouvert : assistance à distance, chat et factures." : "Votre accès adhérent HCD est ouvert : chat, assistance et quiz membres.";
  const introTxt = isClient ? "Votre espace client HCD est ouvert : assistance a distance, chat et factures." : "Votre acces adherent HCD est ouvert : chat, assistance et quiz membres.";
  const btn = (href: string, text: string, dark = false) => `<a href="${esc(href)}" style="background:${dark ? "#0b2a4a" : "#087afa"};color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;margin:4px 6px 4px 0">${text}</a>`;
  try {
    await sendMail({
      to: email,
      subject: isClient ? "Votre espace client HCD est ouvert" : "Votre acces adherent HCD est accepte",
      text: `Bonjour,\n\n${introTxt}\n\nOuvrir l'assistance :\n${linkAssist}\n\nOuvrir le chat :\n${linkChat}\n\n${isClient ? "" : "Ouvrir le quiz membres :\n" + link + "\n\n"}Ces liens sont personnels et valables ${days} jours. Ne les partagez pas.\n\nHorizon Cyber Defense`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6"><p>Bonjour,</p><p>${intro}</p><p>${btn(linkAssist, "Ouvrir l'assistance")}${btn(linkChat, "Ouvrir le chat", true)}${isClient ? "" : btn(link, "Quiz membres", true)}</p><p style="color:#666">Ces liens personnels sont valables ${days} jours. Ne les partagez pas.</p><p>Horizon Cyber Defense</p></div>`,
    });
  } catch (e) {
    const err = e as { code?: string; responseCode?: number; message?: string };
    console.error("[membres] envoi acceptation refuse :", err.code, err.responseCode, String(err.message || "").slice(0, 200));
    return htmlPage("Échec de l'envoi", "<p>L'e-mail n'a pas pu être envoyé. Réessayez dans un instant.</p>", 502);
  }
  return htmlPage("Accès accordé", `<p>Un e-mail avec son lien d'accès (${isClient ? "client" : "adhérent"}) a été envoyé à <b>${esc(email)}</b>.</p>`);
}
