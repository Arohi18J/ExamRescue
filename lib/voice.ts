import type { Lang } from "./course/parse";
import times from "./course/voice.json";

/** The recorded lessons. at holds the start and length of every step, in seconds. */
export type Voice = { src: string; at: [number, number][] };
const base = "voice/";
const known = times as unknown as Record<string, { at: [number, number][] }>;

/** One short piece of a recording. */
export type Clip = { src: string; at: [number, number] };
const cheer = (i: number, lang: Lang): Clip | null => {
  const id = lang === "en" ? "replies" : `replies-${lang}`;
  return known[id]?.at[i] ? { src: `${base}${id}.mp3`, at: known[id].at[i] } : null;
};

export const chapterVoice = (id: string): Voice | null => (known[id] ? { src: `${base}${id}.mp3`, at: known[id].at } : null);
/** The teacher's short replies to an answer. The first three are for right answers. */
export const reaction = (right: boolean, lang: Lang) => cheer(right ? Math.floor(Math.random() * 3) : 3 + Math.floor(Math.random() * 2), lang);
/** What she says when a lesson is over. */
export const ENDING = {
  text: {
    en: "That is the full lesson. Well done! Now see what to learn by heart, and then try four questions.",
    hi: "पाठ पूरा हुआ। शाबाश! अब याद रखने वाली बातें देखो, और फिर चार प्रश्न हल करो।",
    mr: "पाठ पूर्ण झाला. शाब्बास! आता लक्षात ठेवायच्या गोष्टी बघा, आणि मग चार प्रश्न सोडवा.",
  },
  /** Shown, not spoken, after a short lesson. */
  short: {
    en: "That’s the idea. Now it should feel easier.",
    hi: "बस, यही बात थी। अब यह आसान लगेगा।",
    mr: "झाले, एवढेच होते. आता हे सोपे वाटेल.",
  },
  clip: (lang: Lang) => cheer(5, lang),
};

export type { Lang } from "./course/parse";
export const LANGS: Record<Lang, { name: string; code: string }> = {
  en: { name: "English", code: "en-IN" },
  hi: { name: "हिन्दी", code: "hi-IN" },
  mr: { name: "मराठी", code: "mr-IN" },
};

/** The device's own voice, for lessons the AI writes on the spot. Null when the device has none for this language. */
export function deviceVoice(lang: Lang): SpeechSynthesisVoice | null {
  const all = window.speechSynthesis?.getVoices() ?? [];
  const find = (code: string) => {
    const same = all.filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith(code));
    return same.find((v) => /natural|neural|google|female|heera|veena|neerja|swara|aarohi/i.test(v.name)) ?? same[0];
  };
  // Marathi and Hindi share a script, so a Hindi voice can read Marathi if there is nothing better.
  const order = { en: ["en-in", "en-gb", "en"], hi: ["hi"], mr: ["mr", "hi"] }[lang];
  return order.map(find).find(Boolean) ?? null;
}
