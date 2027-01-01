"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SiteShell, ChatIcon, usePrefs, type Lang } from "../_site/chrome";
import HcdEchange from "../_site/echange"; import HumanCheck, { clearPass } from "../_site/humain";

// Identifiant PUBLIC du site chez le service de chat (Crisp : Parametres > Installation).
// Valeur par defaut ci-dessous ; modifiable via NEXT_PUBLIC_CRISP_WEBSITE_ID dans Vercel. Ce n'est pas un secret.
const CRISP_ID = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID || "cb5187ca-15e3-4ca5-bdde-9971992a4d4a";

declare global {
  interface Window {
    $crisp?: unknown[];
    CRISP_WEBSITE_ID?: string;
  }
}

const CSS = `
.ex-k{color:#fbbf24!important}
.ex-two{display:grid;grid-template-columns:1.2fr 1fr;gap:18px;margin:8px 0 30px}
.ex-card h2{font-size:1.15rem;margin:8px 0 10px}
.ex-card p,.ex-card li{color:var(--mut);font-size:.92rem;line-height:1.55}
.ex-card ul{margin:0;padding-left:18px}.ex-card li{margin:7px 0}.ex-card li b{color:var(--fg)}
.ex-sel{width:100%;box-sizing:border-box;margin-top:5px;padding:11px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--fg);font:inherit}
.ex-form label{display:block;font-size:.85rem;color:var(--mut);margin-top:10px}
.ex-form input[type=text],.ex-form input[type=email]{width:100%;box-sizing:border-box;margin-top:5px;padding:11px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--fg);font:inherit}
.ex-form .ex-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.ex-btn{margin-top:14px;width:100%;padding:12px;border-radius:999px;border:1px solid #fbbf24;background:transparent;color:#fbbf24;font-weight:700;cursor:pointer;font-size:.95rem}
.ex-btn:hover{box-shadow:0 0 14px rgba(251,191,36,.35)}.ex-btn:disabled{opacity:.6;cursor:wait}
.ex-msg{margin-top:12px;font-size:.88rem}.ex-ok{color:#34d399}.ex-err{color:#f87171}
.ex-badge{display:inline-block;font-size:.72rem;color:#34d399;border:1px solid #34d399;border-radius:999px;padding:2px 10px;margin-bottom:6px}
.ex-big{width:64px;height:64px;border-radius:50%;border:1px solid rgba(47,212,255,.5);display:flex;align-items:center;justify-content:center;box-shadow:0 0 18px rgba(47,212,255,.3);background:var(--card);margin-bottom:10px}
.ex-sep{border-top:1px solid var(--line);margin:18px 0 14px}
.ex-open{display:inline-flex;align-items:center;gap:8px;margin-top:12px;padding:11px 22px;border-radius:999px;border:1px solid var(--acc);background:transparent;color:var(--acc);font-weight:700;cursor:pointer}
.ex-wip{margin-top:10px;padding:14px 16px;border:1px dashed rgba(251,146,60,.55);border-radius:12px;background:repeating-linear-gradient(135deg,rgba(251,146,60,.07) 0 10px,transparent 10px 20px);font-size:.9rem;color:var(--mut)}
.ex-wip b{display:block;color:#fb923c;letter-spacing:.12em;font-size:.76rem;margin-bottom:3px}
@media(max-width:760px){.ex-two{grid-template-columns:1fr}}
`;

type Tx = {
  title: string; kicker: string; h1a: string; h1b: string; lead: string;
  reqT: string; reqX: string; name: string; email: string; send: string; sending: string; ok: string; err: string; rate: string; ask: string;
  okT: string; okTc: string; typeL: string; typeA: string; typeC: string; okX: string; open: string; wipT: string; wipX: string; load: string;
  secT: string; sec: string[][];
};
const T: Record<Lang, Tx> = {
  FR: {
    title: "Échanger avec HCD | Adhérents et clients",
    kicker: "ESPACE D'ÉCHANGE · ADHÉRENTS ET CLIENTS",
    h1a: "Échangez ", h1b: "directement avec nous.",
    lead: "Cet espace est réservé aux adhérents et aux clients. Faites une demande d'accès : nous la validons avant d'ouvrir le chat.",
    reqT: "Demander l'accès", reqX: "Indiquez votre nom et votre e-mail. Vous recevrez une réponse par e-mail après validation.",
    name: "Nom", email: "E-mail", send: "Envoyer ma demande", sending: "Envoi…",
    ok: "Demande envoyée. Nous vous répondons après validation.", err: "Envoi impossible pour le moment. Réessayez plus tard ou écrivez-nous via la page contact.", rate: "Trop de demandes. Réessayez dans quelques minutes.", ask: "",
    okT: "Accès adhérent validé", okTc: "Accès client validé", typeL: "Je suis", typeA: "Adhérent", typeC: "Client", okX: "Le chat s'ouvre en bas à droite de l'écran. Écrivez-nous votre message.", open: "Ouvrir le chat",
    wipT: "CHAT EN COURS DE PRÉPARATION", wipX: "Votre accès est validé. Le chat sera activé très bientôt : merci de votre patience.", load: "Vérification de votre accès…",
    secT: "🛡️ Pour votre sécurité",
    sec: [["Accès validé à la main", " : chaque demande est vérifiée avant l'ouverture du chat."], ["Pas de robots", " : filtre anti-spam et limite du nombre de demandes."], ["Chargé après validation", " : le service de chat n'est chargé qu'une fois votre accès validé."], ["Aucune donnée sensible", " : nous ne vous demanderons jamais de mot de passe ni de données bancaires."]],
  },
  EN: {
    title: "Talk to HCD | Members and clients",
    kicker: "DISCUSSION SPACE · MEMBERS AND CLIENTS",
    h1a: "Talk ", h1b: "directly with us.",
    lead: "This space is reserved for members and clients. Request access: we review each request before opening the chat.",
    reqT: "Request access", reqX: "Enter your name and e-mail. You will receive an answer by e-mail after review.",
    name: "Name", email: "E-mail", send: "Send my request", sending: "Sending…",
    ok: "Request sent. We will reply after review.", err: "Unable to send right now. Please try again later or write to us via the contact page.", rate: "Too many requests. Please try again in a few minutes.", ask: "",
    okT: "Member access approved", okTc: "Client access approved", typeL: "I am a", typeA: "Member", typeC: "Client", okX: "The chat opens at the bottom right of your screen. Write us your message.", open: "Open chat",
    wipT: "CHAT BEING PREPARED", wipX: "Your access is approved. The chat will be enabled very soon: thank you for your patience.", load: "Checking your access…",
    secT: "🛡️ For your security",
    sec: [["Manually approved access", ": every request is reviewed before the chat opens."], ["No bots", ": spam filter and limit on the number of requests."], ["Loaded after approval", ": the chat service is only loaded once your access is approved."], ["No sensitive data", ": we will never ask for a password or banking details."]],
  },
};

