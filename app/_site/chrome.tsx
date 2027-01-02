"use client";

import { useEffect, useState, type ReactNode } from "react";
import FiberProgress from "./fiber";
import HcdBubble from "./bulle";

export function ChatIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="url(#hcdChatG)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
      <defs><linearGradient id="hcdChatG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5ce7f4" /><stop offset="1" stopColor="#588aff" /></linearGradient></defs>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12z" />
      <circle cx="8.5" cy="12" r=".9" fill="#5ce7f4" stroke="none" /><circle cx="12" cy="12" r=".9" fill="#5ce7f4" stroke="none" /><circle cx="15.5" cy="12" r=".9" fill="#5ce7f4" stroke="none" />
    </svg>
  );
}

import { useLayoutEffect as useLayoutEffectHcd } from "react";
import { useLayoutEffect as useLayoutEffectChip } from "react";
import { useLayoutEffect as useLayoutEffectForum } from "react";
export type Lang = "FR" | "EN";
export type Theme = "dark" | "light";
export type NavKey = "services" | "ateliers" | "blog" | "echanger" | "assistance" | "";

/** Langue et thème partagés avec la page d'accueil (mêmes clés de stockage). */
export function usePrefs() {
  const [lang, setLangState] = useState<Lang>("FR");
  const [theme, setThemeState] = useState<Theme>("dark");
  useEffect(() => {
    try {
      const l = localStorage.getItem("hcd-lang");
      if (l === "FR" || l === "EN") setLangState(l);
      const t = localStorage.getItem("hcd-theme");
      if (t === "dark" || t === "light") setThemeState(t);
    } catch { /* stockage facultatif */ }
  }, []);
  useEffect(() => { document.documentElement.lang = lang.toLowerCase(); }, [lang]);
  function setLang(next: Lang) {
    setLangState(next);
    try { localStorage.setItem("hcd-lang", next); } catch { /* facultatif */ }
  }
  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setThemeState(next);
    try { localStorage.setItem("hcd-theme", next); } catch { /* facultatif */ }
  }
  return { lang, theme, setLang, toggleTheme };
}

const NAV = {
  FR: { home: "Accueil", services: "Services", ateliers: "Ateliers", blog: "Blog", assistance: "Assistance", echanger: "Échanger", contact: "Contact", light: "☼ Mode clair", dark: "☾ Mode sombre", aria: "Navigation principale", rights: "Tous droits réservés.", privacy: "Confidentialité", legal: "Mentions légales", cookies: "Cookies" },
  EN: { home: "Home", services: "Services", ateliers: "Workshops", blog: "Blog", assistance: "Support", echanger: "Chat", contact: "Contact", light: "☼ Light mode", dark: "☾ Dark mode", aria: "Main navigation", rights: "All rights reserved.", privacy: "Privacy", legal: "Legal notice", cookies: "Cookies" },
} as const;

