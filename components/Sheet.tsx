import { chapter, courseTitle, sheetName, type Course } from "@/lib/course";
import type { Topic } from "@/lib/types";
import { Icon } from "./art";
import { HandText } from "./MathText";

/** Every must-know line of a course on one page, for the last evening. */
export default function Sheet({ course, topics, onBack }: { course: Course; topics: Topic[]; onBack: () => void }) {
  return (
    <main className="wrap all-sheets">
      <div className="row no-print">
        <button className="btn text" onClick={onBack}><Icon name="back" /> My plan</button>
        <button className="btn plain" onClick={() => print()}>Print it</button>
      </div>
      <h1 tabIndex={-1}>{courseTitle(course)} {sheetName(course).toLowerCase()}</h1>
      <p className="lead">Read this the evening before your exam. Chapters worth the most marks come first.</p>
      <div className="sheets">
        {[...topics].sort((a, b) => b.marks - a.marks).map((t, n) => (
          <section className="sheet" key={t.id}>
            <h2>{t.name}</h2>
            <ul lang={chapter(t.id)?.lang}>{chapter(t.id)?.key.map((k, i) => <li key={k}><HandText seed={n * 17 + i}>{k}</HandText></li>)}</ul>
          </section>
        ))}
      </div>
    </main>
  );
}
