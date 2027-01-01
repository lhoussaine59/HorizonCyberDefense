"use client";

import { useEffect, useRef, useState } from "react";

type Lang = "FR" | "EN";
type St = "idle" | "cf" | "ask" | "busy" | "ok" | "down";

const SITEKEY = process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY || "";
const KEY = "hcd-human";

type TS = { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void; remove: (id?: string) => void };
const getTS = () => (window as unknown as { turnstile?: TS }).turnstile;

export function readPass(): string {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || "null") as { p?: string; e?: number } | null;
    if (v && typeof v.p === "string" && typeof v.e === "number" && v.e > Date.now()) return v.p;
  } catch { /* stockage facultatif */ }
  return "";
}
function savePass(p: string) {
  try { sessionStorage.setItem(KEY, JSON.stringify({ p, e: Date.now() + 9 * 60 * 1000 })); } catch { /* stockage facultatif */ }
}
export function clearPass() {
  try { sessionStorage.removeItem(KEY); } catch { /* stockage facultatif */ }
}

function loadTurnstile(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (getTS()) return resolve();
    if (!document.getElementById("cf-turnstile-js")) {
      const s = document.createElement("script");
      s.id = "cf-turnstile-js";
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onerror = () => reject(new Error("load"));
      document.head.appendChild(s);
    }
    let n = 0;
    const iv = window.setInterval(() => {
      if (getTS()) { window.clearInterval(iv); resolve(); }
      else if (++n > 100) { window.clearInterval(iv); reject(new Error("timeout")); }
    }, 100);
  });
}

const TXT = {
  FR: { label: "Je suis un humain", q: "Pour confirmer, combien font", go: "Valider", ok: "Vérifié — vous êtes humain", wrong: "Résultat incorrect, essayez cette nouvelle question.", down: "Vérification indisponible pour le moment. Réessayez plus tard.", cf: "Vérification en cours…", retry: "Vérification Cloudflare refusée, recommencez.", note: "Question différente à chaque fois" },
  EN: { label: "I am human", q: "To confirm, what is", go: "Check", ok: "Verified — you are human", wrong: "Wrong answer, try this new question.", down: "Verification unavailable right now. Please try again later.", cf: "Verifying…", retry: "Cloudflare check refused, please try again.", note: "A different question each time" },
};

const CSS = `
.hm{margin:4px 0 12px}
.hm-row{display:flex;align-items:center;gap:10px;width:100%;border:1px solid rgba(34,211,238,.45);border-radius:999px;padding:10px 16px;background:rgba(34,211,238,.06);color:inherit;font:inherit;font-size:.9rem;text-align:left;cursor:pointer}
.hm-row:hover{background:rgba(34,211,238,.12)}
.hm-row[disabled]{cursor:default}
.hm-cb{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid #22d3ee;display:inline-flex;align-items:center;justify-content:center;font-size:12px;color:#031018}
.hm-cb.on{background:#22d3ee}
.hm-row.ok{border-color:#34d399;background:rgba(52,211,153,.08);cursor:default}
.hm-row.ok .hm-cb{background:#34d399;border-color:#34d399}
.hm-cf{margin-top:8px;min-height:10px}
.hm-q{margin-top:8px;border:1px solid rgba(34,211,238,.3);border-radius:14px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:.9rem}
.hm-q b{color:#22d3ee;font-size:1.1rem}
.hm-in{width:84px;border:1px solid #22d3ee;border-radius:999px;padding:7px 12px;background:transparent;color:inherit;font:inherit;text-align:center}
.hm-go{border:1px solid #22d3ee;border-radius:999px;padding:7px 16px;background:transparent;color:#22d3ee;font:inherit;font-size:.85rem;font-weight:700;cursor:pointer}
.hm-go:disabled{opacity:.5;cursor:default}
.hm-n{width:100%;margin:0;font-size:.74rem;opacity:.7}
.hm-e{margin:8px 0 0;font-size:.8rem;color:#fda4af}
`;