export const SITE_CSS = `
.st{--bg:#050c1c;--fg:#e8f4ff;--mut:#9fb6cc;--acc:#2fd4ff;--acc2:#3b82f6;--card:rgba(14,32,66,.62);--line:rgba(80,160,255,.25);--chip:rgba(47,212,255,.12);
 min-height:100vh;color:var(--fg);font-family:"Segoe UI",Arial,sans-serif;line-height:1.55;
 background:radial-gradient(900px 420px at 50% -8%,#12305c 0,transparent 70%),linear-gradient(180deg,#07142b,var(--bg))}
.st[data-theme="light"]{--bg:#f3f8fd;--fg:#10304f;--mut:#4a6178;--acc:#0a7fb0;--acc2:#2563eb;--card:#fff;--line:#cfe0ee;--chip:#e3f3fa;background:linear-gradient(180deg,#eef5fb,var(--bg))}
.st *{box-sizing:border-box}
.st a{color:inherit}
.st-wrap{max-width:1120px;margin:0 auto;padding:0 28px}
.st-head{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:20px 0;border-bottom:1px solid var(--line)}
.st-brand{font-weight:800;letter-spacing:.02em;text-decoration:none;font-size:.95rem}.st-brand span{color:var(--acc)}.st-brand{display:inline-flex;align-items:center;gap:10px}.st-bt{font-weight:inherit}.st-logo{width:56px;height:56px;border:0;background:transparent;pointer-events:none;flex-shrink:0;display:block}
.st-nav{display:flex;align-items:center;gap:6px 20px;flex-wrap:wrap;font-size:.88rem}
.st-nav a{text-decoration:none;color:var(--mut);padding:4px 2px;border-bottom:2px solid transparent}
.st-nav a:hover{color:var(--fg)}.st-nav a[aria-current="page"]{color:var(--acc);border-bottom-color:var(--acc)}
.st-nav a.st-chat{display:inline-flex;align-items:center;gap:6px}
.st-tools{display:flex;gap:8px;align-items:center}
.st-tools button{border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:999px;padding:7px 16px;font-size:.82rem;cursor:pointer;font-weight:600;transition:border-color .2s,box-shadow .2s}
.st-tools button:hover{border-color:var(--acc);box-shadow:0 0 12px color-mix(in srgb,var(--acc) 30%,transparent)}
.st-tools button[aria-pressed="true"]{color:var(--acc);border-color:var(--acc);box-shadow:0 0 12px color-mix(in srgb,var(--acc) 38%,transparent)}
.st a:focus-visible,.st button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.st-kick{font-size:.7rem;letter-spacing:.18em;font-weight:700;color:var(--acc);margin:0 0 12px}
.st-hero{padding:56px 0 34px}
.st h1{font-family:Georgia,"Times New Roman",serif;font-size:clamp(2rem,4.6vw,3.2rem);line-height:1.1;margin:0 0 16px}
.st h1 em{font-style:normal;color:var(--acc)}
.st-lead{color:var(--mut);font-size:1.05rem;max-width:720px;margin:0 0 26px}
.st-btn{display:inline-block;padding:12px 22px;border-radius:9px;font-weight:700;font-size:.9rem;text-decoration:none;border:1px solid var(--acc);background:linear-gradient(90deg,var(--acc),var(--acc2));color:#04142a!important}
.st-btn.o{background:transparent;color:var(--acc)!important}
.st-sec{padding:30px 0 20px}.st-sec h2{font-size:1.35rem;margin:0 0 18px}
.st-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.st-card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px 22px 20px}
.st-ic{width:40px;height:40px;border-radius:10px;border:1px solid var(--acc);color:var(--acc);display:flex;align-items:center;justify-content:center;font-size:1.1rem;margin-bottom:12px}
.st-card h3{font-size:1.08rem;margin:0 0 6px}
.st-card .lead{font-weight:600;margin:0 0 10px;font-size:.92rem}
.st-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.st-list li{position:relative;padding-left:1.4rem;font-size:.86rem;color:var(--mut);line-height:1.45}
.st-list li::before{content:"✓";position:absolute;left:0;top:.1rem;width:1rem;height:1rem;border-radius:50%;background:#12c98a;color:#fff;font-size:.62rem;font-weight:700;display:flex;align-items:center;justify-content:center}
.st-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.st-num{font:700 .8rem monospace;color:var(--acc);margin-bottom:8px}
.st-cta{margin:40px 0;padding:34px;border:1px solid var(--line);border-radius:16px;background:var(--card);text-align:center}
.st-cta h2{margin:0 0 8px;font-family:Georgia,serif}.st-cta p{color:var(--mut);margin:0 0 18px}
.st-leg{font-size:.7rem;opacity:.85}.st-leg a{color:inherit;text-decoration:none}.st-leg a:hover{text-decoration:underline}.st-leg i{font-style:normal;margin:0 7px;opacity:.7}
.st-foot{border-top:1px solid var(--line);padding:22px 0 34px;color:var(--mut);font-size:.8rem;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
@media (max-width:900px){.st-grid,.st-steps{grid-template-columns:1fr 1fr}}
@media (max-width:620px){.st-grid,.st-steps{grid-template-columns:1fr}.st-wrap{padding:0 18px}}
@media (prefers-reduced-motion:reduce){.st *{transition:none!important;animation:none!important}}
`;

type Props = { active: NavKey; lang: Lang; theme: Theme; onLang: (l: Lang) => void; onTheme: () => void; children: ReactNode };

