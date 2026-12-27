import { Icon, Mark } from "./art";

/** What the agent has done so far. */
export default function Steps({ steps, live }: { steps: string[]; live: boolean }) {
  return (
    <ol className="steps card" aria-live="polite">
      {steps.map((s, i) => <li key={i}><Icon name="check" />{s}</li>)}
      {live && <li className="now"><span className="spin"><Mark size={24} /></span>{steps.length ? "Deciding what to do next" : "Getting started"}</li>}
    </ol>
  );
}
