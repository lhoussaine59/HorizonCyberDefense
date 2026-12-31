import { clientIp, limited } from "../../_lib/members";

type Message = { role: 'user' | 'assistant'; content: string };
const instructions = `Tu es HCD, l'assistant conversationnel d'Horizon Cyber Defense, spécialisé en cybersécurité pour les TPE et PME françaises. Réponds en français avec un ton clair, professionnel et accessible. Propose des actions concrètes et proportionnées à la taille de l'entreprise, sans prétendre avoir réalisé un audit. Priorise les sauvegardes, la MFA, la sensibilisation, les mises à jour, les accès et la réponse aux incidents. Ne demande jamais de mots de passe, clés ou données confidentielles. Si la question concerne une urgence cyber, recommande d'isoler les équipements concernés et de contacter un professionnel. N'invente ni tarifs, ni certifications, ni prestations contractuelles de HCD. Reste concis, 100 à 180 mots maximum, adapté à la lecture vocale.`;

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const ownOrigin = new URL(request.url).origin;
  if (origin && origin !== ownOrigin) return Response.json({error:'Origine non autorisée.'},{status:403});
  const mistralKey = process.env.MISTRAL_API_KEY;
  const key = mistralKey || process.env.OPENAI_API_KEY;
  const apiUrl = mistralKey ? 'https://api.mistral.ai/v1/chat/completions' : 'https://api.openai.com/v1/chat/completions';
  const model = mistralKey ? (process.env.MISTRAL_MODEL || 'mistral-small-latest') : (process.env.OPENAI_MODEL || 'gpt-4o-mini');
  if (!key) return Response.json({error:'Cle IA non configuree (MISTRAL_API_KEY).'},{status:503});
  // Limite par visiteur : protège votre crédit OpenAI (la bulle est presente sur toutes les pages).
  if (limited('hcdchat:' + clientIp(request), 8, 10 * 60 * 1000) || limited('hcdday:' + clientIp(request), 30, 24 * 60 * 60 * 1000) || limited('hcdall', 300, 24 * 60 * 60 * 1000)) return Response.json({error:'rate_limited'},{status:429});
  let payload: unknown;
  try { payload = await request.json(); } catch { return Response.json({error:'JSON invalide.'},{status:400}); }
  if (!payload || typeof payload !== 'object') return Response.json({error:'Requête invalide.'},{status:400});
  const body = payload as {message?: unknown;history?: unknown;lang?: unknown};
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > 600) return Response.json({error:'Question requise, maximum 600 caractères.'},{status:400});
  const history: Message[] = Array.isArray(body.history) ? body.history.slice(-6).filter((m: unknown): m is Message => {
    if (!m || typeof m !== 'object') return false;
    const x = m as Record<string, unknown>;
    return (x.role === 'user' || x.role === 'assistant') && typeof x.content === 'string' && x.content.length <= 1200;
  }) : [];
  const system = body.lang === 'EN' ? instructions + ' Answer in English.' : instructions;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const upstream = await fetch(apiUrl, {
      method: 'POST',
      headers: {'Authorization': `Bearer ${key}`, 'Content-Type':'application/json'},
      body: JSON.stringify({model:model, temperature:0.4, max_tokens:350,
        messages:[{role:'system',content:system}, ...history, {role:'user',content:message}]}),
      signal:controller.signal,
      cache:'no-store'
    });
    if (!upstream.ok) return Response.json({error:'Le fournisseur IA ne répond pas. Vérifiez la clé, le modèle et le crédit API.'},{status:502});
    const result = await upstream.json();
    const answer = result?.choices?.[0]?.message?.content;
    if (typeof answer !== 'string' || !answer.trim()) return Response.json({error:'Réponse IA vide.'},{status:502});
    return Response.json({answer:answer.trim()}, {headers:{'Cache-Control':'no-store'}});
  } catch {
    return Response.json({error:'Service IA temporairement indisponible.'},{status:503});
  } finally { clearTimeout(timeout); }
}
