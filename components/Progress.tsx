/** @jsxImportSource @/lib/translatable */
"use client";
import { useSyncExternalStore } from "react";

// Progress is saved only in this browser. Nothing is sent anywhere.
const KEY = "downhill-done", EVENT = "downhill-change";
let memory = "[]";
const raw = () => { try { return localStorage.getItem(KEY) ?? "[]"; } catch { return memory; } };
const parse = (s: string): string[] => { try { const v = JSON.parse(s); return Array.isArray(v) ? v : []; } catch { return []; } };
const subscribe = (f: () => void) => {
  addEventListener(EVENT, f); addEventListener("storage", f);
  return () => { removeEventListener(EVENT, f); removeEventListener("storage", f); };
};
export const useDone = () => parse(useSyncExternalStore(subscribe, raw, () => "[]"));
function toggle(id: string) {
  const now = parse(raw());
  memory = JSON.stringify(now.includes(id) ? now.filter((x) => x !== id) : [...now, id]);
  try { localStorage.setItem(KEY, memory); } catch { /* private window: keep it in memory */ }
  dispatchEvent(new Event(EVENT));
}
export function TopicTick({ id }: { id: string }) {
  return useDone().includes(id) ? <svg className="tick" viewBox="0 0 16 16" role="img" aria-label="Understood"><path d="M3 8.5l3.2 3.2L13 4.5" /></svg> : null;
}
export function MarkDone({ id }: { id: string }) {
  const done = useDone().includes(id);
  return (
    <div className="mark">
      <p>Can you explain it in your own words, without looking?</p>
      <button className="btn" aria-pressed={done} onClick={() => toggle(id)}>{done ? "Understood. Undo?" : "Yes, mark as understood"}</button>
    </div>
  );
}
export function ChapterProgress({ chapter, topics }: { chapter: string; topics: string[] }) {
  const done = useDone(), n = topics.filter((t) => done.includes(`${chapter}/${t}`)).length;
  return <div className="progress"><progress max={topics.length} value={n} aria-label="Topics understood" /><span>{n} of {topics.length} understood</span></div>;
}
