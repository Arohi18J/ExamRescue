import { z } from "zod";
import type { Step } from "./course/parse";

export const MAX_DOCS = 12;
export const MAX_DOC_CHARS = 60_000;
export const MAX_TOTAL_CHARS = 200_000;

const id = z.string().min(1).max(80);

export const docSchema = z.object({
  id,
  name: z.string().min(1).max(200),
  kind: z.enum(["paper", "syllabus", "notes"]),
  text: z.string().max(MAX_DOC_CHARS),
});

export const evidenceSchema = z.object({
  docId: id,
  quote: z.string().max(600),
  marks: z.number().min(0).max(200),
});

export const topicSchema = z.object({
  id,
  name: z.string().min(1).max(120),
  /** Average marks this topic carried per past paper. */
  marks: z.number().min(0).max(200),
  /** Minutes to learn it from zero. */
  minutes: z.number().min(5).max(600),
  evidence: z.array(evidenceSchema).max(40),
  /** 0 to 1, or null when never tested. */
  mastery: z.number().min(0).max(1).nullable(),
  /** The agent can raise priority, add time or drop a topic. */
  priority: z.enum(["normal", "boost", "drop"]),
  extraMinutes: z.number().min(0).max(120),
  done: z.boolean(),
});

export const settingsSchema = z.object({
  subject: z.string().min(1).max(120),
  examDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  hoursPerDay: z.number().min(0.5).max(16),
  totalMarks: z.number().min(10).max(500),
  target: z.number().min(1).max(500),
});

export const questionSchema = z.object({
  topicId: id,
  prompt: z.string().min(5).max(800),
  options: z.array(z.string().min(1).max(300)).length(4),
  answer: z.number().int().min(0).max(3),
  why: z.string().min(3).max(700),
});

/** What the agent writes. Code builds and shuffles the options, so the answer can't be mislabelled by position. */
export const draftSchema = z.object({
  topicId: id,
  prompt: z.string().min(5).max(800),
  why: z.string().min(3).max(700).describe("Work out the answer here, before choosing it"),
  correct: z.string().min(1).max(300).describe("The one correct option"),
  wrong: z.array(z.string().min(1).max(300)).length(3).describe("Three plausible options that are clearly wrong"),
});

export const lessonSchema = z.object({
  topicId: id,
  idea: z.string().min(10).max(700),
  points: z.array(z.string().max(400)).min(2).max(6),
  example: z.string().max(1200),
  trap: z.string().max(400),
  source: z.object({ docId: id, quote: z.string().max(600) }).nullable(),
});

export const triggerSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("quiz"),
    topicId: id,
    score: z.number().min(0).max(50),
    total: z.number().min(1).max(50),
    missed: z.array(z.string().max(800)).max(20),
  }),
  z.object({ kind: z.literal("missed"), topicId: id, minutes: z.number().min(0).max(600) }),
  z.object({ kind: z.literal("check") }),
  z.object({ kind: z.literal("time") }),
  z.object({
    kind: z.literal("mock"),
    score: z.number().min(0).max(500),
    total: z.number().min(1).max(500),
    /** Chapters where less than half of the marks were scored, weakest first. */
    weak: z.array(id).max(30),
  }),
]);

export const requestSchema = z.object({
  task: z.enum(["analyze", "lesson", "replan"]),
  today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  settings: settingsSchema,
  docs: z.array(docSchema).max(MAX_DOCS),
  topics: z.array(topicSchema).max(30),
  /** Minutes already spent or lost, by local date. */
  used: z.record(z.string(), z.number().min(0).max(2000)),
  topicId: id.optional(),
  trigger: triggerSchema.optional(),
  /** The plan before the trigger, so the agent can explain what changed. */
  before: z
    .object({
      reach: z.number(),
      topics: z
        .array(z.object({ id, tier: z.enum(["study", "revise", "skip", "done"]), minutes: z.number() }))
        .max(30),
    })
    .optional(),
});

/** What the student asks the teacher for: this step again, their own question, a new topic, or the chapter once more after a weak quiz. */
export const teachSchema = z.object({
  kind: z.enum(["step", "ask", "topic", "again"]),
  subject: z.string().min(1).max(160),
  chapter: z.string().min(1).max(120),
  about: z.string().min(1).max(800),
  key: z.array(z.string().max(500)).max(10),
  missed: z.array(z.string().max(800)).max(8),
  lang: z.enum(["en", "hi", "mr"]),
});
export type TeachRequest = z.infer<typeof teachSchema>;

