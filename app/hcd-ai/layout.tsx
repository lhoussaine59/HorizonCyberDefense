import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "HCD AI, l'assistant IA | Horizon Cyber Defense",
  description: "Rencontrez HCD AI, l'assistant IA d'Horizon Cyber Defense : posez vos questions de cybersécurité, Cloud et Data.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
