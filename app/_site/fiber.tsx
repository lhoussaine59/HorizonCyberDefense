"use client";

import { useEffect, useRef } from "react";

const CSS = `
.fbx{position:fixed;top:0;left:0;right:0;height:6px;z-index:2147483000;pointer-events:none}
.fbx-rail{position:absolute;left:0;right:0;top:2px;height:2px;border-radius:2px;background:rgba(47,212,255,.12)}
.fbx-on{position:absolute;left:0;top:1px;height:4px;width:0;border-radius:3px;background:linear-gradient(90deg,#0b5cff,#2fd4ff 60%,#b6f3ff);box-shadow:0 0 8px #2fd4ff,0 0 18px rgba(47,212,255,.55);opacity:0;transition:opacity .25s}
.fbx-on.fbx-vis{opacity:1}
.fbx-on::before{content:"";position:absolute;inset:0;border-radius:3px;background:linear-gradient(90deg,transparent 0,rgba(255,255,255,.95) 50%,transparent 100%) 0 0/70px 100% repeat-x;animation:fbxRun 2.4s linear infinite;mix-blend-mode:overlay}
.fbx-on::after{content:"";position:absolute;right:-5px;top:-2px;width:12px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 10px 4px #2fd4ff,0 0 24px 8px rgba(47,212,255,.65)}
@keyframes fbxRun{from{background-position:0 0}to{background-position:140px 0}}
@media (prefers-reduced-motion:reduce){.fbx-on::before{animation:none}}
`;

/** Fibre optique en haut de l'écran : s'allume en descendant la page, se rétracte en remontant. */
export default function FiberProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = bar.current;
      if (!el) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY || doc.scrollTop;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      el.style.width = (p * 100).toFixed(2) + "%";
      el.classList.toggle("fbx-vis", p > 0.002);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onScroll) : null;
    ro?.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fbx" aria-hidden="true">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="fbx-rail" />
      <div className="fbx-on" ref={bar} />
    </div>
  );
}
