"use client";

// Moderation du forum (proprietaire seul). Acces : meme connexion que /admin.
import { useCallback, useEffect, useState } from "react";

type P = { id: number; parent: number | null; author: string; email: string; title: string; body: string; status: string; reports: number; at: string };

export default function AdminForumPage() {
  const [posts, setPosts] = useState<P[] | null>(null);
  const [denied, setDenied] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch("/api/forum/admin", { cache: "no-store" });
    if (r.status === 403) { setDenied(true); return; }
    setPosts(((await r.json()) as { posts: P[] }).posts);
  }, []);
  useEffect(() => { void load(); }, [load]);

  async function act(id: number, action: "hide" | "show" | "delete") {
    if (action === "delete" && !window.confirm("Supprimer définitivement ce message (et ses réponses) ?")) return;
    await fetch("/api/forum/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, action }) });
    await load();
  }

  const box = { maxWidth: 900, margin: "0 auto", padding: "24px 16px", fontFamily: "Segoe UI, Arial, sans-serif", color: "#e8f4ff" } as const;
  const btn = { border: "1px solid #22d3ee", borderRadius: 999, background: "transparent", color: "#22d3ee", padding: "4px 12px", cursor: "pointer", fontWeight: 700, marginRight: 6 } as const;

  return (
    <div style={{ minHeight: "100vh", background: "#050d1a" }}>
      <div style={box}>
        <h1 style={{ fontWeight: 500 }}>Modération du forum</h1>
        <p><a href="/admin" style={{ color: "#22d3ee" }}>← Administration</a> · <a href="/forum" style={{ color: "#22d3ee" }}>Voir le forum</a></p>
        {denied && <p style={{ color: "#f87171" }}>Accès refusé : connectez-vous d'abord à l'administration (lien envoyé par e-mail), puis revenez ici.</p>}
        {!denied && posts === null && <p>Chargement…</p>}
        {posts && posts.length === 0 && <p>Aucun message pour le moment.</p>}
        {posts && posts.map((p) => (
          <div key={p.id} style={{ border: "1px solid " + (p.status === "hidden" || p.reports > 0 ? "#f59e0b" : "#17395c"), borderRadius: 14, padding: 14, margin: "10px 0", background: "#0a1e37" }}>
            <div style={{ fontSize: 13, color: "#9bb7d3", marginBottom: 6 }}>
              n° {p.id} · {p.parent === null ? "Discussion" : "Réponse à " + p.parent} · {p.author} ({p.email}) · {p.at}
              {p.status === "hidden" && <b style={{ color: "#fbbf24" }}> · MASQUÉ</b>}
              {p.reports > 0 && <b style={{ color: "#f87171" }}> · {p.reports} signalement(s)</b>}
            </div>
            {p.title && <div style={{ fontWeight: 700 }}>{p.title}</div>}
            <div style={{ whiteSpace: "pre-wrap", wordBreak: "break-word", margin: "6px 0 10px" }}>{p.body}</div>
            {p.status === "hidden" ? <button type="button" style={btn} onClick={() => act(p.id, "show")}>Rétablir</button> : <button type="button" style={btn} onClick={() => act(p.id, "hide")}>Masquer</button>}
            <button type="button" style={{ ...btn, borderColor: "#f87171", color: "#f87171" }} onClick={() => act(p.id, "delete")}>Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
}