/** How many small questions the coach may ask before it has to decide. */
export const MAX_PROBES = 3;
const missSchema = z.object({ question: z.string().min(1).max(800), picked: z.string().max(300), right: z.string().max(300) });
/** Finding out why a student is stuck. history holds the coach's own questions so far. */
export const coachSchema = z.object({
  subject: z.string().min(1).max(160),
  chapter: z.string().min(1).max(120),
  chapterId: id,
  missed: z.array(missSchema).min(1).max(8),
  history: z.array(z.object({ idea: z.string().max(80), prompt: z.string().min(1).max(300), picked: z.string().max(120), right: z.string().max(120) })).max(MAX_PROBES),
});
export type Miss = z.infer<typeof missSchema>;
export type CoachRequest = z.infer<typeof coachSchema>;
export type CoachResult =
  /** idea is what the question tests: the id of a ready lesson, or "other". */
  | { kind: "ask"; question: { idea: string; prompt: string; options: string[]; answer: number; why: string } }
  /** basic is the ready lesson that fits, if there is one. teach says what to explain when there isn't. */
  | { kind: "gap"; basic: string | null; name: string; message: string; teach: string };

/** How many times the student explains before Chintu has to decide. */
export const MAX_EXPLAINS = 4;
/** Explaining an idea to a confused classmate. idea is what he believes and what is true, once the talk has started. */
export const chumSchema = z.object({
  subject: z.string().min(1).max(160),
  chapter: z.string().min(1).max(120),
  lang: z.enum(["en", "hi", "mr"]),
  key: z.array(z.string().max(500)).max(10),
  missed: z.array(z.string().max(800)).max(8),
  /** Ideas from earlier talks, so that a new one is about something else. */
  avoid: z.array(z.string().max(240)).max(8),
  idea: z.object({ belief: z.string().min(1).max(240), truth: z.string().min(1).max(300) }).nullable(),
  talk: z.array(z.object({ chintu: z.string().min(1).max(320), student: z.string().trim().min(1).max(600) })).max(MAX_EXPLAINS),
}).refine((r) => r.idea ? r.talk.length > 0 : r.talk.length === 0);
export type ChumRequest = z.infer<typeof chumSchema>;
export type ChumResult =
  | { kind: "ask"; say: string; idea: { belief: string; truth: string } }
  | { kind: "clear"; say: string; learned: string }
  /** basic is the ready lesson that fits, if there is one. */
  | { kind: "lesson"; basic: string | null; name: string; say: string; teach: string };

/** About 3 MB. The browser makes photos much smaller than this before it sends them. */
export const MAX_PHOTO = 4_000_000;
/** One written answer to be marked against the model answer. It can be typed, a photo, or both. */
export const markSchema = z
  .object({
    subject: z.string().min(1).max(160),
    question: z.string().min(1).max(4000),
    lines: z.array(z.object({ text: z.string().min(1).max(600), marks: z.number().min(0).max(5) })).min(1).max(30),
    /** A task from a language paper, where many answers can be right. */
    language: z.boolean().optional(),
    answer: z.string().max(4000),
    photo: z.string().max(MAX_PHOTO).regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/).optional(),
  })
  .refine((r) => r.answer.trim() || r.photo);
export type MarkRequest = z.infer<typeof markSchema>;
export type MarkResult = {
  /** One for each line of the model answer. */
  lines: { got: boolean; note: string }[];
  good: string;
  fix: string;
  /** One language mistake in the student's own words, and the same words corrected. Only for language papers. */
  slip?: { wrong: string; right: string };
};

export type Doc = z.infer<typeof docSchema>;
export type Topic = z.infer<typeof topicSchema>;
export type Settings = z.infer<typeof settingsSchema>;
export type Question = z.infer<typeof questionSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
export type Trigger = z.infer<typeof triggerSchema>;
export type AgentRequest = z.infer<typeof requestSchema>;

export type AgentResult = {
  topics: Topic[];
  questions: Question[];
  lesson: Lesson | null;
  message: string;
  /** False when the second check of the quiz answers couldn't run. */
  checked: boolean;
};

export type TeachResult = { title: string; steps: Step[]; checked: boolean };

export type AgentEvent =
  | { type: "step"; tool: string; text: string }
  | { type: "result"; result: AgentResult | TeachResult | MarkResult | CoachResult | ChumResult }
  | { type: "error"; message: string };
