"use client";
import { useEffect, useRef, useState } from "react";
import type { Step } from "@/lib/course";
import { plain } from "@/lib/course";
import { yearsAsked, type Answer } from "@/lib/course/answers";
import type { Part } from "@/lib/course/parts";
import type { Board as Exam } from "@/lib/course/parse";
import type { Diagram } from "@/lib/course/diagrams";
import { callTeacher } from "@/lib/client";
import { chapterBasics, type Basic } from "@/lib/course/basics";
import type { Miss, Question, TeachRequest } from "@/lib/types";
import { chapterVoice, LANGS, type Lang, type Voice } from "@/lib/voice";
import { Icon } from "./art";
import Board from "./Board";
import Coach from "./Coach";
import Chum, { Chintu } from "./Chum";
import Contents, { partVoice, partMinutes } from "./Contents";
import Diagrams from "./Diagrams";
import { HandText } from "./MathText";
import Quiz from "./Quiz";
import Steps from "./Steps";
import Write, { type Group } from "./Write";

export type Material = {
  id: string;
  name: string;
  steps: Step[];
  voice: Voice | null;
  /** The language this chapter is taught in. */
  lang: Lang;
  key: string[];
  /** Exam questions to write, from the fewest marks to the most. Empty for a student's own subject. */
  write: Group[];
  /** Whose past papers count. Null for a student's own subject. */
  board: Exam | null;
  /** Short lessons that teach the rest of the chapter, after the main idea. */
  parts: Part[];
  diagrams: Diagram[];
  questions: Question[];
  /** More topics of this chapter that the AI teacher can cover. */
  extra: string[];
  /** Where the content comes from, shown under the notes. */
  note: React.ReactNode;
};
/** "fix" is the short talk that finds out why a student is stuck, and "explain" the talk with Chintu. They aren't tabs. */
type Tab = "learn" | "remember" | "write" | "practise" | "fix" | "explain";
type Side = { ask: Omit<TeachRequest, "subject" | "chapter" | "key">; title: string; steps: Step[] | null; checked: boolean; log: string[]; error: string; /** Where the student was when they asked. */ from: Tab; /** Set for a ready, recorded lesson on a basic idea. */ ready?: Voice | null };

/** Splits a key line into what is asked and what has to be remembered. */
function recall(line: string): [string, string] {
  let depth = 0;
  for (let i = 0; i < line.length; i++) {
    if ("[({".includes(line[i])) depth++;
    else if ("])}".includes(line[i])) depth--;
    const mark = depth === 0 && line.slice(i).match(/^(?:: | = | → )/);
    if (mark && i > 0) return [line.slice(0, i + mark[0].length).trimEnd(), line.slice(i + mark[0].length)];
  }
  const words = line.split(" ");
  const n = Math.min(3, Math.ceil(words.length / 2));
  return [words.slice(0, n).join(" "), words.slice(n).join(" ")];
}

