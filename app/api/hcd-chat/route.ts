
type Message = { role: 'user' | 'assistant'; content: string };
const instructions = `Tu es HCD, l'assistant conversationnel d'Horizon Cyber Defense, spÃ©cialisÃ© en cybersÃ©curitÃ© pour les TPE et PME franÃ§aises. RÃ©ponds en franÃ§ais avec un ton clair, professionnel et accessible. Propose des actions concrÃ¨tes et proportionnÃ©es Ã  la taille de l'entreprise, sans prÃ©tendre avoir rÃ©alisÃ© un audit. Priorise les sauvegardes, la MFA, la sensibilisation, les mises Ã  jour, les accÃ¨s et la rÃ©ponse aux incidents. Ne demande jamais de mots de passe, clÃ©s ou donnÃ©es confidentielles. Si la question concerne une urgence cyber, recommande d'isoler les Ã©quipements concernÃ©s et de contacter un professionnel. N'invente ni tarifs, ni certifications, ni prestations contractuelles de HCD. Reste concis, 100 Ã  180 mots maximum, adaptÃ© Ã  la lecture vocale.`;

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const ownOrigin = new URL(request.url).origin;
  if (origin && origin !== ownOrigin) return Response.json({error:'Origine non autorisÃ©e.'},{status:403});
  const key = process.env.OPENAI_API_KEY;
  if (!key) return Response.json({error:'ClÃ© OPENAI_API_KEY non configurÃ©e.'},{status:503});
  let payload: unknown;
  try { payload = await request.json(); } catch { return Response.json({error:'JSON invalide.'},{status:400}); }
  if (!payload || typeof payload !== 'object') return Response.json({error:'RequÃªte invalide.'},{status:400});
  const body = payload as {message?: unknown;history?: unknown};
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > 600) return Response.json({error:'Question requise, maximum 600 caractÃ¨res.'},{status:400});
  const history: Message[] = Array.isArray(body.history) ? body.history.slice(-10).filter((m: unknown): m is Message => {
    if (!m || typeof m !== 'object') return false;
    const x = m as Record<string, unknown>;
    return (x.role === 'user' || x.role === 'assistant') && typeof x.content === 'string' && x.content.length <= 1200;
  }) : [];
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {'Authorization': `Bearer ${key}`, 'Content-Type':'application/json'},
      body: JSON.stringify({model:process.env.OPENAI_MODEL || 'gpt-4o-mini', temperature:0.4, max_tokens:450,
        messages:[{role:'system',content:instructions}, ...history, {role:'user',content:message}]}),
      signal:controller.signal,
      cache:'no-store'
    });
    if (!upstream.ok) return Response.json({error:'Le fournisseur IA ne rÃ©pond pas. VÃ©rifiez la clÃ©, le modÃ¨le et le crÃ©dit API.'},{status:502});
    const result = await upstream.json();
    const answer = result?.choices?.[0]?.message?.content;
    if (typeof answer !== 'string' || !answer.trim()) return Response.json({error:'RÃ©ponse IA vide.'},{status:502});
    return Response.json({answer:answer.trim()}, {headers:{'Cache-Control':'no-store'}});
  } catch {
    return Response.json({error:'Service IA temporairement indisponible.'},{status:503});
  } finally { clearTimeout(timeout); }
}
