import { fail, refuse, streamAgent } from "@/lib/serve";
import { runChum } from "@/lib/chum";
import { chumSchema } from "@/lib/types";

export const maxDuration = 120;

export async function POST(request: Request) {
  const no = refuse(request);
  if (no) return no;
  const parsed = chumSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(400, "Something in that request wasn't valid.");
  return streamAgent(90_000, (emit, signal) => runChum(parsed.data, emit, undefined, signal));
}
