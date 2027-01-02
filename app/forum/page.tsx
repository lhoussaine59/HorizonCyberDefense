"use client";

// hcd-forum : forum reserve aux membres acceptes (espace membres HCD Academy)
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { SiteShell, usePrefs } from "../_site/chrome";
import HumanCheck, { clearPass } from "../_site/humain";

type Topic = { id: number; title: string; author: string; at: string; replies: number };
type Post = { id: number; author: string; body: string; at: string; mine: boolean };
type Opened = { topic: Post & { title: string }; replies: Post[] };

const CSS = `
.fo-k{color:#22d3ee!important}
.fo-two{display:grid;grid-template-columns:1fr 310px;gap:16px;margin:8px 0 30px;align-items:start}
.fo-card{animation:fo-in .5s ease both}
.fo-lab{font-size:.7rem;letter-spacing:.1em;color:#22d3ee;font-weight:800;margin-bottom:8px}
.fo-t{display:flex;align-items:center;gap:12px;padding:11px 8px;border-radius:14px;border:0;background:transparent;color:var(--fg);width:100%;text-align:left;cursor:pointer;font:inherit;transition:background .2s,transform .2s}
.fo-t:hover{background:rgba(34,211,238,.08);transform:translateX(3px)}
.fo-ic{width:36px;height:36px;border:1px solid rgba(34,211,238,.35);border-radius:12px;display:flex;align-items:center;justify-content:center;flex:none}
.fo-tt{flex:1;min-width:0}.fo-tt b{font-weight:600;font-size:.95rem;display:block}.fo-tt small{color:var(--mut);font-size:.76rem}
.fo-pill{display:inline-flex;align-items:center;border:1px solid rgba(34,211,238,.5);border-radius:999px;padding:4px 12px;font-size:.76rem;color:#22d3ee;font-weight:700;white-space:nowrap;background:transparent}
.fo-pill.g{border-color:#34d399;color:#34d399}.fo-pill.a{border-color:#f59e0b;color:#fbbf24}
.fo-rules{border:1px dashed #f59e0b;background:rgba(245,158,11,.06);border-radius:16px;padding:14px 16px;font-size:.84rem;color:var(--mut);line-height:1.7}.fo-rules b{color:#fbbf24}
.fo-in,.fo-ta{width:100%;box-sizing:border-box;margin-top:8px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--fg);font:inherit;font-size:.9rem}
.fo-ta{min-height:96px;resize:vertical}
.fo-chk{display:flex;gap:8px;align-items:flex-start;font-size:.82rem;color:var(--mut);margin:10px 0 4px}
.fo-btn{border:1px solid #22d3ee;border-radius:999px;padding:8px 18px;font-weight:800;color:#22d3ee;background:transparent;cursor:pointer;font-size:.86rem;text-decoration:none;transition:transform .2s,box-shadow .2s}
.fo-btn:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(34,211,238,.22)}.fo-btn:disabled{opacity:.55;cursor:wait;transform:none;box-shadow:none}
.fo-btn.go{background:linear-gradient(90deg,#22d3ee,#3b82f6);color:#031018;border-color:transparent}
.fo-btn.sm{padding:3px 11px;font-size:.72rem;font-weight:700;color:var(--mut);border-color:var(--line)}
.fo-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}
.fo-msg{margin-top:10px;font-size:.86rem}.fo-ok{color:#34d399}.fo-err{color:#f87171}
.fo-post{border-top:1px solid var(--line);padding:14px 4px;animation:fo-in .4s ease both}.fo-post:first-of-type{border-top:0}
.fo-meta{font-size:.76rem;color:var(--mut);margin-bottom:6px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}.fo-meta b{color:var(--fg)}
.fo-body{white-space:pre-wrap;word-break:break-word;font-size:.92rem;line-height:1.6}
.fo-gate{text-align:center;padding:26px 16px}.fo-gate h2{margin:8px 0 6px}.fo-gate p{color:var(--mut);font-size:.9rem;line-height:1.6;margin:0 auto 12px;max-width:560px}
.fo-form{max-width:420px;margin:14px auto 0;text-align:left}
.fo-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
@keyframes fo-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:860px){.fo-two{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.fo-card,.fo-post{animation:none}.fo-t:hover,.fo-btn:hover{transform:none}}
`;

