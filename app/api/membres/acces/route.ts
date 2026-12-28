// Etape 3 : l'abonne clique sur son lien. Le serveur verifie la signature puis ouvre la session (cookie).
import { accessToken, cleanEmail, COOKIE, cookieValue, htmlPage, revoked, same, validEmail } from "../../../_lib/members";

export async function GET(req: Request) {
  const u = new URL(req.url);
  const email = cleanEmail(u.searchParams.get("e"));
  const exp = Number(u.searchParams.get("x"));
  const token = u.searchParams.get("t") || "";
  const now = Math.floor(Date.now() / 1000);

  let ok = false;
  try {
    ok = validEmail(email) && Number.isFinite(exp) && exp > now && !revoked(email) && same(accessToken(email, exp), token);
  } catch {
    ok = false;
  }
  if (!ok) {
    return htmlPage("Lien invalide ou expiré", `<p>Ce lien n'est plus valable. Refaites une demande d'accès depuis la page du quiz membres.</p><a class="b" href="/academy/membres">Retour</a>`, 400);
  }

  const go = u.searchParams.get("go") === "echanger" ? "/echanger" : "/academy/membres";
  const maxAge = Math.min(exp - now, 400 * 86400);
  return new Response(null, {
    status: 302,
    headers: {
      Location: go,
      "Set-Cookie": `${COOKIE}=${cookieValue(email, exp)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`,
      "Cache-Control": "no-store",
    },
  });
}
