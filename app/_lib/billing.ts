// Outils de facturation sans acces serveur (utilisables par la page d'administration et par le serveur).
export type Line = { label: string; qty: number; unit: string; unit_cents: number };
export type VatMode = "franchise" | "20";

export const SERVICES: { id: string; label: string; unit: string; cents: number }[] = [
  { id: "ad-part", label: "Assistance à distance, particulier", unit: "h", cents: 4500 },
  { id: "ad-pro", label: "Assistance à distance, professionnel ou TPE", unit: "h", cents: 6500 },
  { id: "urgence", label: "Intervention urgente hors heures ouvrées", unit: "h", cents: 9000 },
  { id: "diag", label: "Diagnostic cybersécurité TPE/PME, rapport de synthèse", unit: "forfait", cents: 45000 },
  { id: "audit", label: "Audit de sécurité (Microsoft 365, postes, sauvegardes, réseau)", unit: "jour", cents: 70000 },
  { id: "conseil-h", label: "Conseil cybersécurité, Cloud & Data (demi-journée)", unit: "demi-journée", cents: 35000 },
  { id: "conseil-j", label: "Conseil cybersécurité, Cloud & Data (journée)", unit: "jour", cents: 65000 },
  { id: "sensib", label: "Sensibilisation des équipes, jusqu'à 10 personnes (demi-journée)", unit: "demi-journée", cents: 45000 },
  { id: "forma", label: "Formation cybersécurité sur mesure (journée)", unit: "jour", cents: 85000 },
];

export function totals(lines: Line[], vat: VatMode) {
  const ht = lines.reduce((s, l) => s + Math.round(l.qty * l.unit_cents), 0);
  const tva = vat === "20" ? Math.round(ht * 0.2) : 0;
  return { ht, tva, ttc: ht + tva };
}

export function fmtEur(cents: number): string {
  const v = Math.abs(Math.round(cents));
  const e = String(Math.floor(v / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return (cents < 0 ? "-" : "") + e + "," + String(v % 100).padStart(2, "0") + " €";
}

export const fmtDate = (iso: string) => (iso || "").split("-").reverse().join("/");
export const fmtQty = (q: number) => String(q).replace(".", ",");

/** Date du jour a Paris, au format AAAA-MM-JJ. */
export const todayParis = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());

export function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return t.toISOString().slice(0, 10);
}