/** The lines to learn by heart. They can be covered, so students test themselves instead of only reading. */
function KeyLines({ lines, lang }: { lines: string[]; lang: Lang }) {
  const [covered, setCovered] = useState<Set<number>>(new Set());
  const testing = covered.size > 0;
  return (
    <section className="sheet">
      <div className="sheet-top">
        <h2>Learn by heart</h2>
        <button className="btn plain" onClick={() => setCovered(testing ? new Set() : new Set(lines.keys()))}>{testing ? "Show all" : "Hide the answers"}</button>
      </div>
      <ul lang={lang}>
        {lines.map((k, i) => {
          const [ask, rest] = recall(k);
          return (
            <li key={k}>
              {covered.has(i) && rest
                ? <><HandText seed={i * 5 + 2}>{ask}</HandText> <button className="cover" onClick={() => setCovered(new Set([...covered].filter((x) => x !== i)))}>Say it, then tap to check</button></>
                : <HandText seed={i * 5 + 2}>{k}</HandText>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const NAMES: Record<Tab, string> = { learn: "Learn", remember: "Remember", write: "Write", practise: "Practise", fix: "", explain: "" };

export default function Chapter({ data, subject, ai, missed, minutes, scores, seen, startAt, onSeen, onBack, onDone, onFresh, onWrote, onGuide }: {
  data: Material;
  subject: string;
  ai: boolean;
  /** Questions the student got wrong last time, with what they picked. */
  missed: Miss[];
  minutes: number;
  /** Marks for the answers they wrote, by question. */
  scores: Record<string, number>;
  /** Lessons of this chapter that were watched to the end. */
  seen: string[];
  startAt: Tab;
  onSeen: (id: string) => void;
  onBack: () => void;
  onDone: (questions: Question[], answers: number[]) => void;
  /** Writes new questions with the AI. */
  onFresh: (() => Promise<Question[]>) | null;
  onWrote: (id: string, marks: number) => void;
  onGuide: () => void;
}) {
  const tabs: Tab[] = ["learn", "remember", ...(data.write.length ? ["write" as const] : []), "practise"];
  const [openQ, setOpen] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>(startAt);
  /** The talk stays in place while its lesson is open, so nothing is asked twice. */
  const [coached, setCoached] = useState(startAt === "fix");
  /** Which lesson is on the board: 0 is the main idea, then the parts. */
  const [part, setPart] = useState(() => { const n = seen.includes(data.id) ? data.parts.findIndex((p) => !seen.includes(p.id)) : -1; return n + 1; });
  const [explaining, setExplaining] = useState(false);
  const [side, setSide] = useState<Side | null>(null);
  const [fresh, setFresh] = useState<Question[] | null>(null);
  const [writing, setWriting] = useState<"" | "busy" | "failed">("");
  const [question, setQuestion] = useState("");
  const [lang, setLang] = useState<Lang>(data.lang);
  const asking = useRef<HTMLDialogElement>(null);
  const abort = useRef<AbortController | null>(null);
  useEffect(() => () => abort.current?.abort(), []);

  const show = (t: Tab) => {
    abort.current?.abort();
    setSide(null);
    if (t === "fix") setCoached(true);
    if (t === "explain") setExplaining(true);
    setTab(t);
    requestAnimationFrame(() => { scrollTo(0, 0); document.getElementById(`panel-${t}`)?.focus({ preventScroll: true }); });
  };
  const teach = async (ask: Side["ask"], title: string) => {
    abort.current?.abort();
    const c = (abort.current = new AbortController());
    setTab("learn");
    setSide({ ask, title, steps: null, checked: true, log: [], error: "", from: tab });
    scrollTo(0, 0);
    try {
      const r = await callTeacher({ ...ask, subject, chapter: data.name, key: data.key }, (t) => {
        if (!c.signal.aborted) setSide((s) => s && { ...s, log: [...s.log, t] });
      }, c.signal);
      if (!c.signal.aborted) setSide((s) => s && { ...s, title: r.title, steps: r.steps, checked: r.checked });
    } catch (e) {
      if (!c.signal.aborted) setSide((s) => s && { ...s, error: (e as Error).message });
    }
  };
  const openPart = (n: number) => { setPart(n); requestAnimationFrame(() => document.getElementById("panel-learn")?.scrollIntoView({ block: "start" })); };
  /** After the last line of a lesson: tick it off, and go to the next one. */
  const lessonDone = () => {
    onSeen(part ? data.parts[part - 1].id : data.id);
    if (part < data.parts.length) openPart(part + 1);
    else show("remember");
  };
  const nextLabel = data.parts[part] ? `Next: ${plain(data.parts[part].name)}` : "What to remember";
  const learnBasic = (b: Basic) => {
    abort.current?.abort();
    setSide({ ask: { kind: "topic", about: b.name, missed: [], lang: b.lang }, title: b.name, steps: b.steps, checked: true, log: [], error: "", from: tab, ready: chapterVoice(`basic-${b.id}`) });
    setTab("learn");
    scrollTo(0, 0);
  };
  const closeSide = () => { const from = side?.from; abort.current?.abort(); setSide(null); if (from && from !== "learn") show(from); };
  const words = (s: Step) => ["prompt" in s ? plain(s.prompt) : "write" in s ? plain(s.write) : `Drawing: ${s.art}`, s.say].join(". ").replace(/[{}]/g, "");
  const again = (l: Lang) => teach({ kind: "topic", about: `The main ideas of ${data.name}`, missed: [], lang: l }, `${data.name}, ${LANGS[l].name}`);
  const more = async () => {
    if (!onFresh) return;
    setWriting("busy");
    try { setFresh(await onFresh()); setWriting(""); } catch { setWriting("failed"); }
  };
  const basics = chapterBasics(data.id);
  /** Where the button under a side lesson leads. After fixing a gap, it is time to try the chapter questions again. */
  const backTo = side?.from === "write" ? "Back to the question" : side?.from === "explain" ? "Back to Chintu" : "Back to the lesson";
  const sideDone = () => (side?.from === "fix" ? show("practise") : closeSide());
  const questions = fresh ?? data.questions;
  /** What to do with the time the plan sets aside for this chapter, besides the lesson and the practice here. */
  const unseen = data.parts.filter((p) => !seen.includes(p.id)).reduce((s, p) => s + partMinutes(p), 0);
  const rest = Math.floor((minutes - 20 - unseen) / 5) * 5;
  const todo: [string, number][] = [
    ["Hide the answers on the yellow card. Say each line, then check.", 5],
    ...(rest >= 5 ? [["Do questions of this chapter from your textbook or an old paper.", rest] as [string, number]] : []),
  ];

  const helped = seen.includes(`${data.id}-explained`);
  const invite = ai && (
    <section className="invite">
      <Chintu happy={helped} size={92} />
      <div><h2>{helped ? "Chintu gets it, thanks to you" : "Can you explain it to Chintu?"}</h2><p>{helped ? "He has more doubts, if you want to try another one." : "Your classmate has mixed something up. If you can explain it, you really know it."}</p></div>
      <button className="btn primary" onClick={() => show("explain")}>{helped ? "Help him again" : "Help Chintu"} <Icon name="arrow" /></button>
    </section>
  );

  return (
    <main className={`chapter ${tab === "learn" ? "at-board" : ""}`}>
      <div className="wrap chap-top">
        <button className="btn text" onClick={onBack}><Icon name="back" /><span>My plan</span></button>
        <h1 tabIndex={-1} lang={data.lang}>{data.name}</h1>
        <nav className="tabs" aria-label="Parts of this chapter">
          {tabs.map((t, i) => <button key={t} aria-current={tab === t ? "step" : undefined} onClick={() => show(t)}><b>{i + 1}</b>{NAMES[t]}</button>)}
        </nav>
      </div>

      <div id="panel-learn" hidden={tab !== "learn"} tabIndex={-1}>
        {side && (
          <div className="wrap">
            <div className="aside-top">
              <button className="btn plain" onClick={closeSide}><Icon name="back" /> {side.from === "fix" ? "Back" : backTo}</button>
              <p>{side.title}</p>
            </div>
            {!side.steps && (
              <div className="card thinking">
                <h2>{side.error ? "Your teacher couldn’t answer" : "Your teacher is preparing this for you"}</h2>
                {side.error ? <p>{side.error}</p> : <Steps steps={side.log} live />}
                {side.error && <button className="btn primary" onClick={() => teach(side.ask, side.title)}>Try again</button>}
              </div>
            )}
          </div>
        )}
        <div className="wrap board-wrap">
          <Board key={part} steps={part ? data.parts[part - 1].steps : data.steps} voice={part ? partVoice(data.parts[part - 1]) : data.voice} lang={data.lang} hidden={!!side} ending={!data.parts.length}
            hello={part ? `Part ${part + 1} of ${data.parts.length + 1}: ${plain(data.parts[part - 1].name)}. Press start when you’re ready.` : undefined} doneLabel={nextLabel} onDone={lessonDone}
            onHelp={!ai ? undefined : (kind, step) => {
              if (kind === "step") teach({ kind, about: words(step), missed: [], lang }, "Explaining it again");
              else asking.current?.showModal();
            }} />
          {side?.steps && <Board key={side.title + side.log.length} steps={side.steps} voice={side.ready ?? null} lang={side.ask.lang} hello="It’s ready. Press start, and stop me whenever you like." ending={false} doneLabel={side.from === "fix" ? "Try the questions again" : backTo} onDone={sideDone} />}
          {side?.steps && side.ready === undefined && <p className="small side-note">Written just now by the AI teacher{side.checked ? ", and checked a second time" : ". We couldn’t double-check this one, so compare it with your textbook"}. The voice comes from your device.</p>}
        </div>
        {!side && data.parts.length > 0 && <Contents data={data} at={part} seen={seen} onOpen={openPart} />}
        {!side && invite && <div className="wrap">{invite}</div>}
        {!side && (ai || basics.length > 0) && (
          <div className="wrap extras">
            {ai && missed.length > 0 && (
              <section className="again">
                <h2>Last time, {missed.length} {missed.length === 1 ? "answer was" : "answers were"} wrong</h2>
                <div className="row">
                  <button className="btn primary" onClick={() => show("fix")}>Find what’s blocking me</button>
                  <button className="btn plain" onClick={() => teach({ kind: "again", about: "The questions I got wrong", missed: missed.map((m) => m.question), lang }, "Once more, more slowly")}>Teach me those again</button>
                </div>
              </section>
            )}
            {basics.length > 0 && (
              <section>
                <h2>Forgot the basics? Start here</h2>
                <div className="chips">{basics.map((b) => <button key={b.id} onClick={() => learnBasic(b)}>{b.name}</button>)}</div>
              </section>
            )}
            {ai && <section>
              <h2>{data.lang === "en" ? "Learn it in your language" : "Explain it in another language"}</h2>
              <div className="chips">{(Object.keys(LANGS) as Lang[]).filter((l) => l !== data.lang).map((l) => <button key={l} lang={l} onClick={() => { setLang(l); again(l); }}>{LANGS[l].name}</button>)}</div>
            </section>}
            {ai && data.extra.length > 0 && (
              <section>
                <h2>{data.parts.length ? "Ask the AI teacher for more" : "More from this chapter"}</h2>
                <div className="chips">{data.extra.map((t) => <button key={t} onClick={() => teach({ kind: "topic", about: t, missed: [], lang }, t)}>{t}</button>)}</div>
              </section>
            )}
          </div>
        )}
      </div>

      {coached && (
        <div id="panel-fix" className="wrap narrow" hidden={tab !== "fix"} tabIndex={-1}>
          {ai && missed.length > 0
            ? <Coach subject={subject} chapter={data.name} chapterId={data.id} missed={missed} onLesson={learnBasic} onSkip={() => show("learn")}
                onTeach={(name, about) => teach({ kind: "topic", about: `${name}. ${about}. Teach only this basic idea, very simply.`.slice(0, 800), missed: [], lang }, name)} />
            : (
              <section className="coach">
                <h2>One of these may be blocking you</h2>
                <p>This chapter quietly uses ideas from earlier classes. Pick the one you’re least sure about.</p>
                <div className="chips">{basics.map((b) => <button key={b.id} onClick={() => learnBasic(b)}>{b.name}</button>)}</div>
                <button className="btn text" onClick={() => show("learn")}>Skip this and see the lesson</button>
              </section>
            )}
        </div>
      )}

      {explaining && (
        <div id="panel-explain" className="wrap narrow" hidden={tab !== "explain"} tabIndex={-1}>
          <Chum subject={subject} chapter={data.name} lang={data.lang} ideas={data.key} missed={missed.map((m) => m.question)} onLesson={learnBasic} onClear={() => onSeen(`${data.id}-explained`)} onBack={() => show("learn")}
            onTeach={(name, about) => teach({ kind: "topic", about: `${name}. ${about}. Teach only this idea, very simply.`.slice(0, 800), missed: [], lang }, name)} />
        </div>
      )}

      {tab === "remember" && (
        <div id="panel-remember" className="wrap remember" tabIndex={-1}>
          <KeyLines lines={data.key} lang={data.lang} />
          <section className="todo">
            <h2>Now take your notebook</h2>
            <ol>{todo.map(([text, min]) => <li key={text}><span>{text}</span><b>{min} min</b></li>)}</ol>
          </section>
          {data.diagrams.length > 0 && <Diagrams list={data.diagrams} />}
          <div className="actions">{data.write.length > 0
            ? <button className="btn primary big" onClick={() => show("write")}>Now write answers <Icon name="arrow" /></button>
            : <button className="btn primary big" onClick={() => show("practise")}>Practise now <Icon name="arrow" /></button>}</div>
          <p className="small">{data.note}</p>
        </div>
      )}

      {tab === "write" && (
        <div id="panel-write" className="wrap write" tabIndex={-1}>
          <Write groups={data.write} years={data.board ? (a) => yearsAsked(a, data.board!) : undefined} subject={subject} ai={ai} scores={scores} open={openQ} onOpen={setOpen} onDone={onWrote} onGuide={onGuide}
            onHelp={(about) => teach({ kind: "ask", about: `I don't understand this answer. Explain it in an easier way. ${about}`.slice(0, 800), missed: [], lang }, "Explaining the answer")} />
          <div className="actions"><button className="btn primary big" onClick={() => show("practise")}>Practise four questions <Icon name="arrow" /></button></div>
        </div>
      )}

      {tab === "practise" && (
        <div id="panel-practise" className="wrap narrow" tabIndex={-1}>
          <Quiz key={fresh ? "fresh" : "first"} title="Practice" second questions={questions} doneLabel="Update my plan" onDone={(a) => onDone(questions, a)} />
          {invite}
          <p className="small under">Your first tries count for the score, and it changes your plan. We’ll count this as {minutes} minutes of study.</p>
          {onFresh && !fresh && (
            <div className="row under">
              <button className="btn plain" disabled={writing === "busy"} onClick={more}>{writing === "busy" ? "Writing new questions…" : "Give me new questions"}</button>
              {writing === "failed" && <p className="err" role="alert">Couldn’t write new ones just now. These still work.</p>}
            </div>
          )}
        </div>
      )}

      <dialog ref={asking} aria-labelledby="ask-h">
        <form onSubmit={(e) => { e.preventDefault(); const q = question.trim(); if (!q) return; asking.current?.close(); setQuestion(""); teach({ kind: "ask", about: q, missed: [], lang }, "Your question"); }}>
          <h2 id="ask-h">Ask your teacher anything</h2>
          <p>Any doubt from this chapter, or a question from your homework.</p>
          <label htmlFor="doubt">Your question</label>
          <textarea id="doubt" rows={3} maxLength={600} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Why do we take minus here?" />
          <fieldset className="chips langs"><legend>Answer in</legend>
            {(Object.keys(LANGS) as Lang[]).map((l) => <label key={l} lang={l}><input type="radio" name="lang" checked={lang === l} onChange={() => setLang(l)} />{LANGS[l].name}</label>)}
          </fieldset>
          <div className="row">
            <button className="btn primary" disabled={!question.trim()}>Ask my teacher</button>
            <button type="button" className="btn plain" onClick={() => asking.current?.close()}>Cancel</button>
          </div>
        </form>
      </dialog>
    </main>
  );
}
