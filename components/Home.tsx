import { COURSES, BOARDS, courseTitle, type Board, type Course } from "@/lib/course";
import { parseStep } from "@/lib/course/parse";
import { HeroArt, Icon, Wave } from "./art";
import DemoBoard from "./DemoBoard";
import Teacher from "./Teacher";

export type Going = { key: string; name: string; now: number; reach: number; total: number; left: number };

const how = [
  ["Pick your board and subject", "All chapters are ready, with the marks each one usually carries."],
  ["Your teacher explains it", "She writes and talks like a real teacher, and stops to check you’re with her."],
  ["Write answers for full marks", "See where each mark comes from. Take a photo of your answer and the AI marks it."],
  ["Take a practice paper", "Same pattern, marks and time as the board. Then your plan gives weak chapters more time."],
];

const behind = [
  ["“I don’t know where to start.”", "You see the pass line, and the few chapters that take you there first."],
  ["“I don’t even know why I got it wrong.”", "Your teacher asks tiny questions until she finds the one old idea that’s blocking you."],
  ["“I forgot everything from Class 8.”", "Minus signs, fractions, finding x: she teaches the basics in 2 minutes, then you go on."],
  ["“I’m scared of being wrong.”", "In practice you always get a second try. After a bad day, the plan changes. You don’t start over."],
];

function Shelf({ board, onPick, hello }: { board: Board; onPick: (c: Course) => void; hello?: boolean }) {
  return (
    <section className="shelf" aria-labelledby={`b-${board}`}>
      <h2 id={`b-${board}`}>{BOARDS[board].full}</h2>
      <div>
        {COURSES.filter((c) => c.board === board).map((c) => (
          <button key={c.id} className={`book ${c.colour}`} onClick={() => onPick(c)}>
            <strong>{c.name}</strong><span>{c.about}</span><b>{c.total} marks</b>
          </button>
        ))}
        {hello && <p className="hello"><Teacher talking={false} size={128} /><span>Pick any book. I start from zero, so don’t worry if you’ve forgotten everything.</span></p>}
      </div>
    </section>
  );
}

export default function Home({ going, onOpen, onPick, onOwn, onAnswers }: { going: Going[]; onOpen: (key: string) => void; onPick: (c: Course) => void; onOwn: () => void; onAnswers: () => void }) {
  return (
    <main>
      <section className="hero">
        <Wave />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 tabIndex={-1}>Class 10 boards? Let’s save your marks.</h1>
            <p className="lead">A teacher who writes, talks and never gets tired of your doubts. And a plan that puts your hours where the marks are.</p>
            <div className="row"><a className="btn primary big" href="#subjects">Choose my subject <Icon name="arrow" /></a><button className="btn ghost big" onClick={onAnswers}>See questions and answers</button></div>
            <p className="small">CBSE and Maharashtra SSC. No sign-up needed.</p>
          </div>
          <HeroArt />
        </div>
        <Wave front />
      </section>

      <section className="sea" id="subjects">
        <div className="wrap">
          {going.length > 0 && (
            <section className="going" aria-labelledby="going">
              <h2 id="going">Carry on</h2>
              <div>{going.map((g) => (
                <button key={g.key} onClick={() => onOpen(g.key)}>
                  <strong>{g.name}</strong>
                  <span>{g.left < 0 ? "Exam over" : `${g.left} ${g.left === 1 ? "day" : "days"} to go`}</span>
                  <i aria-hidden="true"><i style={{ width: `${(g.now / g.total) * 100}%` }} /></i>
                  <span>About {g.now} of {g.total} marks now</span>
                </button>
              ))}</div>
            </section>
          )}
          <Shelf board="cbse" onPick={onPick} hello />
          <Shelf board="ssc" onPick={onPick} />
          <p className="own">Have past papers, or another subject? <button onClick={onOwn}>Upload your papers</button> and the AI builds a plan from them.</p>
        </div>
      </section>

      <section className="wrap behind">
        <h2>Far behind? This is made for you.</h2>
        <ol>{behind.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>

      <section className="wrap meet">
        <div>
          <h2>Meet your AI teacher</h2>
          <p className="lead">She writes each step by hand and explains it aloud. Slow her down, stop her, or say you don’t get it. She’ll find another way.</p>
          <ol className="how">{how.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
        <DemoBoard steps={demo} />
      </section>

      <footer className="wrap foot">
        <p>Chapter marks for CBSE follow its published unit totals, split by us. Maharashtra marks are estimates from recent papers, and those of English, Hindi and Marathi come from online descriptions of them. Nobody can tell you what will be in your exam. ExamRescue isn’t connected with CBSE or the Maharashtra State Board.</p>
        <p>The teacher is an AI, and her voice is computer-made. Her Marathi has a Hindi accent. When you ask her something, send a photo or upload papers, it goes to an AI service, so leave out anything private. Progress is saved only on this device.</p>
      </footer>
    </main>
  );
}

const demo = [
  "# How to add in 3 seconds | x",
  "1 + 2 + 3 + ... + 100 = ? | x",
  "1 + 100 = 101 | x",
  "2 + 99 = 101 | x",
  "50 pairs × 101 | x",
  "! = 5050 | x",
].map(parseStep);