export default function EchangerPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = T[lang];
  const [auth, setAuth] = useState<"load" | "yes" | "no">("load");
  const [role, setRole] = useState<"adherent" | "client">("adherent");
  const [req, setReq] = useState<"idle" | "sending" | "ok" | "err" | "rate">("idle"); const [human, setHuman] = useState(""); const [hk, setHk] = useState(0);

  useEffect(() => { document.title = t.title; }, [t.title]);

  useEffect(() => {
    let alive = true;
    fetch("/api/membres/session", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => { if (alive) { setAuth(d && d.member ? "yes" : "no"); if (d && d.role === "client") setRole("client"); } })
      .catch(() => { if (alive) setAuth("no"); });
    return () => { alive = false; };
  }, []);

  // Le service de chat n'est charge QUE pour un adherent valide.
  useEffect(() => {
    if (auth !== "yes" || !CRISP_ID) return;
    if (!document.getElementById("crisp-chat")) {
      window.$crisp = [];
      window.CRISP_WEBSITE_ID = CRISP_ID;
      const s = document.createElement("script");
      s.id = "crisp-chat";
      s.src = "https://client.crisp.chat/l.js";
      s.async = true;
      document.head.appendChild(s);
    }
    window.$crisp?.push(["do", "chat:show"]);
    return () => { window.$crisp?.push(["do", "chat:hide"]); };
  }, [auth]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setReq("sending");
    try {
      const res = await fetch("/api/membres/demande", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), website: fd.get("website"), type: fd.get("type"), human }),
      });
      if (res.status === 429) { setReq("rate"); return; } if (res.status === 403) { clearPass(); setHuman(""); setHk((k) => k + 1); setReq("err"); return; }
      if (!res.ok) throw new Error("send");
      setReq("ok");
      form.reset();
    } catch {
      setReq("err");
    }
  }

  const openChat = () => { window.$crisp?.push(["do", "chat:open"]); };

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick ex-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        <div className="ex-two">
          <div className="st-card ex-card">
            {auth === "load" && <p>{t.load}</p>}
            {auth === "yes" && (
              <>
                <div className="ex-big"><ChatIcon size={34} /></div>
                <span className="ex-badge">● {role === "client" ? t.okTc : t.okT}</span>
                {CRISP_ID ? (
                  <>
                    <p>{t.okX}</p>
                    <button type="button" className="ex-open" onClick={openChat}><ChatIcon size={16} />{t.open}</button>
                  </>
                ) : (
                  <div className="ex-wip"><b>{t.wipT}</b>{t.wipX}</div>
                )}
              </>
            )}
            {auth === "no" && (<>
              <form className="ex-form" onSubmit={submit}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
                <h2>{t.reqT}</h2>
                <p>{t.reqX}</p>
                <label>{t.name}<input type="text" name="name" required maxLength={100} autoComplete="name" /></label>
                <label>{t.email}<input type="email" name="email" required maxLength={200} autoComplete="email" /></label>
                <label>{t.typeL}<select name="type" defaultValue="adherent" className="ex-sel"><option value="adherent">{t.typeA}</option><option value="client">{t.typeC}</option></select></label>
                <div className="ex-hp" aria-hidden="true"><label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
                <HumanCheck key={hk} lang={lang} onPass={setHuman} /><button type="submit" className="ex-btn" disabled={req === "sending" || !human}>{req === "sending" ? t.sending : t.send}</button>
                {req === "ok" && <p className="ex-msg ex-ok" role="status">{t.ok}</p>}
                {req === "err" && <p className="ex-msg ex-err" role="alert">{t.err}</p>}
                {req === "rate" && <p className="ex-msg ex-err" role="alert">{t.rate}</p>}
              </form>
                <div className="ex-sep" />
                <HcdEchange lang={lang} mode="full" intro={lang === "EN" ? "Prefer to talk directly?" : "Vous préférez échanger directement ?"} />
              </>
            )}
          </div>
          <div className="st-card ex-card">
            <h2>{t.secT}</h2>
            <ul>{t.sec.map(([b, x]) => <li key={b}><b>{b}</b>{x}</li>)}</ul>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
