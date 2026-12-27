import type { Answer } from "./answers";
import type { Course } from "./index";

/** How to write each type of answer, in the easiest words that still say it exactly. */
export type HowTo = { id: string; name: string; steps: string[]; /** What the teacher says about it. */ say: string };

export const HOW: HowTo[] = [
  { id: "mcq", name: "Choose the right answer", steps: ["Read all four options first.", "Cross out the two that can’t be right.", "Write the letter and the answer, like (b) 12."],
    say: "Don't choose the first one that looks right. Read all four, cross out the wrong ones, and then decide. If you don't know, still write one. There is no minus marking." },
  { id: "ar", name: "Assertion and reason", steps: ["Cover the reason. Is the assertion true?", "Now read only the reason. Is it true?", "If both are true, put the word “because” between them. Does it make sense?"],
    say: "Don't read both sentences together. Check the first one alone, then the second one alone. Only when both are true, join them with because, and see if it explains." },
  { id: "one", name: "One-mark answers", steps: ["Write one word, one number or one line.", "Add the unit if it is a number.", "Move on. One mark is worth about two minutes."],
    say: "One mark means one line. Write exactly what is asked, and go to the next question. Don't write a story here." },
  { id: "short", name: "Short answers in words", steps: ["Count the marks. 3 marks means 3 points.", "Write each point on a new line.", "Underline the main word of each point."],
    say: "The marks tell you how much to write. For three marks, write three points, each on a new line. Underline the main word, so that the examiner can see it at once." },
  { id: "sum", name: "Sums", steps: ["Write what is given and what you have to find.", "Write the formula, then put the numbers in it.", "One step on each line. Box the answer, with its unit."],
    say: "You get marks for every step, not only for the answer. So write the given things, the formula, and then the numbers. Even if the last line is wrong, you keep the marks for the steps." },
  { id: "prove", name: "Prove or show that", steps: ["Write Given, To prove, and draw the figure if there is one.", "Start from one side, or from what is given.", "Write the reason in brackets after each step. End with “Hence proved”."],
    say: "In a proof, the reason is as important as the step. After each line, write why it is true. And never start with the thing that you have to prove." },
  { id: "reason", name: "Give reasons", steps: ["First write the fact or rule behind it.", "Then say what happens because of it.", "End with “So…” and the words of the question."],
    say: "Think of it as a chain. This is the rule, so this happens, and so the sentence in the question is true. Two marks need two links of the chain." },
  { id: "differ", name: "Write the differences", steps: ["Draw a line down the middle and write the two names on top.", "Each row compares the same thing on both sides.", "2 marks need 2 rows. 3 marks need 3."],
    say: "Always make a table. The left side and the right side of a row must be about the same thing. If you write colour on one side, write colour on the other side too." },
  { id: "draw", name: "Draw and label", steps: ["Use a pencil, and make it at least as big as your palm.", "Draw label lines with a ruler. They must not cross.", "Write all labels on one side, and the name of the diagram below."],
    say: "You don't need to be an artist. A big, clean drawing with the correct labels gets the marks. Half of the marks are often for the labels." },
  { id: "long", name: "Long answers", steps: ["Break the question into its parts. Answer each part under its own small heading.", "Use points, an equation or a small diagram.", "Check that the points match the marks. 5 marks, 5 points."],
    say: "A long answer is only a few short answers, one after the other. Read the question again, count its parts, and give each part its own heading. Then nothing is left out." },
  { id: "case", name: "Case study", steps: ["Read the questions first, then the story.", "Underline the numbers and names in the story.", "Answer each part separately, with its number."],
    say: "Don't be afraid of the long story. Read the questions first. Then you know what to look for. Most answers need only one small idea from the chapter." },
  { id: "activity", name: "Complete the activity", steps: ["Read the whole activity once, up to the last line.", "Copy it, and fill in the boxes one after the other.", "Each box follows from the line above it."],
    say: "These are the easiest marks in the paper, because half of the work is already printed. Read up to the end first. The next line often tells you what goes in the box." },
  { id: "construct", name: "Constructions", steps: ["Draw a small rough figure first, with all the lengths.", "Use a sharp pencil, a ruler and a compass.", "Don’t rub out the arcs. Name the points."],
    say: "Here your drawing is the answer. Draw a rough figure first, then the real one. Keep all the arcs of the compass, because the examiner looks for them." },
  { id: "read", name: "Read and answer", steps: ["Read the activities first, then the passage or poem.", "Copy the answer from the text. Write only what is asked.", "For your own opinion: opinion, because, one example."],
    say: "Most answers are already printed in front of you. Read the activities first, so you know what to look for. And for your own opinion, always give a reason and one example." },
  { id: "write", name: "Letters, essays and stories", steps: ["Write the format first: date, subject, title, or the frame.", "Think of three points in the corner of the page. Give each one its own paragraph.", "Read it once more. Check spelling and full stops."],
    say: "Half of the marks are for the format and the order, and you can learn those by heart. So first write the format, then three points, each in its own paragraph. Short, correct sentences are better than long ones." },
  { id: "grammar", name: "Grammar", steps: ["Read the instruction twice. Do only what it says.", "Write the full sentence or word again, not only the change.", "Never leave it empty. A rule gives you the answer."],
    say: "Grammar gives the safest marks in a language paper, because there is only one right answer, and it follows a rule. Read the instruction twice, and do only what it asks." },
];

