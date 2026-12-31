"use client";

type Lang = "FR" | "EN";
type Mode = "full" | "short" | "bubble";

const T_RAW = process.env.NEXT_PUBLIC_TEAMS_URL ?? "";
const S_RAW = process.env.NEXT_PUBLIC_SLACK_URL ?? "";
const TEAMS = /^https:\/\/teams\.(microsoft|live)\.com\/\S+$/.test(T_RAW) ? T_RAW : "";
const SLACK = /^https:\/\/([a-z0-9-]+\.)?slack\.com\/\S+$/.test(S_RAW) ? S_RAW : "";

const CSS = `
.ex-r{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.ex-i{width:100%;margin:0 0 4px;color:var(--mut,#94a3b8);font-size:.82rem}
.ex-p{display:inline-flex;align-items:center;gap:8px;border:1px solid #1e90c8;border-radius:999px;padding:8px 16px;font-size:.82rem;color:inherit;text-decoration:none;background:rgba(14,165,233,.08)}
.ex-p:hover{background:rgba(14,165,233,.18)}
.ex-p img{display:block;width:20px;height:20px;object-fit:contain}
.hb-btn.ex-b{display:flex;align-items:center;justify-content:center;gap:8px}
.hb-btn.ex-b img{display:block;width:18px;height:18px;object-fit:contain}
`;

export default function HcdEchange({ lang, mode = "full", intro }: { lang: Lang; mode?: Mode; intro?: string }) {
  const items = [
    TEAMS && { key: "teams", name: "Teams", href: TEAMS, img: "/echange/teams.png" },
    SLACK && { key: "slack", name: "Slack", href: SLACK, img: "/echange/slack.png" },
  ].filter(Boolean) as { key: string; name: string; href: string; img: string }[];
  if (items.length === 0) return null;
  const pre = lang === "EN" ? "Contact us on " : "Contactez-nous sur ";
  const label = (n: string) => (mode === "short" ? n : pre + n);
  const aria = (n: string) => pre + n + (lang === "EN" ? " (new tab)" : " (nouvel onglet)");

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
