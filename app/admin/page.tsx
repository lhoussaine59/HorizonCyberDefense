"use client";

import { useCallback, useEffect, useState } from "react";
import { SiteShell, usePrefs } from "../_site/chrome";
import { fmtEur, fmtQty, totals, type Line, type VatMode } from "../_lib/billing";

type Svc = { id: string; label: string; unit: string; cents: number };
type Inv = { number: string; client_email: string; client_name: string; issued_on: string; amount_cents: number; status: string };
type Data = { dbOk: boolean; issuerOk: boolean; vat: VatMode; vatMention: string; today: string; services: Svc[]; clients: { email: string; name: string }[]; invoices: Inv[] };

const CSS = `
.ad-main{padding-bottom:40px}
.ad-g{display:grid;grid-template-columns:1fr 1.1fr;gap:18px;margin-top:18px}
@media (max-width:860px){.ad-g{grid-template-columns:1fr}}
.ad-card{background:color-mix(in srgb,var(--card) 82%,transparent);border:1px solid var(--line);border-radius:16px;padding:18px 20px}
.ad-card h3{margin:0 0 10px;font-size:1.05rem}
.ad-card label{display:block;font-size:.72rem;letter-spacing:.06em;color:var(--mut);margin:10px 0 4px;font-weight:700}
.ad-in{width:100%;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--fg);padding:10px 16px;font-size:.9rem;font-family:inherit}
.ad-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ad-btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
.ad-btns .st-btn{border-radius:999px;cursor:pointer;font-family:inherit}
.ad-pill{display:inline-block;border-radius:999px;border:1px solid var(--line);background:var(--card);padding:6px 14px;font-size:.8rem;font-weight:700;color:var(--fg);text-decoration:none;cursor:pointer;font-family:inherit}
.ad-pill:disabled{opacity:.5;cursor:default}
.ad-tag{border-radius:999px;padding:3px 12px;font-size:.74rem;font-weight:700;border:1px solid;white-space:nowrap}
.ad-tag.d{color:#f59e0b;border-color:#f59e0b}.ad-tag.p{color:#34d399;border-color:#34d399}
.ad-row{display:flex;justify-content:space-between;align-items:center;gap:10px;border-top:1px solid var(--line);padding:9px 0;font-size:.88rem;flex-wrap:wrap}
.ad-row:first-of-type{border-top:0}
.ad-act{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.ad-prev{background:#f7fafd;color:#0b1b30;border-radius:12px;padding:16px 18px;font-size:.82rem}
.ad-prev .l{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid #dbe6f1;padding:5px 0}
.ad-prev .t{text-align:right;font-weight:800;font-size:1rem;margin-top:8px}.ad-prev small{color:#5a7391;display:block;margin-top:6px;line-height:1.5}
.ad-msg{margin-top:12px;border-radius:12px;border:1px solid var(--acc);padding:10px 14px;font-size:.88rem}
.ad-warn{border-color:#f59e0b;color:#f59e0b}
`;

const parseEur = (s: string) => Math.round(parseFloat(String(s).replace(",", ".").replace(/\s/g, "")) * 100);

