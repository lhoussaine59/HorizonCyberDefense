// Fabrication du PDF d'une facture (serveur uniquement). Polices standard, aucun fichier externe.
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { InvoiceRow } from "./db";
import { fmtDate, fmtEur, fmtQty, totals, type Line, type VatMode } from "./billing";
import { issuer, vatMention } from "./issuer";

const EXTRA = "€’‘“”–—…•";
const clean = (s: string) =>
  Array.from(String(s ?? ""))
    .map((ch) => {
      const c = ch.codePointAt(0) as number;
      if (c === 9 || c === 10 || c === 13) return " ";
      if (c < 32) return "";
      if (c <= 126 || (c >= 160 && c <= 255) || EXTRA.includes(ch)) return ch;
      return "?";
    })
    .join("");

function wrap(text: string, font: PDFFont, size: number, maxW: number): string[] {
  const out: string[] = [];
  for (const para of clean(text).split(/\s*\n\s*/)) {
    let line = "";
    for (const w of para.split(/\s+/).filter(Boolean)) {
      const t = line ? line + " " + w : w;
      if (font.widthOfTextAtSize(t, size) <= maxW) line = t;
      else {
        if (line) out.push(line);
        line = w;
      }
    }
    out.push(line);
  }
  return out;
}

export async function buildInvoicePdf(inv: InvoiceRow): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.setTitle(inv.number);
  pdf.setProducer("Horizon Cyber Defense");
  const reg = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.06, 0.12, 0.2);
  const mut = rgb(0.35, 0.43, 0.52);
  const acc = rgb(0.0, 0.45, 0.75);
  const W = 595;
  const M = 48;
  let page: PDFPage = pdf.addPage([W, 842]);
  let y = 842 - M;

  const txt = (t: string, x: number, yy: number, size = 10, f = reg, color = ink) => page.drawText(clean(t), { x, y: yy, size, font: f, color });
  const right = (t: string, xr: number, yy: number, size = 10, f = reg, color = ink) => {
    const c = clean(t);
    page.drawText(c, { x: xr - f.widthOfTextAtSize(c, size), y: yy, size, font: f, color });
  };
  const para = (t: string, x: number, size: number, maxW: number, f = reg, color = mut, gap = 3) => {
    for (const l of wrap(t, f, size, maxW)) {
      if (y < 70) {
        page = pdf.addPage([W, 842]);
        y = 842 - M;
      }
      txt(l, x, y, size, f, color);
      y -= size + gap;
    }
  };

  const I = issuer();
  const vat: VatMode = inv.vat_mode === "20" ? "20" : "franchise";
  const lines: Line[] = inv.lines && inv.lines.length
    ? inv.lines
    : [{ label: "Prestation de services", qty: 1, unit: "", unit_cents: vat === "20" ? Math.round(inv.amount_cents / 1.2) : inv.amount_cents }];
  const t = totals(lines, vat);

  txt("FACTURE", M, y - 8, 24, bold, acc);
  right("N° " + inv.number, W - M, y - 2, 12, bold);
  right("Émise le " + fmtDate(inv.issued_on), W - M, y - 18, 9.5, reg, mut);
  if (inv.service_on) right("Prestation du " + fmtDate(inv.service_on), W - M, y - 31, 9.5, reg, mut);
  if (inv.due_on) right("Échéance : " + fmtDate(inv.due_on), W - M, y - 44, 9.5, reg, mut);
  y -= 70;

  const colTop = y;
  txt("ÉMETTEUR", M, y, 8, bold, acc);
  y -= 14;
  const ph = "[à compléter]";
  para(I.name || "Horizon Cyber Defense", M, 10.5, 240, bold, ink);
  if (I.legalForm) para(I.legalForm, M, 9.5, 240);
  for (const l of I.address.length ? I.address : [ph]) para(l, M, 9.5, 240);
  para("SIREN : " + (I.siren || ph), M, 9.5, 240);
  if (I.phone) para("Tél. : " + I.phone, M, 9.5, 240);
  if (I.email) para(I.email, M, 9.5, 240);
  const leftEnd = y;

  y = colTop;
  const cx = 320;
  txt("CLIENT", cx, y, 8, bold, acc);
  y -= 14;
  para(inv.client_name || inv.client_email, cx, 10.5, 227, bold, ink);
  if (inv.client_address) para(inv.client_address, cx, 9.5, 227);
  if (inv.client_siren) para("SIREN : " + inv.client_siren, cx, 9.5, 227);
  para(inv.client_email, cx, 9.5, 227);
  y = Math.min(y, leftEnd) - 12;

  para("Nature de l'opération : prestation de services", M, 9.5, W - 2 * M, reg, mut, 6);
  y -= 6;

  const xQty = 370, xPu = 450, xTot = W - M;
  page.drawRectangle({ x: M, y: y - 5, width: W - 2 * M, height: 20, color: rgb(0.93, 0.96, 0.99) });
  txt("Désignation", M + 6, y, 9, bold);
  right("Qté", xQty, y, 9, bold);
  right("PU HT", xPu, y, 9, bold);
  right("Total HT", xTot - 6, y, 9, bold);
  y -= 22;
  for (const l of lines) {
    const label = wrap(l.label, reg, 9.5, xQty - M - 70);
    if (y < 200) {
      page = pdf.addPage([W, 842]);
      y = 842 - M;
    }
    label.forEach((ln, i) => {
      txt(ln, M + 6, y - i * 12, 9.5);
    });
    right(fmtQty(l.qty) + (l.unit ? " " + l.unit : ""), xQty, y, 9.5);
    right(fmtEur(l.unit_cents), xPu, y, 9.5);
    right(fmtEur(Math.round(l.qty * l.unit_cents)), xTot - 6, y, 9.5);
    y -= Math.max(1, label.length) * 12 + 4;
    page.drawLine({ start: { x: M, y: y + 10 }, end: { x: W - M, y: y + 10 }, thickness: 0.4, color: rgb(0.82, 0.87, 0.92) });
  }
  y -= 8;
  const totalRow = (label: string, value: string, f = reg, size = 10) => {
    txt(label, 360, y, size, f);
    right(value, xTot - 6, y, size, f);
    y -= size + 6;
  };
  totalRow("Total HT", fmtEur(t.ht));
  if (vat === "20") totalRow("TVA 20 %", fmtEur(t.tva));
  else totalRow("TVA", "non applicable");
  totalRow("Total à payer", fmtEur(t.ttc), bold, 12);
  y -= 14;

  if (inv.status === "paid") para("Facture acquittée.", M, 10, W - 2 * M, bold, rgb(0.05, 0.55, 0.35), 6);
  para(vat === "20" ? "TVA au taux de 20 %." : vatMention(inv.issued_on) + ".", M, 9, W - 2 * M, reg, ink, 5);
  para(
    "Règlement par virement bancaire. IBAN : " + (I.iban || ph) + (I.bic ? " · BIC : " + I.bic : "") + " · Référence à indiquer : " + inv.number + ".",
    M, 9, W - 2 * M, reg, ink, 5,
  );
  if (inv.due_on) para("Date limite de paiement : " + fmtDate(inv.due_on) + ".", M, 9, W - 2 * M, reg, ink, 5);
  para(
    "En cas de retard de paiement, une pénalité au taux de " + I.lateRate + " sera exigible, ainsi qu'une indemnité forfaitaire de 40 € pour frais de recouvrement (clients professionnels). Pas d'escompte pour paiement anticipé.",
    M, 8.5, W - 2 * M, reg, mut, 4,
  );
  return pdf.save();
}
