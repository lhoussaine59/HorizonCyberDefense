// Cartes de tableaux de bord inclinées affichées derrière la carte d'accueil.
// Contenu purement illustratif (données fictives), généré de façon déterministe.

type Lang = "FR" | "EN";

const f1 = (v: number) => v.toFixed(1);

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Cartographie des risques (anneaux segmentés aux couleurs HCD)
const RADAR = (() => {
  const rnd = seeded(4);
  const pal = ["#22d3ee", "#38bdf8", "#3b82f6", "#6366f1", "#22d3ee", "#0ea5e9"];
  const out: { d: string; fill: string; op: number }[] = [];
  const cx = 120;
  const cy = 128;
  const rings: [number, number, number][] = [
    [30, 52, 12],
    [54, 76, 20],
    [78, 98, 30],
    [100, 118, 44],
  ];
  for (const [r0, r1, n] of rings) {
    let a = 0;
    for (let i = 0; i < n; i++) {
      const sp = (2 * Math.PI) / n;
      const a0 = a + 0.012;
      const a1 = a + sp - 0.012;
      a += sp;
      let fill = pal[Math.floor(rnd() * pal.length)];
      let op = 0.35 + rnd() * 0.6;
      const alert = rnd();
      if (alert < 0.06) {
        fill = "#f59e0b";
        op = 0.95;
      } else if (alert > 0.985) {
        fill = "#ef4444";
        op = 1;
      }
      const p = (r: number, t: number) => `${f1(cx + r * Math.cos(t))},${f1(cy + r * Math.sin(t))}`;
      out.push({
        d: `M${p(r1, a0)} A${r1},${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0},${r0} 0 0 0 ${p(r0, a0)} Z`,
        fill,
        op,
      });
    }
  }
  return out;
})();

function areaPoints(w: number, h: number, seed: number): { line: string; poly: string } {
  const rnd = seeded(seed);
  let y = h * 0.55;
  const pts: string[] = [];
  for (let i = 0; i < 30; i++) {
    y += (rnd() - 0.5) * 13;
    y = Math.max(10, Math.min(h - 12, y));
    pts.push(`${f1((i * w) / 29)},${f1(y)}`);
  }
  const line = pts.join(" ");
  return { line, poly: `0,${h} ${line} ${w},${h}` };
}

const AREA1 = areaPoints(300, 110, 3);
const AREA2 = areaPoints(300, 50, 8);

const L = {
  FR: {
    status: "Surveillance active",
    d: { t: "Conformité", h: "Conformité & sauvegardes", bars: ["Sauvegardes", "RGPD", "MFA activé", "Correctifs"] },
    b: { t: "Surface d’attaque", h: "Cartographie des risques" },
    a: {
      t: "Score de sécurité",
      sub: "Score HCD / 100",
      bars: ["Cybersécurité", "Cloud", "Data", "Formation"],
      rows: [
        ["Pare-feu : règles à jour", "OK", "#10b981"],
        ["Sauvegarde nocturne", "OK", "#10b981"],
        ["3 comptes sans MFA", "À traiter", "#f59e0b"],
        ["Certificat expirant", "14 j", "#f59e0b"],
      ],
    },
    c: { t: "Supervision Cloud", h: "Disponibilité · 30 jours" },
  },
  EN: {
    status: "Active monitoring",
    d: { t: "Compliance", h: "Compliance & backups", bars: ["Backups", "GDPR", "MFA enabled", "Patches"] },
    b: { t: "Attack surface", h: "Risk map" },
    a: {
      t: "Security score",
      sub: "HCD score / 100",
      bars: ["Cybersecurity", "Cloud", "Data", "Training"],
      rows: [
        ["Firewall: rules up to date", "OK", "#10b981"],
        ["Nightly backup", "OK", "#10b981"],
        ["3 accounts without MFA", "To do", "#f59e0b"],
        ["Certificate expiring", "14 d", "#f59e0b"],
      ],
    },
    c: { t: "Cloud monitoring", h: "Availability · 30 days" },
  },
} as const;

function Shield() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
      <path d="M7 1 12.5 3v4.6c0 3.3-2.3 5.7-5.5 7.4C3.8 13.300 1.500 10.900 1.500 7.600V3z" fill="rgba(34,211,238,.15)" stroke="#22d3ee" strokeWidth="1.2" />
      <circle cx="7" cy="7.600" r="1.800" fill="#22d3ee" />
    </svg>
  );
}

function Head({ title, status }: { title: string; status: string }) {
  return (
    <div className="dx-ph">
      <Shield />
      <b>HCD CONSOLE</b>
      <span>/ {title}</span>
      <em>
        <i />
        {status}
      </em>
    </div>
  );
}

function Bar({ label, v, c1, c2 }: { label: string; v: number; c1: string; c2: string }) {
  return (
    <div className="dx-br">
      <label>{label}</label>
      <div className="dx-tr">
        <u style={{ width: `${v}%`, background: `linear-gradient(90deg,${c1},${c2})` }} />
      </div>
      <b>{v}%</b>
    </div>
  );
}