const TX = {
  FR: {
    kicker: "COMMUNAUTÉ · MEMBRES", h1a: "Le ", h1b: "forum", lead: "Posez vos questions et échangez entre membres, dans le respect de chacun.",
    topics: "DISCUSSIONS", none: "Aucune discussion pour le moment : lancez la première !", replies: "réponse(s)", by: "par",
    rulesT: "📜 Règles à respecter", rules: ["Restez poli : pas d'insultes ni de harcèlement", "Pas de publicité ni de spam", "Ne publiez aucune donnée personnelle ou secrète (mots de passe, clés…)", "Un message signalé peut être masqué par l'administrateur"],
    newT: "NOUVELLE DISCUSSION", title: "Titre", message: "Votre message…", accept: "J'ai lu et j'accepte les règles", publish: "Publier", sending: "Envoi…",
    reply: "Répondre", replyPh: "Votre réponse…", back: "← Toutes les discussions", report: "Signaler", reported: "Merci, signalé.", mine: "(vous)",
    ok: "Message publié.", needRules: "Cochez la case des règles avant de publier.", bad: "Votre message contient des termes interdits. Reformulez-le poliment.", spam: "Trop de liens : message refusé.", rate: "Trop de messages d'affilée. Patientez quelques minutes.", fail: "Publication impossible. Réessayez.", invalid: "Titre ou message trop court.",
    gateT: "Forum réservé aux membres", gateP: "Demandez votre accès avec votre e-mail : après une vérification « je suis humain », l'administrateur valide votre inscription et vous recevez votre lien par e-mail.",
    name: "Votre nom", email: "Votre e-mail", ask: "Demander mon accès", asking: "Envoi…", sent: "Demande envoyée. Dès que l'administrateur l'aura acceptée, vous recevrez votre lien par e-mail.", human: "Vérification humaine refusée : réessayez.", already: "Déjà membre ? Ouvrez le lien reçu par e-mail pour vous connecter.",
    pending: "Validation par l'administrateur", off: "Le forum n'est pas encore disponible. Réessayez plus tard.", load: "Chargement…", connected: "● Connecté",
  },
  EN: {
    kicker: "COMMUNITY · MEMBERS", h1a: "The ", h1b: "forum", lead: "Ask questions and chat with other members, with respect for everyone.",
    topics: "DISCUSSIONS", none: "No discussion yet: start the first one!", replies: "repl(ies)", by: "by",
    rulesT: "📜 Rules to follow", rules: ["Stay polite: no insults or harassment", "No advertising or spam", "Never post personal or secret data (passwords, keys…)", "A reported message may be hidden by the administrator"],
    newT: "NEW DISCUSSION", title: "Title", message: "Your message…", accept: "I have read and accept the rules", publish: "Post", sending: "Sending…",
    reply: "Reply", replyPh: "Your reply…", back: "← All discussions", report: "Report", reported: "Thanks, reported.", mine: "(you)",
    ok: "Message posted.", needRules: "Tick the rules box before posting.", bad: "Your message contains forbidden words. Please rephrase it politely.", spam: "Too many links: message refused.", rate: "Too many messages in a row. Please wait a few minutes.", fail: "Could not post. Try again.", invalid: "Title or message too short.",
    gateT: "Forum for members only", gateP: "Request access with your e-mail: after a “I am human” check, the administrator approves your registration and you receive your link by e-mail.",
    name: "Your name", email: "Your e-mail", ask: "Request access", asking: "Sending…", sent: "Request sent. Once the administrator accepts it, you will receive your link by e-mail.", human: "Human check refused: try again.", already: "Already a member? Open the link you received by e-mail to sign in.",
    pending: "Approval by the administrator", off: "The forum is not available yet. Please try again later.", load: "Loading…", connected: "● Signed in",
  },
} as const;

