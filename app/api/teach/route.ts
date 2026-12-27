import { fail, refuse, streamAgent } from "@/lib/serve";
import { runTeacher } from "@/lib/teach";
import { teachSchema } from "@/lib/types";

export const maxDuration = 120;

export async function POST(request: Request) {
  const no = refuse(request);
  if (no) return no;
  const parsed = teachSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(400, "Something in that request wasn't valid.");
  return streamAgent(90_000, (emit, signal) => runTeacher(parsed.data, emit, undefined, signal));
}