export function SiteShell({ active, lang, theme, onLang, onTheme, children }: Props) {
  useForumLink();
  useChipLinks();
  useReveal();
  const n = NAV[lang];
  const link = (key: NavKey, href: string, label: string) => (
    <a href={href} aria-current={active === key && key !== "" ? "page" : undefined}>{label}</a>
  );
  return (
    <div className="st" data-theme={theme}>
      <style dangerouslySetInnerHTML={{ __html: SITE_CSS }} />
      <FiberProgress />
      <HcdBubble lang={lang} />
      <div className="st-wrap">
        <header className="st-head">
          <a className="st-brand" href="/"><iframe src="/HCD-LOGO.html" title="Logo HCD" aria-hidden="true" loading="lazy" tabIndex={-1} className="st-logo" /><strong className="st-bt">HORIZON <span>CYBER DEFENSE</span></strong></a>
          <nav className="st-nav" aria-label={n.aria}>
            {link("", "/", n.home)}
            {link("services", "/services", n.services)}
            {link("ateliers", "/ateliers-jeunes", n.ateliers)}
            {link("blog", "/blog", n.blog)}
            {link("assistance", "/assistance", n.assistance)}
            <a href="/echanger" className="st-chat" aria-current={active === "echanger" ? "page" : undefined}><ChatIcon size={17} />{n.echanger}</a>
            {link("", "/#contact", n.contact)}
          </nav>
          <div className="st-tools">
            <button type="button" onClick={onTheme}>{theme === "dark" ? n.light : n.dark}</button>
            <button type="button" aria-pressed={lang === "FR"} onClick={() => onLang("FR")}>FR</button>
            <button type="button" aria-pressed={lang === "EN"} onClick={() => onLang("EN")}>EN</button>
          </div>
        </header>
        {children}
        <footer className="st-foot"><span className="st-leg"><a href="/informations-juridiques#legal">{n.legal}</a><i>·</i><a href="/informations-juridiques#privacy">{n.privacy}</a><i>·</i><a href="/informations-juridiques#cookies">{n.cookies}</a><i>•</i>© Horizon Cyber Defense. {n.rights}</span><span><a href="/">{n.home}</a> · <a href="/services">{n.services}</a> · <a href="/blog">{n.blog}</a></span></footer>
      </div>
    </div>
  );
}

/** Menu du haut (logo, liens, langue) pour les pages qui n'utilisent pas SiteShell, comme /academy. Meme contenu que l'en-tete de SiteShell. */
export function SiteTopBar({ active = "", prefs }: { active?: NavKey; prefs?: ReturnType<typeof usePrefs> }) {
  const own = usePrefs();
  const { lang, theme, setLang, toggleTheme } = prefs ?? own;
  const n = NAV[lang];
  const link = (key: NavKey, href: string, label: string) => (
    <a href={href} aria-current={active === key && key !== "" ? "page" : undefined}>{label}</a>
  );
  return (
    <div className="st st-topbar" data-theme={theme}>
      <style dangerouslySetInnerHTML={{ __html: SITE_CSS + ".st.st-topbar{min-height:0;background:transparent;position:relative;z-index:50}.st.st-topbar[data-theme='light']{background:transparent}.st-topbar .st-wrap{padding-bottom:0}" }} />
      <div className="st-wrap">
        <header className="st-head">
          <a className="st-brand" href="/"><iframe src="/HCD-LOGO.html" title="Logo HCD" aria-hidden="true" loading="lazy" tabIndex={-1} className="st-logo" /><strong className="st-bt">HORIZON <span>CYBER DEFENSE</span></strong></a>
          <nav className="st-nav" aria-label={n.aria}>
            {link("", "/", n.home)}
            {link("services", "/services", n.services)}
            {link("ateliers", "/ateliers-jeunes", n.ateliers)}
            {link("blog", "/blog", n.blog)}
            {link("assistance", "/assistance", n.assistance)}
            <a href="/echanger" className="st-chat" aria-current={active === "echanger" ? "page" : undefined}><ChatIcon size={17} />{n.echanger}</a>
            {link("", "/#contact", n.contact)}
          </nav>
          <div className="st-tools">
            <button type="button" onClick={toggleTheme}>{theme === "dark" ? n.light : n.dark}</button>
            <button type="button" aria-pressed={lang === "FR"} onClick={() => setLang("FR")}>FR</button>
            <button type="button" aria-pressed={lang === "EN"} onClick={() => setLang("EN")}>EN</button>
          </div>
        </header>
      </div>
    </div>
  );
}


/** Apparition douce, une seule fois par element, sur toutes les pages qui utilisent SiteShell.
 *  Utilise l'API d'animation du navigateur : aucune classe ni style durable n'est laisse sur les elements. */
function useReveal() {
  useLayoutEffectHcd(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wrap = document.querySelector(".st-wrap");
    if (!wrap) return;
    const sel = ".st-card, :scope > *:not(.st-head):not(.st-foot):not(style):not([data-rv]):not(:has(.st-card)):not(:has([data-rv])), :scope > main > *:not([data-rv]):not(:has(.st-card)):not(:has([data-rv]))";
    let els: HTMLElement[] = [];
    try { els = Array.from(wrap.querySelectorAll<HTMLElement>(sel)); } catch { els = Array.from(wrap.querySelectorAll<HTMLElement>(".st-card")); }
    if (els.length === 0) return;
    els.forEach((el) => { el.style.opacity = "0"; });
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        el.style.removeProperty("opacity");
        el.animate(
          [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
          { duration: 550, delay: Math.min(n, 5) * 70, easing: "ease-out", fill: "backwards" },
        );
        n += 1;
      });
    }, { threshold: 0.08 });
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); els.forEach((el) => el.style.removeProperty("opacity")); };
  }, []);
}

