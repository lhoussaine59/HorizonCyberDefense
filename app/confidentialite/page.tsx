import { redirect } from "next/navigation";

// Ancienne adresse : renvoie vers la page unique des informations juridiques.
export default function Page() {
  redirect("/informations-juridiques#privacy");
}
