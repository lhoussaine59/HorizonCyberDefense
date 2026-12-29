// Etape 3 : l'abonne clique sur son lien. Le serveur verifie la signature puis ouvre la session (cookie).
import { accessToken, cleanEmail, cleanRole, COOKIE, cookieValue, htmlPage, revoked, same, validEmail } from "../../../_lib/members";

export async function GET(req: Request) {
  const u = new URL(req.url);
  const email = cleanEmail(u.searchParams.get("e"));
  const exp = Number(u.searchParams.get("x"));
  const token = u.searchParams.get("t") || "";
  const role = cleanRole(u.searchParams.get("r"));
  const now = Math.floor(Date.now() / 1000);

  let ok = false;
  try {
    ok = validEmail(email) && Number.isFinite(exp) && exp > now && !revoked(email) && same(accessToken(email, exp, role), token);
  } catch {
    ok = false;
  }
  if (!ok) {
    return htmlPage("Lien invalide ou expiré", `<p>Ce lien n'est plus valable. Refaites une demande d'accès depuis la page Échanger.</p><a class="b" href="/echanger">Retour</a>`, 400);
  }

  const goParam = u.searchParams.get("go");
  const go = goParam === "echanger" ? "/echanger" : goParam === "assistance" ? "/assistance" : "/academy/membres";
  const maxAge = Math.min(exp - now, 400 * 86400);
  return new Response(null, {
    status: 302,
    headers: {
      Location: go,
      "Set-Cookie": `${COOKIE}=${cookieValue(email, exp, role)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`,
      "Cache-Control": "no-store",
    },
  });
}
