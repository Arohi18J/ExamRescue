import type { Settings, Topic, Trigger } from "./types";

/**
 * All marks and time arithmetic lives here, not in the AI model, so the
 * numbers on screen are always reproducible.
 */

export const PASS = 0.7;
const UNTESTED = 0.3;
/** How well a student should know a topic after a full study session. */
const STUDIED = 0.8;
const SLOT = 5;
const MAX_SESSION = 50;
/** Nobody learns a chapter in five minutes, so a session is never cut into pieces shorter than this. */
const MIN_PIECE = 15;
export const MAX_DAYS = 120;

export type Tier = "study" | "revise" | "skip" | "done";
export const TIER_NAMES: Record<Tier, string> = {
  study: "Study now",
  revise: "Quick revise",
  skip: "Skip for now",
  done: "Done",
};
export type PlanTopic = {
  id: string;
  tier: Tier;
  minutes: number;
  /** This topic's share of the exam, in marks. */
  worth: number;
  now: number;
  reach: number;
};
export type Session = { topicId: string; tier: "study" | "revise"; minutes: number; date: string };
export type Plan = {
  topics: PlanTopic[];
  sessions: Session[];
  minutesLeft: number;
  now: number;
  reach: number;
};

export function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);
}
export function studyDays(today: string, examDate: string) {
  const gap = daysBetween(today, examDate);
  if (gap < 0) return [];
  // Study up to the day before. On exam day itself, whatever is left of today.
  return Array.from({ length: Math.min(Math.max(gap, 1), MAX_DAYS) }, (_, i) => addDays(today, i));
}

const toSlots = (m: number) => Math.max(1, Math.round(m / SLOT));
const round1 = (n: number) => Math.round(n * 10) / 10;

export function buildPlan(
  topics: Topic[],
  settings: Settings,
  used: Record<string, number>,
  today: string,
): Plan {
  const days = studyDays(today, settings.examDate).map((date) => ({
    date,
    slots: Math.max(0, Math.floor((settings.hoursPerDay * 60 - (used[date] ?? 0)) / SLOT)),
  }));
  const budget = days.reduce((s, d) => s + d.slots, 0);
  const sum = topics.reduce((s, t) => s + t.marks, 0) || 1;

  type Option = { tier: "study" | "revise"; slots: number; to: number; value: number };
  const rows = topics.map((t) => {
    const m = t.mastery ?? UNTESTED;
    const worth = (t.marks / sum) * settings.totalMarks;
    const options: Option[] = [];
    if (!t.done && t.priority !== "drop" && worth > 0) {
      const add = (tier: Option["tier"], minutes: number, to: number) => {
        const slots = toSlots(minutes);
        const value = (to - m) * worth * (t.priority === "boost" ? 1.6 : 1) - slots * 0.001;
        if (value > 0) options.push({ tier, slots, to, value });
      };
      if (m < 0.65) add("study", Math.max(20, t.minutes * (1 - m * 0.7)) + t.extraMinutes, STUDIED);
      add("revise", 15, m < 0.65 ? m + 0.2 : Math.min(0.95, m + 0.1));
    }
    return { t, m, worth, options };
  });

  // Best use of the time left: choose study, revise or skip per topic.
  let best = new Float64Array(budget + 1);
  const picks: Int8Array[] = [];
  for (const { options } of rows) {
    const next = Float64Array.from(best);
    const pick = new Int8Array(budget + 1).fill(-1);
    options.forEach((o, i) => {
      for (let b = o.slots; b <= budget; b++) {
        const v = best[b - o.slots] + o.value;
        if (v > next[b]) {
          next[b] = v;
          pick[b] = i;
        }
      }
    });
    picks.push(pick);
    best = next;
  }
  const chosen: (Option | null)[] = new Array(rows.length).fill(null);
  for (let i = rows.length - 1, b = budget; i >= 0; i--) {
    const p = picks[i][b];
    if (p >= 0) {
      chosen[i] = rows[i].options[p];
      b -= chosen[i]!.slots;
    }
  }

  const queue = rows
    .map((r, i) => ({ id: r.t.id, o: chosen[i] }))
    .filter((q): q is { id: string; o: Option } => q.o !== null)
    .sort((a, b) => b.o.value / b.o.slots - a.o.value / a.o.slots);

  // Deeper study first, quick revision nearest the exam.
  queue.sort((a, b) => Number(a.o.tier === "revise") - Number(b.o.tier === "revise"));

  const sessions: Session[] = [];
  const piece = MIN_PIECE / SLOT;
  let d = 0;
  let room = days[0]?.slots ?? 0;
  for (const { id, o } of queue) {
    let need = o.slots;
    while (need > 0 && d < days.length) {
      // A few minutes over or left over move to the next day, so the total never changes.
      if (room <= 0 || (room < Math.min(piece, need) && d < days.length - 1)) {
        room += days[++d]?.slots ?? 0;
        continue;
      }
      const cap = need <= 12 ? need : MAX_SESSION / SLOT;
      let take = Math.min(cap, room);
      if (need - take < piece) take = need;
      sessions.push({ topicId: id, tier: o.tier, minutes: take * SLOT, date: days[d].date });
      room -= take;
      need -= take;
    }
  }

  const planned = rows.map<PlanTopic>(({ t, m, worth }, i) => {
    const o = chosen[i];
    return {
      id: t.id,
      tier: t.done ? "done" : (o?.tier ?? "skip"),
      minutes: o ? o.slots * SLOT : 0,
      worth: round1(worth),
      now: worth * m,
      reach: worth * (o ? o.to : m),
    };
  });
  return {
    topics: planned,
    sessions,
    minutesLeft: budget * SLOT,
    now: Math.round(planned.reduce((s, t) => s + t.now, 0)),
    reach: Math.round(planned.reduce((s, t) => s + t.reach, 0)),
  };
}

