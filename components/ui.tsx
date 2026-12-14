/** @jsxImportSource @/lib/translatable */
"use client";
export function Slider({ label, value, min, max, step = 1, set, show }: { label: string; value: number; min: number; max: number; step?: number; set: (v: number) => void; show?: (v: number) => string }) {
  return <label className="slider"><span>{label} <output>{show ? show(value) : value}</output></span><input type="range" style={{ "--p": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} /></label>;
}
export function Seg<T extends string>({ label, options, value, set }: { label: string; options: readonly T[]; value: T; set: (v: T) => void }) {
  return <div className="seg" role="group" aria-label={label}>{options.map((o) => <button key={o} aria-pressed={o === value} onClick={() => set(o)}>{o}</button>)}</div>;
}
export const Btn = ({ on, children, off }: { on: () => void; children: React.ReactNode; off?: boolean }) => <button className="btn small" onClick={on} disabled={off}>{children}</button>;
export const Controls = ({ children }: { children: React.ReactNode }) => <div className="controls">{children}</div>;
export const Say = ({ children }: { children: React.ReactNode }) => <p className="say">{children}</p>;
export const Note = ({ children }: { children: React.ReactNode }) => <p className="note">{children}</p>;
export function Bars({ rows, max, fmt }: { rows: [string, number, string?][]; max?: number; fmt?: (v: number) => string }) {
  const m = max ?? Math.max(...rows.map((r) => r[1]));
  return <ul className="bars">{rows.map(([l, v, n]) => <li key={l}><span>{l}<b>{n ?? (fmt ? fmt(v) : v)}</b></span><i style={{ width: `${Math.max(0, Math.min(1, v / m)) * 100}%` }} /></li>)}</ul>;
}
/** Repeatable random numbers, so every visitor sees the same example. */
export function rng(seed: number) {
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const gauss = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
export const pct = (v: number) => `${Math.round(v * 100)}%`;
export const f2 = (v: number) => (Object.is(Math.round(v * 100), -0) ? 0 : v).toFixed(2).replace("-", "−");
