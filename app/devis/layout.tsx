import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Devis et rendez-vous | Horizon Cyber Defense",
  description: "Réservez un échange de 30 minutes ou demandez un devis en ligne pour vos besoins en cybersécurité, Cloud et Data.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