/** What the agent's adjustments cost, compared with letting the maths decide alone. */
export function adjustmentCost(topics: Topic[], settings: Settings, used: Record<string, number>, today: string) {
  const plain = topics.map((t) => ({ ...t, priority: "normal" as const, extraMinutes: 0 }));
  const best = buildPlan(plain, settings, used, today).reach;
  const cost = best - buildPlan(topics, settings, used, today).reach;
  return { best, cost, tooMuch: cost > Math.max(1, Math.round(settings.totalMarks * 0.04)) };
}

/** Turn a quiz score into mastery. A single question is weak proof, so it never swings the estimate fully. */
export function applyScore(topic: Topic, score: number, total: number): Topic {
  const raw = score / total;
  if (total < 3) return { ...topic, mastery: 0.15 + raw * 0.45 };
  return { ...topic, mastery: Math.min(0.95, Math.max(0.1, raw)), done: raw >= PASS };
}

/** A practice paper has only a few marks from each chapter, so it moves the estimate more when there were more marks to win. */
export function applyMock(topic: Topic, got: number, of: number): Topic {
  if (!of) return topic;
  const weight = Math.min(0.8, of / 8);
  const ratio = got / of;
  const mastery = Math.min(0.95, Math.max(0.1, (topic.mastery ?? UNTESTED) * (1 - weight) + ratio * weight));
  return { ...topic, mastery, done: ratio >= PASS && of >= 4 ? true : ratio < 0.5 && of >= 3 ? false : topic.done };
}

/** People forget, so a second round starts a little below where the first one ended. */
export function secondRound(topics: Topic[]): Topic[] {
  return topics.map((t) => ({ ...t, done: false, priority: "normal", extraMinutes: 0, mastery: Math.max(0.1, (t.mastery ?? UNTESTED) * 0.85) }));
}

/** Used when no AI model is reachable, so the student is never stuck. */
export function ruleReplan(topics: Topic[], trigger: Trigger): Topic[] {
  if (trigger.kind === "mock") {
    const weak = trigger.weak.slice(0, 3);
    return topics.map((t) => (weak.includes(t.id) ? { ...t, priority: "boost", extraMinutes: Math.min(t.extraMinutes + 10, 30) } : t));
  }
  if (trigger.kind !== "quiz") return topics;
  const struggling = trigger.score / trigger.total < 0.5;
  return topics.map((t) => {
    if (t.id !== trigger.topicId) return t;
    if (!struggling) return { ...t, priority: "normal", extraMinutes: 0 };
    return { ...t, priority: "boost", extraMinutes: Math.min(t.extraMinutes + 10, 30) };
  });
}

/** The first chapters in the plan that bring the estimate up to the pass line, and the time they take. Null when the plan doesn't get there. */
export function passPath(plan: Plan, need: number): { chapters: string[]; minutes: number } | null {
  let sum = plan.topics.reduce((s, t) => s + t.now, 0);
  const chapters: string[] = [];
  let minutes = 0;
  if (sum >= need) return { chapters, minutes };
  for (const id of new Set(plan.sessions.map((s) => s.topicId))) {
    const t = plan.topics.find((x) => x.id === id)!;
    chapters.push(id);
    minutes += t.minutes;
    sum += t.reach - t.now;
    if (sum >= need) return { chapters, minutes };
  }
  return null;
}

export type Change = { topicId: string; from: Tier; to: Tier; minutes: number };

export function diffPlans(before: { topics: Pick<PlanTopic, "id" | "tier" | "minutes">[] }, after: Plan): Change[] {
  return after.topics.flatMap((a) => {
    const b = before.topics.find((x) => x.id === a.id);
    if (!b || (b.tier === a.tier && b.minutes === a.minutes)) return [];
    return [{ topicId: a.id, from: b.tier, to: a.tier, minutes: a.minutes - b.minutes }];
  });
}
