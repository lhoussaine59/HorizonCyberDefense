// Contenu des sessions d'assistance : envoye uniquement si le cookie de l'abonne est valide (jamais present dans le code public du site).
import { clientData, isActive } from "../../../_lib/db";
import { memberInfoFromRequest } from "../../../_lib/members";

const FR = {
  adherent: {
    steps: [
      "Appuyez sur Ctrl + Windows + Q pour ouvrir Assistance rapide.",
      "Je vous donne un code à 6 chiffres par le chat adhérent.",
      "Saisissez-le dans « Obtenir de l'aide » et autorisez la session. Vous pouvez la fermer à tout moment.",
    ],
  },
  client: {
    steps: [
      "Convenez d'un créneau avec moi, avec un accord écrit.",
      "Ouvrez Assistance rapide (Ctrl + Windows + Q) et saisissez le code reçu.",
      "Vous gardez la main : fermez la session à tout moment. Un compte rendu vous est envoyé ensuite.",
    ],
    invoices: "Vos factures vous sont envoyées en PDF par e-mail après chaque intervention. Pour un duplicata ou une question de facturation, écrivez-moi depuis le formulaire de contact en précisant la date de l'intervention.",
  },
};
const EN = {
  adherent: {
    steps: [
      "Press Ctrl + Windows + Q to open Quick Assist.",
      "I give you a 6-digit code in the member chat.",
      "Enter it under “Get help” and allow the session. You can close it at any time.",
    ],
  },
  client: {
    steps: [
      "Agree a time slot with me, with a written agreement.",
      "Open Quick Assist (Ctrl + Windows + Q) and enter the code you received.",
      "You stay in control: close the session at any time. A written report follows.",
    ],
    invoices: "Your invoices are sent as PDF by e-mail after each intervention. For a copy or a billing question, write to me through the contact form with the date of the intervention.",
  },
};

export async function GET(req: Request) {
  const m = memberInfoFromRequest(req);
  const headers = { "Cache-Control": "no-store" };
  if (!m || !(await isActive(m.role, m.email))) return Response.json({ error: "forbidden" }, { status: 403, headers });
  const lang = new URL(req.url).searchParams.get("lang") === "EN" ? EN : FR;
  const data = m.role === "client" ? await clientData(m.email) : null;
  return Response.json(
    {
      role: m.role,
      adherent: m.role === "adherent" ? lang.adherent.steps : null,
      client: m.role === "client" ? lang.client.steps : null,
      invoices: m.role === "client" ? lang.client.invoices : null,
      interventions: data ? data.interventions : null,
      invoiceList: data ? data.invoices : null,
    },
    { headers },
  );
}
