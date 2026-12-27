import { runAgent } from "@/lib/agent";
import { fail, refuse, streamAgent } from "@/lib/serve";
import { MAX_TOTAL_CHARS, requestSchema } from "@/lib/types";

// The longest Vercel's free plan allows. Most runs need far less.
export const maxDuration = 300;
/** Better a clear message than an endless wait. Replanning has built-in rules to fall back on, so it gives up sooner. */
const TIME_LIMIT = { analyze: 240_000, lesson: 150_000, replan: 75_000 };

export async function POST(request: Request) {
  const no = refuse(request);
  if (no) return no;
  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(400, "Something in that request wasn't valid.");
  const req = parsed.data;
  if (req.docs.reduce((s, d) => s + d.text.length, 0) > MAX_TOTAL_CHARS)
    return fail(413, "Those files hold too much text. Remove one and try again.");
  if (req.task === "lesson" && !req.topics.some((t) => t.id === req.topicId))
    return fail(400, "That topic isn't in your plan.");
  return streamAgent(TIME_LIMIT[req.task], (emit, signal) => runAgent(req, emit, undefined, signal));
}
