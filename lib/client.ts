import type { AgentEvent, AgentRequest, AgentResult, Doc, ChumRequest, ChumResult, CoachRequest, CoachResult, MarkRequest, MarkResult, TeachRequest, TeachResult } from "./types";
import { MAX_DOC_CHARS } from "./types";

export const localToday = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
};

export const duration = (m: number) => {
  const h = Math.floor(m / 60);
  const r = m % 60;
  return [h && `${h} hr`, (r || !h) && `${r} min`].filter(Boolean).join(" ");
};

async function call<T>(url: string, req: unknown, onStep: (text: string) => void, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
    signal,
  });
  if (!res.ok || !res.body) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? "Couldn't reach the AI. Check your connection and try again.");
  }
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    buffer += value ?? "";
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (!line) continue;
      const e: AgentEvent = JSON.parse(line);
      if (e.type === "step") onStep(e.text);
      else if (e.type === "result") return e.result as T;
      else throw new Error(e.message);
    }
    if (done) throw new Error("The connection dropped before the AI finished. Try again.");
  }
}

export const callAgent = (req: AgentRequest, onStep: (text: string) => void, signal?: AbortSignal) =>
  call<AgentResult>("/api/agent", req, onStep, signal);
export const callTeacher = (req: TeachRequest, onStep: (text: string) => void, signal?: AbortSignal) =>
  call<TeachResult>("/api/teach", req, onStep, signal);
export const callCoach = (req: CoachRequest, onStep: (text: string) => void, signal?: AbortSignal) =>
  call<CoachResult>("/api/coach", req, onStep, signal);
export const callChum = (req: ChumRequest, onStep: (text: string) => void, signal?: AbortSignal) =>
  call<ChumResult>("/api/chum", req, onStep, signal);
export const callMarker = (req: MarkRequest, onStep: (text: string) => void, signal?: AbortSignal) =>
  call<MarkResult>("/api/mark", req, onStep, signal);

const PHOTO_SIDE = 1500;
/** Makes a photo of a notebook page small enough to send, and drops its hidden data, like where it was taken. */
export async function readPhoto(file: File): Promise<string> {
  const image = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => {
    throw new Error("Couldn't open that photo. Try a JPG or PNG.");
  });
  const scale = Math.min(1, PHOTO_SIDE / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return canvas.toDataURL("image/jpeg", 0.8);
}

export function guessKind(name: string): Doc["kind"] {
  if (/syllab|curricul|outline/i.test(name)) return "syllabus";
  if (/note|chapter|lecture|unit|slides|book/i.test(name)) return "notes";
  return "paper";
}

/** Files are turned into text in the browser. The original file is never uploaded. */
export async function readFile(file: File): Promise<Doc> {
  if (file.size > 25_000_000) throw new Error(`${file.name} is over 25 MB. Try a smaller file.`);
  let text: string;
  if (/\.pdf$/i.test(file.name)) {
    try {
      const { extractText, getDocumentProxy } = await import("unpdf");
      const pdf = await getDocumentProxy(new Uint8Array(await file.arrayBuffer()));
      text = (await extractText(pdf, { mergePages: false })).text.join("\n\n");
    } catch {
      throw new Error(`Couldn't open ${file.name}. It may be damaged or password-protected.`);
    }
  } else if (/\.(txt|md)$/i.test(file.name)) {
    text = await file.text();
  } else {
    throw new Error(`${file.name} isn't supported. Use a PDF, TXT or MD file.`);
  }
  text = text.replace(/\u0000/g, "").trim();
  if (text.length < 40)
    throw new Error(`${file.name} has no readable text. It's probably a scan, so paste the questions instead.`);
  return { id: crypto.randomUUID(), name: file.name.slice(0, 200), kind: guessKind(file.name), text: text.slice(0, MAX_DOC_CHARS) };
}

export const niceDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