const sh = (d: number) => <div className="dx-shn" style={{ animationDelay: `-${d}s` }} />;

export default function DashScene({ lang }: { lang: Lang }) {
  const t = L[lang];
  const r = 86;
  const arc = Math.PI * r;
  const arcD = `M12,${r + 12} A${r},${r} 0 0 1 ${2 * r + 12},${r + 12}`;
  return (
    <div className="dx-scene" aria-hidden="true">
      <style dangerouslySetInnerHTML={{ __html: DX_CSS }} />
      <div className="dx-plane">
        <div className="dx-pn dx-d">
          <Head title={t.d.t} status={t.status} />
          <div className="dx-bd">
            <div className="dx-tt">{t.d.h}</div>
            <Bar label={t.d.bars[0]} v={98} c1="#22d3ee" c2="#5eead4" />
            <Bar label={t.d.bars[1]} v={87} c1="#3b82f6" c2="#22d3ee" />
            <Bar label={t.d.bars[2]} v={94} c1="#6366f1" c2="#38bdf8" />
            <Bar label={t.d.bars[3]} v={81} c1="#f59e0b" c2="#fcd34d" />
          </div>
          {sh(2.25)}
        </div>

        <div className="dx-pn dx-b">
          <Head title={t.b.t} status={t.status} />
          <div className="dx-bd">
            <div className="dx-tt">{t.b.h}</div>
            <svg width="270" height="250" viewBox="0 0 270 250" style={{ display: "block", margin: "4px auto 0" }}>
              <g transform="translate(15,-5) scale(.97)">
                {RADAR.map((s, i) => (
                  <path key={i} d={s.d} fill={s.fill} opacity={s.op.toFixed(2)} />
                ))}
                <circle cx="120" cy="128" r="124" fill="none" stroke="#22d3ee" strokeOpacity=".35" strokeDasharray="2 5" />
                <circle cx="120" cy="128" r="26" fill="#0a1b3a" stroke="#22d3ee" strokeWidth="1.5" />
                <g transform="translate(105,108) scale(2.1)">
                  <path d="M7 1 12.5 3v4.6c0 3.3-2.3 5.7-5.5 7.4C3.8 13.3 1.5 10.9 1.5 7.6V3z" fill="rgba(34,211,238,.15)" stroke="#22d3ee" strokeWidth="1" />
                </g>
              </g>
            </svg>
          </div>
          {sh(1.5)}
          <div className="dx-fl" />
        </div>

        <div className="dx-pn dx-a">
          <Head title={t.a.t} status={t.status} />
          <div className="dx-bd">
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <svg width={2 * r + 24} height={r + 40}>
                <defs>
                  <linearGradient id="dxg" x1="0" x2="1">
                    <stop offset="0" stopColor="#22d3ee" />
                    <stop offset="1" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
                <path d={arcD} fill="none" stroke="#fff" strokeOpacity=".1" strokeWidth="12" strokeLinecap="round" />
                <path
                  d={arcD}
                  fill="none"
                  stroke="url(#dxg)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${f1(arc * 0.87)} ${f1(arc)}`}
                  style={{ filter: "drop-shadow(0 0 6px #3b82f6)" }}
                />
                <text x={r + 12} y={r - 2} textAnchor="middle" fontSize="40" fontWeight="700" fill="#fff">87</text>
                <text x={r + 12} y={r + 20} textAnchor="middle" fontSize="12" fill="#9fb8d6">{t.a.sub}</text>
              </svg>
              <div style={{ flex: 1 }}>
                <Bar label={t.a.bars[0]} v={91} c1="#22d3ee" c2="#38bdf8" />
                <Bar label={t.a.bars[1]} v={84} c1="#3b82f6" c2="#22d3ee" />
                <Bar label={t.a.bars[2]} v={88} c1="#6366f1" c2="#3b82f6" />
                <Bar label={t.a.bars[3]} v={79} c1="#5eead4" c2="#22d3ee" />
              </div>
            </div>
            {t.a.rows.map(([a, b, c]) => (
              <div className="dx-rw" key={a}>
                <i style={{ background: c }} />
                <span>{a}</span>
                <em>{b}</em>
              </div>
            ))}
          </div>
          {sh(0.75)}
        </div>

        <div className="dx-pn dx-c">
          <Head title={t.c.t} status={t.status} />
          <div className="dx-bd">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div className="dx-tt">{t.c.h}</div>
              <div className="dx-kp">99,98%</div>
            </div>
            <svg width="300" height="110">
              <defs>
                <linearGradient id="dxa1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#22d3ee" stopOpacity=".45" />
                  <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[1, 2, 3].map((k) => (
                <line key={k} x1="0" y1={(k * 110) / 4} x2="300" y2={(k * 110) / 4} stroke="#fff" strokeOpacity=".07" />
              ))}
              <polygon points={AREA1.poly} fill="url(#dxa1)" />
              <polyline points={AREA1.line} fill="none" stroke="#22d3ee" strokeWidth="2" />
            </svg>
            <svg width="300" height="50">
              <polyline points={AREA2.line} fill="none" stroke="#6366f1" strokeWidth="2" />
            </svg>
          </div>
          {sh(0)}
        </div>
      </div>
    </div>
  );
}