export default function AdminPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const [st, setSt] = useState<"load" | "out" | "in">("load");
  const [d, setD] = useState<Data | null>(null);
  const [msg, setMsg] = useState<{ t: string; warn?: boolean; pdf?: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [siren, setSiren] = useState("");
  const [svc, setSvc] = useState("");
  const [label, setLabel] = useState("");
  const [qty, setQty] = useState("1");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("");
  const [serviceOn, setServiceOn] = useState("");
  const [due, setDue] = useState("30");
  const [lines, setLines] = useState<Line[]>([]);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/admin/facturation", { cache: "no-store" });
      if (r.status === 403) return setSt("out");
      const j = (await r.json()) as Data;
      setD(j);
      setSt("in");
      setServiceOn((v) => v || j.today);
    } catch {
      setSt("out");
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const sendLink = async () => {
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/admin/login", { method: "POST" });
      setMsg(r.ok ? { t: "Lien envoyé sur votre adresse de contact. Il est valable 15 minutes." } : { t: r.status === 429 ? "Trop de demandes, réessayez dans quelques minutes." : "Envoi impossible pour le moment.", warn: true });
    } catch {
      setMsg({ t: "Envoi impossible pour le moment.", warn: true });
    }
    setBusy(false);
  };

  const pick = (id: string) => {
    setSvc(id);
    const s = d?.services.find((x) => x.id === id);
    if (s) {
      setLabel(s.label);
      setPrice((s.cents / 100).toFixed(2).replace(".", ","));
      setUnit(s.unit);
    }
  };

  const current = (): Line | null => {
    const q = parseFloat(qty.replace(",", "."));
    const c = parseEur(price);
    if (!label.trim() || !(q > 0) || !Number.isFinite(c) || c < 0) return null;
    return { label: label.trim(), qty: q, unit, unit_cents: c };
  };
  const addLine = () => {
    const l = current();
    if (!l) return setMsg({ t: "Complétez la prestation, la quantité et le prix.", warn: true });
    setLines((x) => [...x, l]);
    setSvc("");
    setLabel("");
    setPrice("");
    setQty("1");
    setUnit("");
    setMsg(null);
  };

  const shown = lines.length ? lines : (() => { const l = current(); return l ? [l] : []; })();
  const vat: VatMode = d?.vat ?? "franchise";
  const t = totals(shown, vat);

  const create = async () => {
    if (!email) return setMsg({ t: "Choisissez un client.", warn: true });
    const all = lines.length ? lines : shown;
    if (!all.length) return setMsg({ t: "Ajoutez au moins une prestation.", warn: true });
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/admin/facturation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, address, siren, service_on: serviceOn, due_days: Number(due), lines: all }),
      });
      const j = (await r.json()) as { number?: string; error?: string };
      if (r.ok && j.number) {
        setMsg({ t: "Facture " + j.number + " créée. Le client la voit dans sa session.", pdf: "/api/factures/pdf?n=" + j.number });
        setLines([]);
        setLabel("");
        setPrice("");
        setSvc("");
        load();
      } else setMsg({ t: j.error === "siren" ? "SIREN du client invalide (9 chiffres)." : "Création impossible (" + (j.error || r.status) + ").", warn: true });
    } catch {
      setMsg({ t: "Création impossible pour le moment.", warn: true });
    }
    setBusy(false);
  };

  const setStatus = async (number: string, status: "paid" | "due") => {
    await fetch("/api/admin/facturation", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ number, status }) });
    load();
  };

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main className="ad-main">
        <div className="st-wrap">
          <section className="st-hero">
            <p className="st-kick">ADMINISTRATION · PRIVÉ</p>
            <h1>Facturation <em>clients</em></h1>
            <p className="st-lead">Accès réservé au propriétaire. Les factures créées s&apos;affichent dans la session du client, avec leur PDF.</p>
          </section>

          {st === "load" && <p className="st-lead">Chargement…</p>}

          {st === "out" && (
            <div className="ad-card" style={{ maxWidth: 560 }}>
              <h3>Connexion</h3>
              <p className="st-lead" style={{ margin: "0 0 12px" }}>Un lien de connexion, valable 15 minutes, sera envoyé uniquement sur votre adresse de contact.</p>
              <button type="button" className="st-btn" style={{ borderRadius: 999, cursor: "pointer", fontFamily: "inherit" }} onClick={sendLink} disabled={busy}>Recevoir le lien de connexion</button>
              {msg && <div className={"ad-msg" + (msg.warn ? " ad-warn" : "")}>{msg.t}</div>}
            </div>
          )}

          {st === "in" && d && (
            <>
              {(!d.dbOk || !d.issuerOk) && (
                <div className="ad-msg ad-warn">
                  {!d.dbOk && "La base clients n'est pas connectée. "}
                  {!d.issuerOk && "Vos coordonnées d'émetteur (nom, adresse, SIREN, IBAN) ne sont pas encore renseignées dans Vercel : les factures afficheront « [à compléter] »."}
                </div>
              )}
              <div className="ad-g">
                <div className="ad-card">
                  <h3>Nouvelle facture</h3>
                  <label>CLIENT</label>
                  <select className="ad-in" value={email} onChange={(e) => setEmail(e.target.value)}>
                    <option value="">Choisir un client…</option>
                    {d.clients.map((c) => <option key={c.email} value={c.email}>{c.name || c.email} · {c.email}</option>)}
                  </select>
                  <div className="ad-two">
                    <div><label>ADRESSE DU CLIENT</label><input className="ad-in" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Rue, code postal, ville" maxLength={300} /></div>
                    <div><label>SIREN DU CLIENT (SI PROFESSIONNEL)</label><input className="ad-in" value={siren} onChange={(e) => setSiren(e.target.value)} placeholder="9 chiffres" maxLength={14} /></div>
                  </div>
                  <label>PRESTATION (GRILLE DE TARIFS)</label>
                  <select className="ad-in" value={svc} onChange={(e) => pick(e.target.value)}>
                    <option value="">Choisir une prestation, ou saisir ci-dessous</option>
                    {d.services.map((s) => <option key={s.id} value={s.id}>{s.label} · {fmtEur(s.cents)}</option>)}
                  </select>
                  <label>DÉSIGNATION</label>
                  <input className="ad-in" value={label} onChange={(e) => setLabel(e.target.value)} maxLength={140} />
                  <div className="ad-two">
                    <div><label>QUANTITÉ{unit ? " (" + unit + ")" : ""}</label><input className="ad-in" value={qty} onChange={(e) => setQty(e.target.value)} inputMode="decimal" /></div>
                    <div><label>PRIX UNITAIRE HT (€)</label><input className="ad-in" value={price} onChange={(e) => setPrice(e.target.value)} inputMode="decimal" placeholder="65,00" /></div>
                  </div>
                  <div className="ad-two">
                    <div><label>DATE DE LA PRESTATION</label><input className="ad-in" type="date" value={serviceOn} onChange={(e) => setServiceOn(e.target.value)} /></div>
                    <div><label>ÉCHÉANCE</label>
                      <select className="ad-in" value={due} onChange={(e) => setDue(e.target.value)}>
                        <option value="0">À réception</option><option value="15">15 jours</option><option value="30">30 jours</option><option value="45">45 jours</option><option value="60">60 jours</option>
                      </select>
                    </div>
                  </div>
                  <div className="ad-btns">
                    <button type="button" className="st-btn o" onClick={addLine} disabled={busy}>+ Ajouter une ligne</button>
                    <button type="button" className="st-btn" onClick={create} disabled={busy}>Créer la facture</button>
                  </div>
                  {msg && (
                    <div className={"ad-msg" + (msg.warn ? " ad-warn" : "")}>
                      {msg.t} {msg.pdf && <a className="ad-pill" href={msg.pdf} target="_blank" rel="noopener">Ouvrir le PDF</a>}
                    </div>
                  )}
                </div>

                <div className="ad-card">
                  <h3>Aperçu (numéro attribué à la création)</h3>
                  <div className="ad-prev">
                    <b>FACTURE</b>
                    {shown.length === 0 && <small>Ajoutez une prestation pour voir l&apos;aperçu.</small>}
                    {shown.map((l, i) => (
                      <div className="l" key={i}>
                        <span>{l.label} · {fmtQty(l.qty)}{l.unit ? " " + l.unit : ""} × {fmtEur(l.unit_cents)}</span>
                        <span>{fmtEur(Math.round(l.qty * l.unit_cents))}{lines.length > 0 && <> <a href="#" onClick={(e) => { e.preventDefault(); setLines((x) => x.filter((_, j) => j !== i)); }} style={{ color: "#b42318" }}>retirer</a></>}</span>
                      </div>
                    ))}
                    <div className="t">{vat === "20" ? "HT " + fmtEur(t.ht) + " · TVA " + fmtEur(t.tva) + " · " : ""}Total à payer : {fmtEur(t.ttc)}</div>
                    <small>{vat === "20" ? "TVA au taux de 20 %." : d.vatMention + "."}</small>
                  </div>
                </div>
              </div>

              <div className="ad-card" style={{ marginTop: 18 }}>
                <h3>Dernières factures</h3>
                {d.invoices.length === 0 && <p className="st-lead" style={{ margin: 0 }}>Aucune facture pour le moment.</p>}
                {d.invoices.map((i) => (
                  <div className="ad-row" key={i.number}>
                    <span>{i.number} · {i.client_name || i.client_email} · {fmtEur(i.amount_cents)}</span>
                    <span className="ad-act">
                      <span className={"ad-tag " + (i.status === "paid" ? "p" : "d")}>{i.status === "paid" ? "payée" : "à régler"}</span>
                      <button type="button" className="ad-pill" onClick={() => setStatus(i.number, i.status === "paid" ? "due" : "paid")}>{i.status === "paid" ? "Remettre à régler" : "Marquer payée"}</button>
                      <a className="ad-pill" href={"/api/factures/pdf?n=" + i.number} target="_blank" rel="noopener">PDF</a>
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
    </SiteShell>
  );
}
