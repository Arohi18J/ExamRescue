import type { Settings, Topic } from "../types";
import maths from "./maths";
import physChem from "./sciencePhysChem";
import bio from "./scienceBio";
import { lessons as english } from "./english";
import { lessons as hindi } from "./hindi";
import { lessons as marathi } from "./marathi";
import { parseChapters, type Board, type Chapter } from "./parse";

export type { Board, Chapter, Lang, Step } from "./parse";
export { caption, place } from "./parse";
export { forBoard, parseMath, plain, type Node } from "./notation";

export type Course = {
  id: string;
  board: Board;
  name: string;
  about: string;
  /** Marks in the written paper. */
  total: number;
  /** Published date of the 2027 paper. */
  examDate: string;
  colour: string;
  /** Set for English, Hindi and Marathi: which of the board's papers this follows. These teach the skill behind each part, not the lessons of the textbook. */
  language?: string;
};

export const BOARDS: Record<Board, { name: string; full: string }> = {
  cbse: { name: "CBSE", full: "CBSE Class 10" },
  ssc: { name: "Maharashtra SSC", full: "Maharashtra State Board, Class 10" },
};

export const COURSES: Course[] = [
  { id: "cbse-maths", board: "cbse", name: "Maths", about: "Standard and Basic", total: 80, examDate: "2027-02-17", colour: "sun" },
  { id: "cbse-science", board: "cbse", name: "Science", about: "Physics, Chemistry, Biology", total: 80, examDate: "2027-02-22", colour: "buoy" },
  { id: "ssc-algebra", board: "ssc", name: "Maths 1", about: "Algebra", total: 40, examDate: "2027-03-02", colour: "sun" },
  { id: "ssc-geometry", board: "ssc", name: "Maths 2", about: "Geometry", total: 40, examDate: "2027-03-04", colour: "pink" },
  { id: "ssc-science1", board: "ssc", name: "Science 1", about: "Physics and Chemistry", total: 40, examDate: "2027-03-08", colour: "buoy" },
  { id: "ssc-science2", board: "ssc", name: "Science 2", about: "Biology and environment", total: 40, examDate: "2027-03-11", colour: "leaf" },
  { id: "ssc-english", board: "ssc", name: "English", about: "First language", total: 80, examDate: "2027-02-22", colour: "buoy",
    language: "This follows the paper for English as a first language. If English is your third language, your paper is set differently, but the same skills help." },
  { id: "ssc-hindi", board: "ssc", name: "Hindi", about: "हिंदी, second or third language", total: 80, examDate: "2027-02-24", colour: "sun",
    language: "This follows the paper for Hindi as a second or third language (Lokbharati)." },
  { id: "ssc-marathi", board: "ssc", name: "Marathi", about: "मराठी, first language", total: 80, examDate: "2027-02-15", colour: "pink",
    language: "This follows the paper for Marathi as a first language. If Marathi is your second or third language, your paper is set differently, but the same skills help." },
];

/** The share of the marks a student needs to pass, in percent. */
export const PASS_LINE: Record<Board, number> = { cbse: 33, ssc: 35 };

export const CHAPTERS: Chapter[] = [maths, physChem, bio, english, hindi, marathi].flatMap(parseChapters);
export const chapter = (id: string) => CHAPTERS.find((c) => c.id === id);
export const course = (id: string | undefined) => COURSES.find((c) => c.id === id);
/** The page with every must-know line. A language has rules, not formulas. */
export const sheetName = (c: Course) => (c.language ? "Rule sheet" : "Formula sheet");
export const courseTitle = (c: Course) => `${BOARDS[c.board].name} ${c.name}`;

/** The chapters of a course as topics the planner can work with. */
export const courseTopics = (courseId: string): Topic[] =>
  CHAPTERS.filter((c) => c.marks[courseId]).map((c) => ({
    id: c.id, name: c.name, marks: c.marks[courseId], minutes: c.minutes,
    evidence: [], mastery: null, priority: "normal", extraMinutes: 0, done: false,
  }));

const CHECKS = 6;
/** One question from each of the chapters worth most. */
export const courseCheck = (courseId: string) =>
  courseTopics(courseId)
    .sort((a, b) => b.marks - a.marks)
    .slice(0, CHECKS)
    .map((t) => chapter(t.id)!.quiz[0]);

export const chapterQuiz = (id: string) => chapter(id)!.quiz.slice(1);
export const extraTopics = (id: string, board: Board) =>
  chapter(id)!.more.filter((m) => !m.board || m.board === board).map((m) => m.text);

export const courseSettings = (c: Course, finishBy: string, hoursPerDay: number, percent: number): Settings => ({
  subject: courseTitle(c), examDate: finishBy, hoursPerDay, totalMarks: c.total, target: Math.ceil((c.total * percent) / 100),
});
