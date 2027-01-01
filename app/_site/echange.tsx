"use client";

import { useEffect, useState } from "react";
import HumanCheck, { clearPass, readPass } from "./humain";

type Lang = "FR" | "EN";
type Mode = "full" | "short" | "bubble";
type Avail = { teams: boolean; slack: boolean };
type Links = { teams: string; slack: string };

const CSS = `
.ex-r{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.ex-i{width:100%;margin:0 0 4px;color:var(--mut,#94a3b8);font-size:.82rem}
.ex-p{display:inline-flex;align-items:center;gap:8px;border:1px solid #1e90c8;border-radius:999px;padding:8px 16px;font-size:.82rem;color:inherit;text-decoration:none;background:rgba(14,165,233,.08);font-family:inherit;cursor:pointer}
.ex-p:hover{background:rgba(14,165,233,.18)}
.ex-p img{display:block;width:20px;height:20px;object-fit:contain}
.ex-w{width:100%}
.hb-btn.ex-b{display:flex;align-items:center;justify-content:center;gap:8px}
.hb-btn.ex-b img{display:block;width:18px;height:18px;object-fit:contain}
`;

let availP: Promise<Avail | null> | null = null;
function loadAvail(): Promise<Avail | null> {
  if (!availP) {
    availP = fetch("/api/humain/liens", { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<Avail>) : null))
      .catch(() => null);
  }
  return availP;
}

export default function HcdEchange({ lang, mode = "full", intro }: { lang: Lang; mode?: Mode; intro?: string }) {
  const [avail, setAvail] = useState<Avail | null>(null);
  const [links, setLinks] = useState<Links | null>(null);
  const [asking, setAsking] = useState(false);
  const [pass, setPass] = useState("");

  useEffect(() => {
    let off = false;
    void loadAvail().then((a) => { if (!off && a) setAvail(a); });
    const p = readPass();
    if (p) setPass(p);
    return () => { off = true; };
  }, []);

  useEffect(() => {
    if (!pass) return;
    let off = false;
    fetch("/api/humain/liens", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pass }) })
      .then((r) => {
        if (r.status === 403) { clearPass(); setPass(""); return null; }
        return r.ok ? (r.json() as Promise<Links>) : null;
      })
      .then((l) => { if (!off && l) setLinks(l); })
      .catch(() => { /* reessai possible */ });
    return () => { off = true; };
  }, [pass]);

  if (!avail || (!avail.teams && !avail.slack)) return null;

  const pre = lang === "EN" ? "Contact us on " : "Contactez-nous sur ";
  const label = (n: string) => (mode === "short" ? n : pre + n);
  const aria = (n: string) => pre + n + (lang === "EN" ? " (new tab)" : " (nouvel onglet)");

  const items = links
    ? ([
        links.teams && { key: "teams", name: "Teams", href: links.teams, img: "/echange/teams.png" },
        links.slack && { key: "slack", name: "Slack", href: links.slack, img: "/echange/slack.png" },
      ].filter(Boolean) as { key: string; name: string; href: string; img: string }[])
    : [];

  if (!links) {
    const names = [avail.teams && "Teams", avail.slack && "Slack"].filter(Boolean).join(" / ");
    const lock = "🔒 " + (mode === "short" ? names : pre + names);
    const hint = lang === "EN" ? "Verify you are human to show the link" : "Vérifiez que vous êtes humain pour afficher le lien";
    const box = asking ? <div className="ex-w"><HumanCheck lang={lang} onPass={setPass} /></div> : null;
    if (mode === "bubble") {
      return (
        <>
          <style dangerouslySetInnerHTML={{ __html: CSS }} />
          {!asking && <button type="button" className="hb-btn ex-b" title={hint} onClick={() => setAsking(true)}>{lock}</button>}
          {box}
        </>
      );
    }
    return (
      <div className="ex-r">
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        {intro && <p className="ex-i">{intro}</p>}
        {!asking && <button type="button" className="ex-p" title={hint} onClick={() => setAsking(true)}>{lock}</button>}
        {box}
      </div>
    );
  }

  if (mode === "bubble") {
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        {items.map((i) => (
          <a key={i.key} className="hb-btn ex-b" href={i.href} target="_blank" rel="noopener noreferrer" aria-label={aria(i.name)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={i.img} alt="" width={18} height={18} />{label(i.name)}
          </a>
        ))}
      </>
    );
  }
  return (
    <div className="ex-r">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {intro && <p className="ex-i">{intro}</p>}
      {items.map((i) => (
        <a key={i.key} className="ex-p" href={i.href} target="_blank" rel="noopener noreferrer" aria-label={aria(i.name)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={i.img} alt="" width={20} height={20} />{label(i.name)}
        </a>
      ))}
    </div>
  );
}
