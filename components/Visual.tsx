/** @jsxImportSource @/lib/translatable */
"use client";
import { useState } from "react";
import type { Spec } from "@/lib/visuals";
import * as AI from "./labs-ai";
import * as ML from "./labs-ml";
import { Plot } from "./Plot";
import * as DR from "./labs-draw";
import * as SC from "./labs-scenes";
import { Ico, icons } from "./icons";
import { Terrain } from "./Terrain";
import { Bars, Btn, Controls, Note } from "./ui";

const labs = {
  terrain: Terrain, play: ML.Playground, fit: ML.Fit, vectors: ML.Vectors, matrix: ML.Matrix, axis: ML.Axis, tangent: ML.Tangent, dist: ML.Dist, bayes: ML.Bayes, corr: ML.Corr, entropy: ML.Entropy, threshold: ML.Threshold, kmeans: ML.KMeans, folds: ML.Folds,
  neuron: AI.Neuron, activation: AI.Activation, backprop: AI.Backprop, conv: AI.Conv, diffusion: AI.Diffusion, next: AI.NextToken, bpe: AI.BPE, attention: AI.Attention, positions: AI.Positions, quant: AI.Quant, lora: AI.LoRA, context: AI.Context, rag: AI.RAG, agent: AI.Agent, grid: AI.GridQ, gpu: SC.GpuRace, git: SC.GitGraph, broadcast: SC.Broadcast, halving: SC.Halving, types: SC.DataTypes, augment: SC.Augment, ravine: SC.Ravine, dots: SC.SearchDots, norm: SC.Norm, init: SC.Init, residual: SC.Residual, detect: SC.Detect, patches: SC.Patches, rnn: SC.Rnn, series: SC.Series, squeeze: SC.Squeeze, gnn: SC.Gnn, unet: SC.Unet, wordvec: SC.WordVec, moe: SC.Moe, frame: DR.Frame, charts: DR.ChartPicker, tensors: DR.Tensors, cnn: DR.Cnn, transformer: DR.TransformerMap, gan: DR.Gan, scale: DR.Scale, bandit: AI.Bandit,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>;

type Step = [string, string];
type Diagram = { s: Step[]; i: string[] };
const Flow = ({ s, i }: Diagram) => (
  <ol className={s.length > 5 ? "flow many" : "flow"} style={{ "--n": s.length, "--half": Math.ceil(s.length / 2) } as React.CSSProperties}>{s.map(([t, d], j) => (
    <li key={t} style={{ "--j": j } as React.CSSProperties}>
      {j < s.length - 1 && <svg className="slope" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C50 0 50 30 100 30" vectorEffect="non-scaling-stroke" /></svg>}
      <Ico name={i[j]} /><div><b>{t}</b><p>{d}</p></div>
    </li>
  ))}</ol>
);
// Sheets seen from the side, one on top of the other.
const Layers = ({ s, i }: Diagram) => (
  <ul className="layers">{s.map(([t, d], j) => { const I = icons[i[j]]; return (
    <li key={t} style={{ zIndex: s.length - j, "--m": `${35 + (j / Math.max(1, s.length - 1)) * 65}%` } as React.CSSProperties}>
      <svg viewBox="0 0 200 104" aria-hidden="true"><path className="edge" d="M6 50L100 92L194 50V60L100 102L6 60Z" /><path className="face" d="M100 8L194 50L100 92L6 50Z" /><g transform="matrix(.9 .4 -.9 .4 100 24.500)"><I x={14} y={14} width={36} height={36} strokeWidth={1.7} style={{ color: j / Math.max(1, s.length - 1) > 0.45 ? "var(--on-c)" : "var(--ink)" }} /></g></svg>
      <div><b>{t}</b>{d}</div>
    </li>
  ); })}</ul>
);
function Loop({ s, i }: Diagram) {
  const [k, setK] = useState(0), n = s.length, at = (j: number) => [150 + 102 * Math.sin((j / n) * 2 * Math.PI), 150 - 102 * Math.cos((j / n) * 2 * Math.PI)];
  return (
    <div className="ring">
      <svg viewBox="0 0 300 300" role="group" aria-label="A cycle of steps">
        <circle cx="150" cy="150" r="102" fill="none" stroke="color-mix(in oklab, var(--c) 45%, var(--surface))" strokeWidth="2.5" />
        {s.map((_, j) => { const [x, y] = at(j + 0.5); return <path key={j} d="M-5 -7L5 0L-5 7" fill="none" stroke="var(--c-ink)" strokeWidth="2.5" transform={`translate(${x} ${y}) rotate(${((j + 0.5) / n) * 360})`} />; })}
        {s.map(([t], j) => { const [x, y] = at(j), I = icons[i[j]]; return <g key={t} role="button" tabIndex={0} aria-label={t} aria-pressed={k === j} onClick={() => setK(j)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setK(j))}><circle cx={x} cy={y} r={k === j ? 38 : 34} fill={k === j ? "var(--ball)" : "var(--surface)"} stroke={k === j ? "var(--ball)" : "var(--c-ink)"} strokeWidth="2" /><I x={x - 15} y={y - 15} width={30} height={30} strokeWidth={1.7} color={k === j ? "#2a0b03" : "var(--c-ink)"} style={{ width: 30, height: 30 }} /></g>; })}
      </svg>
      <div><ol>{s.map(([t, d], j) => <li key={t} className={j === k ? "on" : ""}><button onClick={() => setK(j)}><b>{t}</b>{d}</button></li>)}</ol><Controls><Btn on={() => setK((k + 1) % n)}>{k === n - 1 ? "Go round again" : "Next step"}</Btn></Controls></div>
    </div>
  );
}
function Nested({ s }: { s: Step[] }) {
  const [i, setI] = useState(s.length - 1), n = s.length, shade = [14, 34, 56, 80];
  return (
    <div className="ring">
      <svg viewBox="0 0 300 300" role="group" aria-label="Circles inside each other">
        {s.map(([t], j) => { const r = 144 - j * (112 / n), cy = 296 - r; return <g key={t} role="button" tabIndex={0} aria-label={t} aria-pressed={i === j} onClick={() => setI(j)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setI(j))}><circle cx="150" cy={cy} r={r} style={{ fill: `color-mix(in oklab, var(--c) ${shade[j]}%, var(--surface))` }} stroke={i === j ? "var(--ball)" : "var(--surface)"} strokeWidth={i === j ? 4 : 2} /><text x="150" y={cy - r + (j === n - 1 ? r + 5 : 34)} textAnchor="middle" fontSize="14" fontWeight="650" style={{ fill: shade[j] > 50 ? "var(--on-c)" : "var(--ink)" }}>{t}</text></g>; })}
      </svg>
      <div className="detail" aria-live="polite"><b>{s[i][0]}</b>{s[i][1]}</div>
    </div>
  );
}
export function Visual({ spec, title }: { spec: Spec; title: string }) {
  const Lab = spec.k === "lab" ? labs[spec.id] : null;
  return (
    <section className={`viz k-${spec.k}`} aria-label={`Visual: ${title}`}>
      {Lab && spec.k === "lab" && <Lab {...spec.p} />}
      {spec.k === "plot" && <Plot id={spec.id} />}
      {spec.k === "flow" && <Flow s={spec.s} i={spec.i!} />}
      {spec.k === "loop" && <Loop s={spec.s} i={spec.i!} />}
      {spec.k === "layers" && <Layers s={spec.s} i={spec.i!} />}
      {spec.k === "nest" && <Nested s={spec.s} />}
      {spec.k === "vs" && <div className={spec.s.length === 3 ? "vs" : "vs two"}>{spec.s.map(([t, items], j) => <div key={t}><Ico name={spec.i![j]} /><h3>{t}</h3><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>}
      {spec.k === "bars" && <><Bars rows={spec.s} /><Note>{spec.cap}</Note></>}
    </section>
  );
}