export default function HumanCheck({ lang, onPass }: { lang: Lang; onPass: (pass: string) => void }) {
  const t = TXT[lang];
  const [st, setSt] = useState<St>("idle");
  const [c, setC] = useState<{ ch: string; a: number; b: number; op: string } | null>(null);
  const [ans, setAns] = useState("");
  const [err, setErr] = useState("");
  const cfBox = useRef<HTMLDivElement>(null);
  const cfTok = useRef("");
  const cfId = useRef("");
  const okRef = useRef(false);

  useEffect(() => {
    const p = readPass();
    if (p) { okRef.current = true; setSt("ok"); onPass(p); }
    return () => { try { if (cfId.current) getTS()?.remove(cfId.current); } catch { /* */ } };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchChallenge() {
    try {
      const r = await fetch("/api/humain", { cache: "no-store" });
      if (!r.ok) throw new Error(String(r.status));
      setC((await r.json()) as { ch: string; a: number; b: number; op: string });
      setAns("");
      setSt("ask");
    } catch {
      setErr(t.down);
      setSt("down");
    }
  }

  async function start() {
    if (st !== "idle" && st !== "down") return;
    setErr("");
    if (!SITEKEY) { await fetchChallenge(); return; }
    setSt("cf");
    try {
      await loadTurnstile();
      const ts = getTS();
      if (!ts || !cfBox.current) throw new Error("ts");
      cfTok.current = "";
      cfId.current = ts.render(cfBox.current, {
        sitekey: SITEKEY,
        language: lang === "EN" ? "en" : "fr",
        callback: (tok: string) => { cfTok.current = tok; void fetchChallenge(); },
        "error-callback": () => { setErr(t.retry); setSt("idle"); },
        "expired-callback": () => { cfTok.current = ""; },
      });
    } catch {
      setErr(t.down);
      setSt("down");
    }
  }

  async function validate() {
    if (st !== "ask" || !c || !ans.trim()) return;
    setSt("busy");
    setErr("");
    try {
      const r = await fetch("/api/humain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ch: c.ch, ans: ans.trim(), cf: cfTok.current }),
      });
      const d = (await r.json().catch(() => ({}))) as { pass?: string; error?: string };
      if (r.ok && d.pass) { savePass(d.pass); okRef.current = true; setSt("ok"); onPass(d.pass); return; }
      if (d.error === "turnstile") {
        setErr(t.retry);
        cfTok.current = "";
        try { if (cfId.current) getTS()?.reset(cfId.current); } catch { /* */ }
        setSt("cf");
        return;
      }
      if (d.error === "wrong") setErr(t.wrong);
      else setErr(t.down);
      await fetchChallenge();
    } catch {
      setErr(t.down);
      setSt("down");
    }
  }

  const verified = st === "ok";
  return (
    <div className="hm">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <button
        type="button"
        role="checkbox"
        aria-checked={verified || st === "ask" || st === "busy" || st === "cf"}
        className={"hm-row" + (verified ? " ok" : "")}
        onClick={start}
        disabled={verified}
      >
        <span className={"hm-cb" + (st !== "idle" && st !== "down" ? " on" : "")} aria-hidden="true">{st !== "idle" && st !== "down" ? "✓" : ""}</span>
        {verified ? t.ok : t.label}
      </button>
      <div className="hm-cf" ref={cfBox} style={{ display: st === "cf" ? "block" : "none" }} aria-live="polite" />
      {(st === "ask" || st === "busy") && c && (
        <div className="hm-q">
          <span>{t.q} <b>{c.a} {c.op} {c.b}</b> ?</span>
          <input
            className="hm-in"
            inputMode="numeric"
            autoComplete="off"
            maxLength={3}
            value={ans}
            aria-label={t.q + " " + c.a + " " + c.op + " " + c.b}
            onChange={(e) => setAns(e.target.value.replace(/[^\d-]/g, ""))}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); void validate(); } }}
          />
          <button type="button" className="hm-go" onClick={() => void validate()} disabled={st === "busy" || !ans.trim()}>{t.go}</button>
          <p className="hm-n">{t.note}</p>
        </div>
      )}
      {err && <p className="hm-e" role="alert">{err}</p>}
    </div>
  );
}
