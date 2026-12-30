// Vos coordonnees d'emetteur : variables Vercel (jamais dans le code). Serveur uniquement.
// BILLING_NAME, BILLING_ADDRESS (separer les lignes par |), BILLING_SIREN, BILLING_PHONE, BILLING_IBAN, BILLING_BIC,
// BILLING_VAT ("franchise" par defaut, ou "20"), BILLING_VAT_MENTION (facultatif), BILLING_LATE_RATE (facultatif), BILLING_LEGAL_FORM (facultatif).
import type { VatMode } from "./billing";

const v = (k: string, max = 200) => String(process.env[k] || "").replace(/[\r\t]+/g, " ").trim().slice(0, max);

export function issuer() {
  return {
    name: v("BILLING_NAME"),
    legalForm: v("BILLING_LEGAL_FORM"),
    address: v("BILLING_ADDRESS", 300).split(/[|\n]/).map((s) => s.trim()).filter(Boolean),
    siren: v("BILLING_SIREN", 30),
    phone: v("BILLING_PHONE", 30),
    email: process.env.CONTACT_TO || process.env.SMTP_USER || "",
    iban: v("BILLING_IBAN", 50),
    bic: v("BILLING_BIC", 20),
    lateRate: v("BILLING_LATE_RATE") || "3 fois le taux d'intérêt légal",
  };
}

export const issuerComplete = () => {
  const i = issuer();
  return Boolean(i.name && i.address.length && i.siren && i.iban);
};

export const vatMode = (): VatMode => (v("BILLING_VAT", 10) === "20" ? "20" : "franchise");

export function vatMention(issuedOn: string): string {
  const custom = v("BILLING_VAT_MENTION");
  if (custom) return custom;
  return issuedOn >= "2027-01-01" ? "TVA non applicable, article L. 233-3 du CIBS" : "TVA non applicable, article 293 B du CGI";
}