const CHIP_LINKS: Record<string, string> = {
  "Dépannage": "/echanger", "Troubleshooting": "/echanger",
  "Cybersécurité": "/cybersecurite", "Cybersecurity": "/cybersecurite",
  "Cloud": "/services", "Microsoft 365": "/services",
  "Formation": "/sensibilisation", "Training": "/sensibilisation",
};

const HIDE_CHIPS = ["Microsoft 365"];

function useChipLinks() {
  useLayoutEffectChip(() => {
    if (typeof window === "undefined" || !window.location.pathname.startsWith("/assistance")) return;
    if (!document.getElementById("hcd-chip-css")) {
      const st = document.createElement("style");
      st.id = "hcd-chip-css";
      st.textContent = "[data-hcd-chip]{cursor:pointer;text-decoration:none;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease,background .2s ease}[data-hcd-chip]:hover{transform:translateY(-3px);border-color:#22d3ee!important;box-shadow:0 8px 18px rgba(34,211,238,.22)}[data-hcd-chip]:active{transform:scale(.96)}[data-hcd-chip]:focus-visible{outline:2px solid #22d3ee;outline-offset:3px}@media(prefers-reduced-motion:reduce){[data-hcd-chip]{transition:none}[data-hcd-chip]:hover,[data-hcd-chip]:active{transform:none}}";
      document.head.appendChild(st);
    }
    const all = Array.from(document.querySelectorAll<HTMLElement>("span, a, li, div, button, p")).filter(
      (e) => e.children.length === 0 && !e.closest(".st-head, .st-foot") && !!CHIP_LINKS[(e.textContent || "").trim()],
    );
    const groups = new Map<Element, HTMLElement[]>();
    all.forEach((e) => { const p = e.parentElement; if (p) groups.set(p, [...(groups.get(p) || []), e]); });
    const chips: HTMLElement[] = [];
    groups.forEach((g) => { if (new Set(g.map((e) => (e.textContent || "").trim())).size >= 4) chips.push(...g); });
    if (chips.length === 0) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const undo: Array<() => void> = [];
    chips.forEach((el, i) => {
      const href = CHIP_LINKS[(el.textContent || "").trim()];
      if (HIDE_CHIPS.includes((el.textContent || "").trim())) { el.style.display = "none"; return; }
      el.setAttribute("data-hcd-chip", "1");
      if (el instanceof HTMLAnchorElement) {
        el.setAttribute("href", href);
      } else {
        const go = () => { window.location.assign(href); };
        const key = (ev: KeyboardEvent) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); go(); } };
        el.setAttribute("role", "link");
        el.setAttribute("tabindex", "0");
        el.addEventListener("click", go);
        el.addEventListener("keydown", key);
        undo.push(() => { el.removeEventListener("click", go); el.removeEventListener("keydown", key); });
      }
      if (!calm) el.animate([{ opacity: 0, transform: "translateY(14px) scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: 120 + i * 90, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
    });
    return () => { undo.forEach((u) => u()); chips.forEach((el) => { el.removeAttribute("data-hcd-chip"); el.removeAttribute("role"); el.removeAttribute("tabindex"); }); };
  }, []);
}

function useForumLink() {
  useLayoutEffectForum(() => {
    if (typeof window === "undefined" || window.location.pathname.replace(/\/+$/, "") !== "/blog") return;
    const main = document.querySelector(".st-wrap main") || document.querySelector("main");
    if (!main || main.querySelector("[data-hcd-forum]")) return;
    if (!document.getElementById("hcd-forum-css")) {
      const st = document.createElement("style");
      st.id = "hcd-forum-css";
      st.textContent = "[data-hcd-forum] a{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(34,211,238,.55);border-radius:999px;padding:9px 20px;color:#22d3ee;font-weight:700;font-size:.9rem;text-decoration:none;background:rgba(34,211,238,.06);transition:transform .2s ease,box-shadow .2s ease,background .2s ease}[data-hcd-forum] a:hover{transform:translateY(-3px);box-shadow:0 8px 18px rgba(34,211,238,.22);background:rgba(34,211,238,.14)}[data-hcd-forum] a:active{transform:scale(.96)}@media(prefers-reduced-motion:reduce){[data-hcd-forum] a{transition:none}[data-hcd-forum] a:hover{transform:none}}";
      document.head.appendChild(st);
    }
    const box = document.createElement("div");
    box.setAttribute("data-hcd-forum", "1");
    box.style.margin = "6px 0 22px";
    const a = document.createElement("a");
    a.href = "/forum";
    a.textContent = "\u{1F4AC} Forum \u00B7 discussions";
    box.appendChild(a);
    const hero = main.querySelector(".st-hero");
    if (hero) hero.after(box); else main.prepend(box);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) box.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: 150, easing: "ease-out", fill: "backwards" });
    return () => { box.remove(); };
  }, []);
}
