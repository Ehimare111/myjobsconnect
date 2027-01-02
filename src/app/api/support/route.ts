import { streamText } from "ai";
import { SUPPORT_FALLBACKS, SUPPORT_MODEL, supportInstructions } from "@/lib/support";
import { getIndustries } from "@/lib/industries";
import { visitorIp } from "@/lib/host";

export const maxDuration = 30;

const DAILY_LIMIT = 30; // messages per visitor per day
const hits = new Map<string, { day: string; n: number }>();

function overLimit(ip: string) {
  const day = new Date().toISOString().slice(0, 10);
  const h = hits.get(ip);
  if (!h || h.day !== day) {
    if (hits.size > 5000) hits.clear();
    hits.set(ip, { day, n: 1 });
    return false;
  }
  h.n += 1;
  return h.n > DAILY_LIMIT;
}

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const ip = visitorIp(req.headers) || "unknown";
  if (overLimit(ip)) return new Response("You've reached today's limit for the help chat. Please try again tomorrow.", { status: 429 });

  let body: { messages?: unknown };
  try { body = await req.json(); } catch { return new Response("Bad request", { status: 400 }); }
  const raw = Array.isArray(body.messages) ? body.messages : [];
  const messages: Msg[] = raw
    .filter((m): m is Msg => !!m && typeof m === "object" && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 800) }));
  if (!messages.length || messages[messages.length - 1].role !== "user") return new Response("Bad request", { status: 400 });

  try {
    const result = streamText({
      model: SUPPORT_MODEL,
      instructions: supportInstructions(await getIndustries()),
      messages,
      maxOutputTokens: 500,
      providerOptions: { gateway: { models: SUPPORT_FALLBACKS } },
    });
    return result.toTextStreamResponse();
  } catch (e) {
    console.error("support chat failed", e);
    return new Response("Sorry, the help chat isn't available right now. Please try again later.", { status: 503 });
  }
}
