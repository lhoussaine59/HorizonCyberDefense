import { ImageResponse } from "next/og";

// Icone de l'application HCD (bouclier cyan sur fond sombre), generee a la volee.
// `safe` = marge supplementaire pour l'icone "maskable" d'Android (zone de securite).
export function hcdIcon(size: number, safe: boolean) {
  const inner = Math.round(size * (safe ? 0.56 : 0.72));
  return new ImageResponse(
    (
      <div style={{ position: "relative", width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#050b1c,#0a1f45)" }}>
        <svg width={inner} height={inner} viewBox="0 0 100 100">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#5ce7f4" />
              <stop offset="1" stopColor="#588aff" />
            </linearGradient>
          </defs>
          <path d="M50 6 L88 20 V48 C88 72 72 88 50 96 C28 88 12 72 12 48 V20 Z" fill="#071329" stroke="url(#g)" strokeWidth="6" />
          <path d="M50 22 L74 31 V48 C74 63 64 74 50 80 C36 74 26 63 26 48 V31 Z" fill="url(#g)" opacity="0.9" />
          </svg>
        <div style={{ position: "absolute", display: "flex", fontSize: Math.round(inner * 0.19), fontWeight: 700, color: "#050b1c", marginTop: Math.round(inner * 0.04) }}>HCD</div>
      </div>
    ),
    { width: size, height: size }
  );
}
