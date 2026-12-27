import { Icon } from "./art";

/** Starts and stops the teacher's voice. */
export default function Listen({ on, label, onStart, onStop }: { on: boolean; label: string; onStart: () => void; onStop: () => void }) {
  return <button className="btn plain listen" onClick={on ? onStop : onStart}><Icon name={on ? "pause" : "sound"} /> {on ? "Stop" : label}</button>;
}
