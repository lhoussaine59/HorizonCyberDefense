import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Horizon Cyber Defense",
    short_name: "HCD",
    description: "Cybers\u00e9curit\u00e9, Cloud & Data : protection, conseil et formation.",
    lang: "fr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#050b1c",
    theme_color: "#050b1c",
    icons: [
      { src: "/pwa/icon-192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/pwa/icon-512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/pwa/icon-maskable", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Demander un diagnostic", url: "/#contact" },
      { name: "Quiz", url: "/academy" },
    ],
  };
}
