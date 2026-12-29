// Les questions ne sortent du serveur que pour un membre connecte.
// L'ordre des reponses est melange a chaque fois : la bonne reponse change de lettre.
import { randomInt } from "node:crypto";
import { isActive } from "../../../_lib/db";
import { memberInfoFromRequest } from "../../../_lib/members";
import { quizData, type Question } from "../../../_lib/quizData";

function shuffled(q: Question): Question {
  const order = q.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
}

export async function GET(req: Request) {
  const m = memberInfoFromRequest(req);
  if (!m || !(await isActive(m.role, m.email))) {
    return Response.json({ error: "members_only" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  const u = new URL(req.url);
  const cat = u.searchParams.get("cat") || "";
  const level = u.searchParams.get("level") || "";
  if (!Object.prototype.hasOwnProperty.call(quizData, cat)) return Response.json({ error: "invalid" }, { status: 400 });
  const byLevel = quizData[cat as keyof typeof quizData];
  if (level !== "intermediaire" && level !== "difficile") return Response.json({ error: "invalid" }, { status: 400 });
  return Response.json({ questions: byLevel[level].map(shuffled) }, { headers: { "Cache-Control": "no-store" } });
}
