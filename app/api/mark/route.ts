import { fail, refuse, streamAgent } from "@/lib/serve";
import { runMarker } from "@/lib/mark";
import { markSchema } from "@/lib/types";

export const maxDuration = 120;

export async function POST(request: Request) {
  const no = refuse(request);
  if (no) return no;
  const parsed = markSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(400, "Type your answer or add a photo first. Photos must be under 3 MB.");
  return streamAgent(90_000, (emit, signal) => runMarker(parsed.data, emit, undefined, signal));
}