const DX_CSS = `
.dx-scene{position:absolute;left:50%;top:50%;width:980px;height:800px;margin:-630px 0 0 -390px;perspective:2200px;pointer-events:none;z-index:0}
.dx-plane{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(58deg) rotateZ(-38deg) translate(10px,90px) scale(.88)}
.dx-pn{position:absolute;overflow:hidden;border-radius:8px;color:#e6f4ff;background:linear-gradient(160deg,#10294f,#081733);box-shadow:0 30px 55px rgba(0,0,0,.65),0 0 0 1px rgba(245,196,81,.6),0 0 30px rgba(34,211,238,.28)}
.dx-pn:before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,transparent,#f5c451,#22d3ee,transparent);z-index:2}
.dx-pn:after{content:"";position:absolute;inset:0;border-radius:8px;box-shadow:inset 0 0 0 1px rgba(245,196,81,.25);pointer-events:none;z-index:4}
.dx-a{left:80px;top:360px;width:420px;height:300px}.dx-b{left:560px;top:120px;width:320px;height:330px}
.dx-c{left:520px;top:520px;width:340px;height:260px}.dx-d{left:20px;top:40px;width:340px;height:240px}
.dx-ph{display:flex;align-items:center;gap:7px;padding:9px 12px;background:rgba(5,11,28,.55);border-bottom:1px solid rgba(34,211,238,.2);font-size:11px}
.dx-ph b{letter-spacing:1.5px;color:#fff;font-size:10.5px}.dx-ph span{color:#7fa6cc}
.dx-ph em{margin-left:auto;font-style:normal;color:#5eead4;font-size:10px;display:flex;align-items:center;gap:5px}
.dx-ph em i{width:6px;height:6px;border-radius:50%;background:#10b981;box-shadow:0 0 6px #10b981}
.dx-bd{padding:10px 14px}.dx-tt{font-size:12px;font-weight:600;color:#cfe6ff;margin-bottom:8px}
.dx-br{display:flex;align-items:center;gap:8px;margin:7px 0;font-size:11px}.dx-br label{width:84px;color:#9fb8d6}
.dx-tr{flex:1;height:7px;background:rgba(255,255,255,.09);border-radius:4px;overflow:hidden}
.dx-tr u{display:block;height:100%;border-radius:4px;box-shadow:0 0 8px rgba(34,211,238,.6)}
.dx-br b{width:32px;text-align:right;color:#fff;font-weight:600}
.dx-rw{display:flex;align-items:center;gap:8px;height:22px;border-top:1px solid rgba(255,255,255,.07);font-size:10.5px;color:#b9cde6}
.dx-rw i{width:7px;height:7px;border-radius:50%}.dx-rw em{margin-left:auto;font-style:normal;color:#fff;opacity:.85}
.dx-kp{font-size:24px;font-weight:700;color:#f5c451;text-shadow:0 0 12px rgba(245,196,81,.7)}
.dx-shn{position:absolute;top:0;bottom:0;left:0;width:100%;z-index:5;pointer-events:none;mix-blend-mode:screen;
background:linear-gradient(108deg,transparent 38%,rgba(255,255,255,.10) 44%,rgba(255,226,150,.65) 50%,rgba(255,255,255,.10) 56%,transparent 62%);animation:dxSwp 3s ease-in-out infinite}
@keyframes dxSwp{0%{transform:translateX(-110%)}38%,100%{transform:translateX(110%)}}
.dx-fl{position:absolute;right:14%;top:12%;width:70px;height:70px;z-index:6;pointer-events:none;opacity:0;animation:dxFls 3s ease-in-out infinite;
background:radial-gradient(circle,#fff 0,rgba(255,226,150,.8) 8%,transparent 40%),linear-gradient(90deg,transparent 0,rgba(255,255,255,.95) 50%,transparent 100%) center/100% 2px no-repeat,linear-gradient(0deg,transparent 0,rgba(255,255,255,.95) 50%,transparent 100%) center/2px 100% no-repeat}
@keyframes dxFls{0%,18%{opacity:0;transform:scale(.3) rotate(0)}30%{opacity:1;transform:scale(1) rotate(20deg)}46%,100%{opacity:0;transform:scale(.4) rotate(40deg)}}
@media (max-width:1399px){.dx-plane{transform:rotateX(58deg) rotateZ(-38deg) translate(10px,90px) scale(.8)}.dx-scene{margin-left:-420px}}
@media (max-width:1199px){.dx-scene{opacity:.55;margin-left:-440px}.dx-plane{transform:rotateX(58deg) rotateZ(-38deg) translate(10px,90px) scale(.72)}}
@media (max-width:1023px){.dx-scene{display:none}}
@media (prefers-reduced-motion:reduce){.dx-shn,.dx-fl{animation:none}.dx-shn{display:none}.dx-fl{display:none}}
`;