export default function ForumPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = TX[lang];
  const [state, setState] = useState<"load" | "gate" | "off" | "ok">("load");
  const [topics, setTopics] = useState<Topic[]>([]);
  const [open, setOpen] = useState<Opened | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [rules, setRules] = useState(false);
  const [msg, setMsg] = useState<{ k: "ok" | "err"; s: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [reportedIds, setReportedIds] = useState<number[]>([]);
  const [req, setReq] = useState<"idle" | "sending" | "ok" | "err" | "human" | "rate">("idle");
  const [human, setHuman] = useState("");
  const [hk, setHk] = useState(0);

  const loadList = useCallback(async () => {
    try {
      const r = await fetch("/api/forum", { cache: "no-store" });
      if (r.status === 401) { setState("gate"); return; }
      if (!r.ok) { setState("off"); return; }
      const j = (await r.json()) as { topics: Topic[] };
      setTopics(j.topics);
      setState("ok");
    } catch {
      setState("off");
    }
  }, []);

  useEffect(() => { void loadList(); }, [loadList]);

  async function openTopic(id: number) {
    setMsg(null); setBody(""); setRules(false);
    try {
      const r = await fetch("/api/forum?id=" + id, { cache: "no-store" });
      if (r.ok) setOpen((await r.json()) as Opened);
    } catch { /* ignore */ }
  }

  function explain(code: string): string {
    if (code === "bad_words") return t.bad;
    if (code === "spam") return t.spam;
    if (code === "rate_limited") return t.rate;
    if (code === "rules_not_accepted") return t.needRules;
    if (code === "invalid") return t.invalid;
    return t.fail;
  }

  async function publish(e: FormEvent, reply: boolean) {
    e.preventDefault();
    if (!rules) { setMsg({ k: "err", s: t.needRules }); return; }
    setBusy(true); setMsg(null);
    try {
      const r = await fetch("/api/forum", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reply && open ? { action: "reply", topic: open.topic.id, body, rules } : { action: "topic", title, body, rules }),
      });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) { setMsg({ k: "err", s: explain(j.error || "") }); return; }
      setMsg({ k: "ok", s: t.ok });
      setBody(""); setTitle(""); setRules(false);
      if (reply && open) await openTopic(open.topic.id); else await loadList();
    } catch {
      setMsg({ k: "err", s: t.fail });
    } finally {
      setBusy(false);
    }
  }

  async function report(id: number) {
    try {
      const r = await fetch("/api/forum", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "report", id }) });
      if (r.ok) setReportedIds((x) => [...x, id]);
    } catch { /* ignore */ }
  }

  async function ask(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setReq("sending");
    try {
      const r = await fetch("/api/membres/demande", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), website: fd.get("website"), type: "adherent", human }),
      });
      if (r.status === 429) { setReq("rate"); return; }
      if (r.status === 403) { clearPass(); setHuman(""); setHk((k) => k + 1); setReq("human"); return; }
      setReq(r.ok ? "ok" : "err");
    } catch {
      setReq("err");
    }
  }

  const rulesBox = (
    <div className="fo-rules"><b>{t.rulesT}</b><br />{t.rules.map((x) => <span key={x}>• {x}<br /></span>)}</div>
  );

  const postView = (p: Post, isTopic: boolean) => (
    <div className="fo-post" key={p.id}>
      <div className="fo-meta"><b>{p.author}{p.mine ? " " + t.mine : ""}</b><span>{p.at}</span>
        {!p.mine && (reportedIds.includes(p.id) ? <span>{t.reported}</span> : <button type="button" className="fo-btn sm" onClick={() => report(p.id)}>⚑ {t.report}</button>)}
      </div>
      <div className="fo-body">{p.body}</div>
      {isTopic ? null : null}
    </div>
  );

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick fo-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em> HCD</h1>
          <p className="st-lead">{t.lead}</p>
        </section>

        {state === "load" && <p className="st-lead">{t.load}</p>}
        {state === "off" && <div className="st-card fo-card"><p className="st-lead">{t.off}</p></div>}

        {state === "gate" && (
          <div className="st-card fo-card fo-gate">
            <div style={{ fontSize: "2rem" }}>🔒</div>
            <h2>{t.gateT}</h2>
            <p>{t.gateP}</p>
            <span className="fo-pill a">{t.pending}</span>
            {req === "ok" ? (
              <p className="fo-ok" style={{ marginTop: 16 }}>{t.sent}</p>
            ) : (
              <form className="fo-form" onSubmit={ask}>
                <input className="fo-in" name="name" type="text" required maxLength={100} placeholder={t.name} aria-label={t.name} autoComplete="name" />
                <input className="fo-in" name="email" type="email" required maxLength={200} placeholder={t.email} aria-label={t.email} autoComplete="email" />
                <input className="fo-hp" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div style={{ marginTop: 10 }}><HumanCheck key={hk} lang={lang} onPass={setHuman} /></div>
                <div className="fo-row"><button type="submit" className="fo-btn go" disabled={req === "sending" || !human}>{req === "sending" ? t.asking : t.ask}</button></div>
                {req === "human" && <p className="fo-msg fo-err">{t.human}</p>}
                {req === "rate" && <p className="fo-msg fo-err">{t.rate}</p>}
                {req === "err" && <p className="fo-msg fo-err">{t.fail}</p>}
              </form>
            )}
            <p style={{ marginTop: 16, fontSize: ".8rem" }}>{t.already}</p>
          </div>
        )}

        {state === "ok" && !open && (
          <div className="fo-two">
            <div className="st-card fo-card">
              <div className="fo-lab">{t.topics}</div>
              {topics.length === 0 && <p className="st-lead">{t.none}</p>}
              {topics.map((x) => (
                <button key={x.id} type="button" className="fo-t" onClick={() => openTopic(x.id)}>
                  <span className="fo-ic" aria-hidden="true">💬</span>
                  <span className="fo-tt"><b>{x.title}</b><small>{t.by} {x.author} · {x.at}</small></span>
                  <span className="fo-pill">{x.replies} {t.replies}</span>
                </button>
              ))}
            </div>
            <div>
              {rulesBox}
              <form className="st-card fo-card" style={{ marginTop: 12 }} onSubmit={(e) => publish(e, false)}>
                <div className="fo-lab">{t.newT}</div>
                <input className="fo-in" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} required placeholder={t.title} aria-label={t.title} />
                <textarea className="fo-ta" value={body} onChange={(e) => setBody(e.target.value)} maxLength={3000} required placeholder={t.message} aria-label={t.message} />
                <label className="fo-chk"><input type="checkbox" checked={rules} onChange={(e) => setRules(e.target.checked)} /> {t.accept}</label>
                <div className="fo-row"><button type="submit" className="fo-btn go" disabled={busy}>{busy ? t.sending : t.publish}</button></div>
                {msg && <p className={"fo-msg " + (msg.k === "ok" ? "fo-ok" : "fo-err")}>{msg.s}</p>}
              </form>
            </div>
          </div>
        )}

        {state === "ok" && open && (
          <div className="fo-two">
            <div className="st-card fo-card">
              <button type="button" className="fo-btn sm" onClick={() => { setOpen(null); setMsg(null); void loadList(); }}>{t.back}</button>
              <h2 style={{ fontSize: "1.2rem", margin: "12px 0 4px" }}>{open.topic.title}</h2>
              {postView(open.topic, true)}
              {open.replies.map((r) => postView(r, false))}
              <form onSubmit={(e) => publish(e, true)} style={{ marginTop: 10 }}>
                <textarea className="fo-ta" value={body} onChange={(e) => setBody(e.target.value)} maxLength={3000} required placeholder={t.replyPh} aria-label={t.replyPh} />
                <label className="fo-chk"><input type="checkbox" checked={rules} onChange={(e) => setRules(e.target.checked)} /> {t.accept}</label>
                <div className="fo-row"><button type="submit" className="fo-btn go" disabled={busy}>{busy ? t.sending : t.reply}</button></div>
                {msg && <p className={"fo-msg " + (msg.k === "ok" ? "fo-ok" : "fo-err")}>{msg.s}</p>}
              </form>
            </div>
            <div>{rulesBox}</div>
          </div>
        )}
      </main>
    </SiteShell>
  );
}
