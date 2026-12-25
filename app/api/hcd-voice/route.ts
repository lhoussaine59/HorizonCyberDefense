// Voix de l'assistant HCD (ElevenLabs). La cle reste cote serveur.
// Variables a definir dans .env.local et dans Vercel :
//   ELEVENLABS_API_KEY   = votre cle ElevenLabs
//   ELEVENLABS_VOICE_ID  = identifiant de la voix (ex. Guillaume)
//   ELEVENLABS_MODEL     = (facultatif) eleven_multilingual_v2 par defaut, eleven_flash_v2_5 pour economiser
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 12) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(req: Request) {
  const key = process.env.ELEVENLABS_API_KEY;
  const voice = process.env.ELEVENLABS_VOICE_ID;
  if (!key || !voice) {
    return Response.json({ error: "voice_not_configured" }, { status: 503 });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "inconnu";
  if (limited(ip)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  let text = "";
  try {
    const body = (await req.json()) as { text?: unknown };
    text = String(body.text ?? "").trim().slice(0, 700);
  } catch {
    /* corps invalide */
  }
  if (!text) {
    return Response.json({ error: "empty" }, { status: 400 });
  }

  const r = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_64`,
    {
      method: "POST",
      headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
      body: JSON.stringify({
        text,
        model_id: process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2",
        voice_settings: { stability: 0.5, similarity_boost: 0.75 },
      }),
    },
  );

  if (!r.ok || !r.body) {
    return Response.json({ error: "tts_failed", status: r.status }, { status: 502 });
  }
  return new Response(r.body, {
    headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" },
  });
}