/** Which advice fits a question. */
export function howTo(a: Answer): HowTo {
  const lines = a.parts.flatMap((p) => p.lines);
  const id =
    a.kind !== "short" && a.kind !== "long" ? a.kind
    : a.chapter === "constructions" && a.marks > 1 ? "construct"
    : /\b(prove|show) that\b|^prove|and prove/i.test(a.question) ? "prove"
    : a.marks === 1 ? "one"
    : !/^(State|On what|What is (critical|escape)|A pure)/.test(a.question) && lines.filter((l) => l.text.includes("=")).length * 2 >= lines.length ? "sum"
    : a.marks >= 4 ? "long" : "short";
  return HOW.find((h) => h.id === id)!;
}

export const HABITS: [string, string][] = [
  ["Start with what you know", "Any order is fine. Finish the easy questions first, but write the correct question number each time."],
  ["Show every step", "Marks are given step by step. A wrong last line doesn’t take away the right ones above it."],
  ["Leave nothing empty", "Write the formula, the first step or one point. An empty space can’t get a mark. There is no minus marking."],
  ["Keep it clean", "Leave one line between answers and start each long answer on a new page. Cross out a mistake with a single line."],
  ["Keep 20 minutes at the end", "Check units, signs, question numbers, and that you didn’t miss a page."],
];
export const STUCK: string[] = [
  "Read the question again, slowly. Underline what is given.",
  "Write the formula or the definition that has the same words in it.",
  "Put in the numbers you know. Often the next step shows itself.",
  "Still stuck after two minutes? Leave space, go on, and come back later.",
];

/** The same two lists for the language papers. */
export const LANGUAGE_HABITS: [string, string][] = [
  ["Start with grammar", "It gives the safest marks and warms you up. Write the correct question number each time."],
  ["Follow the format", "Date, subject, greeting, title. These marks don’t depend on how good your sentences are."],
  ["Leave nothing empty", "Write one point or one sentence. An empty space can’t get a mark. There is no minus marking."],
  ["Write short sentences", "Every short, correct sentence helps you. A long one with three mistakes doesn’t."],
  ["Keep 20 minutes at the end", "Check spellings, full stops and question numbers. This alone can save three or four marks."],
];
export const LANGUAGE_STUCK: string[] = [
  "Read the question again, slowly. Underline what you have to do.",
  "In a passage, look for the same word that is in the question. The answer is close to it.",
  "In writing, ask yourself: who, when, where, why? Four answers are already a paragraph.",
  "Still stuck after two minutes? Leave space, go on, and come back later.",
];

/** Minutes to spend for one mark, with time left at the end to check. */
export const paceOf = (c: Course) => (c.total === 80 ? 2 : 2.5);
