// Les questions ne sortent du serveur que pour un membre connecte.
import { memberFromRequest } from "../../../_lib/members";
import { quizData } from "../../../_lib/quizData";

export async function GET(req: Request) {
  if (!memberFromRequest(req)) {
    return Response.json({ error: "members_only" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  const u = new URL(req.url);
  const cat = u.searchParams.get("cat") || "";
  const level = u.searchParams.get("level") || "";
  if (!Object.prototype.hasOwnProperty.call(quizData, cat)) return Response.json({ error: "invalid" }, { status: 400 });
  const byLevel = quizData[cat as keyof typeof quizData];
  if (level !== "intermediaire" && level !== "difficile") return Response.json({ error: "invalid" }, { status: 400 });
  return Response.json({ questions: byLevel[level] }, { headers: { "Cache-Control": "no-store" } });
}
