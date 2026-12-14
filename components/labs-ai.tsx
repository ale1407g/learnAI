/** @jsxImportSource @/lib/translatable */
"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { viridis } from "@/lib/viridis";
import { Bars, Btn, Controls, Note, Say, Seg, Slider, f2, gauss, pct, rng } from "./ui";

/* ---------- Neurons ---------- */
export function Neuron() {
  const [w, setW] = useState([3, 2, -4]), [x, setX] = useState([1, 1]), z = w[0] * x[0] + w[1] * x[1] + w[2], on = z > 0;
  const name = ["It isn't raining", "Friends are going"];
  return (
    <>
      <svg viewBox="0 0 400 190" role="img" aria-label={`Neuron with total ${z}, output ${on ? 1 : 0}`}>
        {[0, 1].map((i) => <g key={i}><line x1="80" y1={50 + i * 90} x2="215" y2="95" stroke={w[i] < 0 ? "var(--a)" : "var(--ball)"} strokeWidth={1 + Math.abs(w[i]) * 2} opacity={x[i] ? 1 : 0.22} /><circle cx="60" cy={50 + i * 90} r="24" fill={x[i] ? "var(--c)" : "var(--sunk)"} stroke="var(--c-ink)" strokeWidth="2" /><text x="60" y={56 + i * 90} textAnchor="middle" fontSize="18" fontWeight="700" style={{ fill: x[i] ? "var(--on-c)" : "var(--ink)" }}>{x[i]}</text><text x="138" y={i ? 138 : 60} fontSize="14" textAnchor="middle" fontWeight="700">× {w[i]}</text></g>)}
        <circle cx="222" cy="95" r="34" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" /><text x="222" y="101" textAnchor="middle" fontSize="18" fontWeight="700">{String(z).replace("-", "−")}</text><text x="222" y="150" textAnchor="middle" fontSize="13">total</text>
        <line x1="256" y1="95" x2="310" y2="95" stroke="var(--ink)" strokeWidth="3" /><circle cx="342" cy="95" r="32" fill={on ? "var(--ball)" : "var(--sunk)"} /><text x="342" y="101" textAnchor="middle" fontSize="16" fontWeight="700" style={on ? { fill: "#2a0b03" } : undefined}>{on ? "Go" : "Stay"}</text>
      </svg>
      <Controls>{name.map((n, i) => <button key={n} className="tok" aria-pressed={!!x[i]} onClick={() => setX(x.map((v, j) => (j === i ? 1 - v : v)))}>{n}: {x[i] ? "yes" : "no"}</button>)}</Controls>
      <Controls>{["Weight: no rain", "Weight: friends", "Bias"].map((n, i) => <Slider key={n} label={n} value={w[i]} min={-5} max={5} set={(v) => setW(w.map((o, j) => (j === i ? v : o)))} />)}</Controls>
      <Say>The neuron multiplies, adds and checks whether the total is above zero. With 3, 2 and −4 it says “go” only if both are true. Change the bias to −1: now one reason is enough.</Say>
    </>
  );
}
const acts = { Sigmoid: [(x: number) => 1 / (1 + Math.exp(-x)), "Squeezes any number between 0 and 1. Far from the centre the slope is almost zero, so learning slows down."], tanh: [Math.tanh, "Like sigmoid, but between −1 and 1 and centred on zero."], ReLU: [(x: number) => Math.max(0, x), "Negative numbers become 0, positive numbers pass unchanged. Simple and fast."], SiLU: [(x: number) => x / (1 + Math.exp(-x)), "A smooth relative of ReLU, common in recent models."] } as const;
export function Activation() {
  const [n, setN] = useState<keyof typeof acts>("Sigmoid"), [x, setX] = useState(1), [f, t] = acts[n], y = f(x), s = (f(x + 1e-4) - f(x - 1e-4)) / 2e-4, big = n === "ReLU" || n === "SiLU", u = big ? 33 : n === "tanh" ? 78 : 150, z0 = big ? 172 : n === "tanh" ? 105 : 180, X = (v: number) => 200 + v * 38, Y = (v: number) => z0 - v * u;
  return (
    <>
      <Seg label="Function" options={Object.keys(acts) as (keyof typeof acts)[]} value={n} set={setN} />
      <svg viewBox="0 0 400 210" role="img" aria-label={`Graph of ${n}`} style={{ marginTop: 12 }}><path d={`M10 ${z0}H390M200 5V205M10 ${Y(1)}H390`} stroke="var(--line)" /><text x="12" y={Y(1) - 5} fontSize="12">1</text><path d={Array.from({ length: 101 }, (_, i) => -5 + i / 10).map((v, i) => `${i ? "L" : "M"}${X(v)} ${Y(f(v)).toFixed(1)}`).join("")} fill="none" stroke="var(--c-ink)" strokeWidth="3.5" /><line x1={X(x - 1.3)} y1={Y(y - 1.3 * s)} x2={X(x + 1.3)} y2={Y(y + 1.3 * s)} stroke="var(--ball)" strokeWidth="2.5" /><circle cx={X(x)} cy={Y(y)} r="6.5" fill="var(--ball)" /></svg>
      <Controls><Slider label="Input" value={x} min={-4.5} max={4.5} step={0.1} set={setX} show={(v) => v.toFixed(1)} /></Controls>
      <Say>Output <b>{f2(y)}</b>, slope <b>{f2(s)}</b>. {t}</Say>
    </>
  );
}
export function Backprop({ forward = false }: { forward?: boolean }) {
  const [w, setW] = useState([3, 1]), [n, setN] = useState(0), x = 2, t = 5, h = w[0] * x, y = w[1] * h, L = (y - t) ** 2, dy = 2 * (y - t), g2 = dy * h, dh = dy * w[1], g1 = dh * x;
  const nodes = [["x", x, null], ["h", h, dh], ["y", y, dy], ["error", L, 1]] as const;
  return (
    <>
      <svg viewBox={forward ? "0 18 420 108" : "0 18 420 178"} role="img" aria-label={`Values flow forward to the error ${f2(L)}; gradients flow back`}>
        {nodes.map(([l, v, g], i) => { const cx = 42 + i * 112; return <g key={l}>{i < 3 && <><path d={`M${cx + 30} 84H${cx + 78}`} stroke="var(--c-ink)" strokeWidth="4" /><path d={`M${cx + 72} 77L${cx + 82} 84L${cx + 72} 91`} fill="none" stroke="var(--c-ink)" strokeWidth="4" /><text x={cx + 56} y="66" fontSize="13" textAnchor="middle" fontWeight="700">{["× w₁", "× w₂", "(y−5)²"][i]}</text>{!forward && i < 2 && <text x={cx + 56} y="120" fontSize="12.5" textAnchor="middle" style={{ fill: "var(--warn)", fontWeight: 700 }}>{f2([g1, g2][i])}</text>}</>}<circle cx={cx} cy="84" r="30" fill={i === 3 ? "var(--ball)" : "var(--c)"} /><text x={cx} y="90" textAnchor="middle" fontSize="15" fontWeight="700" style={{ fill: i === 3 ? "#2a0b03" : "var(--on-c)" }}>{f2(v)}</text><text x={cx} y="38" textAnchor="middle" fontSize="14">{l}</text>{!forward && g !== null && <text x={cx} y="138" textAnchor="middle" fontSize="13" style={{ fill: "var(--warn)" }}>{f2(g)}</text>}</g>; })}
        {!forward && <><path d="M378 165H50" stroke="var(--warn)" strokeWidth="3" strokeDasharray="6 5" /><path d="M60 157L48 165L60 173" fill="none" stroke="var(--warn)" strokeWidth="3" /><text x="214" y="189" fontSize="13" textAnchor="middle" style={{ fill: "var(--warn)" }}>gradients go backwards</text></>}
      </svg>
      <Controls><Slider label="w₁" value={w[0]} min={-1} max={4} step={0.01} set={(v) => { setW([v, w[1]]); setN(0); }} show={f2} /><Slider label="w₂" value={w[1]} min={-1} max={3} step={0.01} set={(v) => { setW([w[0], v]); setN(0); }} show={f2} /></Controls>
      {!forward && <Controls><Btn on={() => { setW([w[0] - 0.01 * g1, w[1] - 0.01 * g2]); setN(n + 1); }}>Correct both weights a little</Btn><Btn on={() => { setW([3, 1]); setN(0); }}>Start again</Btn></Controls>}
      <Say>{forward ? <>The input is 2 and the right answer is 5. Each circle is calculated from the one before. Move the weights until the error is zero.</> : <>The red numbers say how the error changes if that value grows a little. Each is calculated from the one to its right. {n > 0 && <>After {n} {n === 1 ? "correction" : "corrections"}</>} {n > 0 ? "the" : "The"} answer is <b>{f2(y)}</b>, the target is 5.</>}</Say>
    </>
  );
}

/* ---------- Images ---------- */
const house = ["000001100000", "000011110000", "000111111000", "001111111100", "011111111110", "011111111110", "011100001110", "011100001110", "011111111110", "011110011110", "011110011110", "011110011110"].map((r) => [...r].map(Number));
const kernels = { "Vertical edges": [-1, 0, 1, -1, 0, 1, -1, 0, 1], "Horizontal edges": [-1, -1, -1, 0, 0, 0, 1, 1, 1], Blur: Array(9).fill(1 / 9), Outline: [-1, -1, -1, -1, 8, -1, -1, -1, -1] };
export function Conv() {
  const [k, setK] = useState<keyof typeof kernels>("Vertical edges"), [p, setP] = useState(31), K = kernels[k], px = p % 10, py = Math.floor(p / 10);
  const out = useMemo(() => Array.from({ length: 100 }, (_, i) => K.reduce((s, w, j) => s + w * house[Math.floor(i / 10) + Math.floor(j / 3)][(i % 10) + (j % 3)], 0)), [K]), m = Math.max(...out.map(Math.abs));
  return (
    <>
      <Seg label="Filter" options={Object.keys(kernels) as (keyof typeof kernels)[]} value={k} set={setK} />
      <svg viewBox="0 0 400 200" role="img" aria-label="An image of a house, a filter, and the resulting map" style={{ marginTop: 16 }}>
        {house.flatMap((r, y) => r.map((v, x) => <rect key={`${x}-${y}`} x={x * 13} y={22 + y * 13} width="12" height="12" fill={v ? "var(--ink)" : "var(--sunk)"} />))}
        <rect x={px * 13 - 1} y={21 + py * 13} width="40" height="40" fill="none" stroke="var(--ball)" strokeWidth="3.5" />
        {K.map((w, j) => <g key={j}><rect x={176 + (j % 3) * 21} y={68 + Math.floor(j / 3) * 21} width="20" height="20" fill={w > 0 ? "var(--ball)" : w < 0 ? "var(--a)" : "var(--sunk)"} opacity=".85" /><text x={186 + (j % 3) * 21} y={82 + Math.floor(j / 3) * 21} fontSize="10.5" textAnchor="middle" fontWeight="700" style={{ fill: w > 0 ? "#2a0b03" : w < 0 ? "var(--surface)" : "var(--ink)" }}>{w === 1 / 9 ? "⅑" : String(w).replace("-", "−")}</text></g>)}
        {out.map((v, i) => <rect key={i} x={262 + (i % 10) * 13.5} y={32 + Math.floor(i / 10) * 13.5} width="12.5" height="12.5" fill={v > 0.01 ? "var(--ball)" : v < -0.01 ? "var(--a)" : "var(--sunk)"} opacity={Math.abs(v) < 0.01 ? 1 : 0.25 + (0.75 * Math.abs(v)) / m} stroke={i === p ? "var(--ink)" : "none"} strokeWidth="2.5" />)}
        <text x="78" y="14" fontSize="13" textAnchor="middle">Image</text><text x="207" y="58" fontSize="13" textAnchor="middle">Filter</text><text x="330" y="22" fontSize="13" textAnchor="middle">Result</text>
      </svg>
      <Controls><Slider label="Slide the filter over the image" value={p} min={0} max={99} set={setP} show={(v) => `${v + 1} of 100`} /></Controls>
      <Say>Multiply the nine pixels in the orange frame by the filter and add them: <b>{f2(out[p])}</b>. That number becomes one square of the result. {k.includes("edges") ? "Strong colours appear only where the image changes in that direction." : ""}</Say>
    </>
  );
}
export const face = Array.from({ length: 576 }, (_, i) => { const x = (i % 24) - 11.5, y = Math.floor(i / 24) - 11.5, d = Math.hypot(x, y); if (d > 10.5) return -0.9; if (Math.hypot(Math.abs(x) - 4, y + 3) < 1.8) return -0.7; if (y > 1.5 && Math.abs(Math.hypot(x, y - 0.5) - 5.5) < 1.1) return -0.7; return 0.85; });
function Pixels({ d }: { d: number[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const g = ref.current!.getContext("2d")!; d.forEach((v, i) => { g.fillStyle = viridis((v + 1.6) / 3.2); g.fillRect(i % 24, Math.floor(i / 24), 1, 1); }); }, [d]);
  return <canvas ref={ref} width={24} height={24} aria-hidden="true" />;
}
export function Diffusion({ flow = false }: { flow?: boolean }) {
  const noise = useMemo(() => { const r = rng(3); return face.map(() => gauss(r)); }, []), [t, setT] = useState(45), run = useRef(0);
  useEffect(() => () => clearInterval(run.current), []);
  const play = () => { clearInterval(run.current); let v = 100; setT(v); run.current = window.setInterval(() => { v -= 2; setT(v); if (v <= 0) clearInterval(run.current); }, 70); };
  const u = t / 100, ab = Math.cos((u * Math.PI) / 2) ** 2;
  const mix = (q: number) => { const w = q / 100, k = Math.cos((w * Math.PI) / 2) ** 2; return face.map((v, i) => (flow ? (1 - w) * v + w * noise[i] : Math.sqrt(k) * v + Math.sqrt(1 - k) * noise[i])); };
  return (
    <div className="cols">
      <svg viewBox="0 0 24 24" role="img" aria-label={`A smiling face with ${t}% noise`} style={{ borderRadius: 14 }} shapeRendering="crispEdges">{face.map((v, i) => { const x = flow ? (1 - u) * v + u * noise[i] : Math.sqrt(ab) * v + Math.sqrt(1 - ab) * noise[i]; return <rect key={i} x={i % 24} y={Math.floor(i / 24)} width="1.02" height="1.02" fill={viridis((x + 1.6) / 3.2)} />; })}</svg>
      <div>
        <div className="film">{[100, 75, 50, 25, 0].map((v) => <button key={v} aria-label={`${v}% noise`} aria-pressed={t === v} onClick={() => { clearInterval(run.current); setT(v); }}><Pixels d={mix(v)} /></button>)}</div>
        <Controls><Slider label="Amount of noise" value={t} min={0} max={100} set={(v) => { clearInterval(run.current); setT(v); }} show={(v) => `${v}%`} /><Btn on={play}>Go from noise to image</Btn></Controls>
        <Say>{flow ? "Every pixel travels in a straight line from its noise value to its image value, at constant speed. The network learns that speed." : "Training goes right: noise is added and the network learns to recognise it. Generating goes left: the noise is removed a little at a time."}</Say>
        <Note>This demonstration mixes a known drawing with noise. A real model doesn&apos;t know the final image: it predicts each step.</Note>
      </div>
    </div>
  );
}

/* ---------- Language ---------- */
const next: Record<string, [string, number][]> = {
  the: [["mat", 3], ["floor", 2.3], ["sofa", 1.9], ["roof", 1.1], ["moon", -0.6]], mat: [[".", 2.6], ["and", 2.1], ["near", 1.2], ["because", 0.9]], floor: [[".", 2.6], ["and", 2], ["near", 1.4]], sofa: [[".", 2.5], ["and", 2.2], ["because", 1.3]], roof: [["and", 2.3], [".", 2.2], ["because", 0.8]], moon: [["and", 2], [".", 1.9], ["because", 0.7]],
  and: [["fell", 2.4], ["looked", 1.8], ["purred", 1.7], ["sang", -0.2]], near: [["the", 3], ["a", 1.4]], a: [["mat", 1.5], ["sofa", 1.5], ["moon", -0.5]], because: [["it", 3], ["nobody", 0.2]], it: [["was", 2.6], ["wanted", 1.4], ["purred", 0.8]], nobody: [["looked", 2], ["sang", 1]], was: [["tired", 2.5], ["warm", 2], ["late", 1.2], ["invisible", -0.5]], wanted: [["food", 2.2], ["attention", 2]],
  fell: [["asleep", 3], [".", 1]], looked: [["around", 2.2], ["tired", 1.5], [".", 1]], purred: [[".", 2.5], ["and", 1]], sang: [[".", 2], ["and", 1]],
};
for (const w of ["tired", "warm", "late", "invisible", "food", "attention", "asleep", "around"]) next[w] = [[".", 3], ["and", 1.2]];
export function NextToken() {
  const [txt, setTxt] = useState<string[]>([]), [T, setT] = useState(1), [top, setTop] = useState(1), last = txt.at(-1) ?? "the", end = last === "." || txt.length > 22;
  const opts = next[last] ?? [], e = opts.map(([, l]) => Math.exp(l / T)), sum = e.reduce((a, b) => a + b, 0); let cum = 0;
  const rows = opts.map(([w], i) => { const p = e[i] / sum, keep = cum < top - 1e-9; cum += p; return { w, p, keep }; });
  const pick = () => { const k = rows.filter((r) => r.keep); let u = Math.random() * k.reduce((s, r) => s + r.p, 0); setTxt([...txt, (k.find((r) => (u -= r.p) <= 0) ?? k[0]).w]); };
  return (
    <>
      <p style={{ fontSize: "1.25rem" }}>{["The", "cat", "sat", "on", "the"].map((w, i) => <span className="tok" key={i}>{w}</span>)}{txt.map((w, i) => <span className="tok" key={i} style={{ background: "var(--c)", color: "var(--on-c)" }}>{w}</span>)}</p>
      <div style={{ margin: "18px 0", minHeight: 190 }}>{end ? <Say>The text is finished. Press “Start again” and compare: with the same beginning you can get a different ending.</Say> : <Bars max={1} rows={rows.map((r) => [r.keep ? r.w : `${r.w} (excluded by top-p)`, r.keep ? r.p : 0, pct(r.p)])} />}</div>
      <Controls><Btn on={pick} off={end}>Choose the next word</Btn><Btn on={() => setTxt([])}>Start again</Btn></Controls>
      <Controls><Slider label="Temperature" value={T} min={0.1} max={3} step={0.1} set={setT} show={(v) => v.toFixed(1)} /><Slider label="Top-p" value={top} min={0.1} max={1} step={0.05} set={setTop} show={f2} /></Controls>
      <Say>{T < 0.5 ? "Low temperature: the favourite almost always wins. Predictable text." : T > 1.8 ? "High temperature: unlikely words get a real chance. Surprising, sometimes strange." : "Each word is drawn by chance, following these probabilities."}</Say>
      <Note>This miniature looks only at the last word and has invented scores. A real LLM considers the whole text and tens of thousands of tokens.</Note>
    </>
  );
}
const corpus = ["low", "lower", "lowest", "new", "newer", "newest", "slow", "slowest"];
export function BPE() {
  const [n, setN] = useState(2);
  const { words, log } = useMemo(() => { const words = corpus.map((w) => [...w]), log: string[] = []; for (let s = 0; s < n; s++) { const c = new Map<string, number>(); words.forEach((w) => w.slice(1).forEach((b, i) => { const k = `${w[i]}|${b}`; c.set(k, (c.get(k) ?? 0) + 1); })); const best = [...c].sort((a, b) => b[1] - a[1])[0]; if (!best || best[1] < 2) break; const [a, b] = best[0].split("|"); log.push(`“${a}” + “${b}” → “${a + b}” (seen ${best[1]} times)`); words.forEach((w) => { for (let i = 0; i < w.length - 1; i++) if (w[i] === a && w[i + 1] === b) w.splice(i, 2, a + b); }); } return { words, log }; }, [n]);
  const done = log.length < n;
  return (
    <>
      <div className="cols"><ul>{words.map((w, i) => <li key={i}>{w.map((t, j) => <span key={j} className="tok" style={t.length > 1 ? { background: "var(--c)", color: "var(--on-c)" } : undefined}>{t}</span>)}</li>)}</ul><div><b>Joined so far</b><ol>{log.map((l, i) => <li key={i}>{l}</li>)}</ol>{!log.length && <p>Nothing yet. Every letter is a token.</p>}</div></div>
      <Controls><Btn on={() => setN(n + 1)} off={done}>Join the most common pair</Btn><Btn on={() => setN(0)}>Start again</Btn></Controls>
      <Say>The eight words now use <b>{words.flat().length}</b> tokens. {done ? "No pair appears twice any more, so it stops." : "Frequent pieces become single tokens; rare words stay in pieces."}</Say>
    </>
  );
}
export function Attention() {
  const [big, setBig] = useState<"big" | "small">("big"), W = ["The", "trophy", "didn't", "fit", "in", "the", "suitcase", "because", "it", "was", "too", big], [s, setS] = useState(8);
  const hand: Record<number, Record<number, number>> = { 8: big === "big" ? { 1: 6, 6: 1.6, 3: 1.2, 11: 1.8 } : { 6: 6, 1: 1.6, 3: 1.2, 11: 1.8 }, 11: big === "big" ? { 1: 3.5, 8: 3, 10: 2, 3: 1 } : { 6: 3.5, 8: 3, 10: 2, 3: 1 }, 3: { 1: 3, 6: 3, 2: 2.5 }, 1: { 0: 2, 3: 2 }, 6: { 5: 2, 4: 2, 3: 1.5 }, 10: { 11: 4 }, 2: { 3: 4 }, 0: { 1: 4 }, 5: { 6: 4 }, 9: { 8: 3, 11: 3 }, 4: { 6: 3, 3: 2 }, 7: { 3: 2, 11: 2.5 } };
  const raw = W.map((_, i) => (i === s ? 1 : 0) + 0.15 + (hand[s]?.[i] ?? 0)), sum = raw.reduce((a, b) => a + b, 0), a = raw.map((r) => r / sum), best = a.map((v, i) => (i === s ? 0 : v)), top = best.indexOf(Math.max(...best));
  const X = (i: number) => 18 + (i % 6) * 72, pos = (i: number) => [X(i) + 10, i < 6 ? 46 : 150];
  return (
    <>
      <Seg label="Last word" options={["big", "small"] as const} value={big} set={setBig} />
      <svg viewBox="0 12 444 156" role="img" aria-label={`The word ${W[s]} pays most attention to ${W[top]}`} style={{ marginTop: 14 }}>
        {W.map((_, i) => { if (i === s) return null; const [x, y] = pos(i), [u, v] = pos(s), same = Math.abs(y - v) < 5, up = same ? (y < 90 ? 50 : -50) : 0; return <path key={i} d={`M${u + 14} ${v + (v < 90 ? 8 : -18)}Q${(x + u) / 2 + 14} ${(y + v) / 2 + up} ${x + 14} ${y + (y < 90 ? 8 : -18)}`} fill="none" stroke="var(--ball)" strokeWidth={a[i] * 24} opacity={0.25 + a[i]} strokeLinecap="round" />; })}
        {W.map((w, i) => { const [x, y] = pos(i); return <g key={i} role="button" tabIndex={0} aria-label={`Show what ${w} looks at`} style={{ cursor: "pointer" }} onClick={() => setS(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setS(i))}><rect x={x - 22} y={y - 22} width="70" height="29" rx="7" fill={i === s ? "var(--ball)" : "var(--c)"} opacity={i === s ? 1 : 0.3 + Math.min(0.7, a[i] * 2)} /><text x={x + 13} y={y - 3} fontSize="14" textAnchor="middle" fontWeight={i === s ? 700 : 500} style={{ fill: i === s ? "#2a0b03" : a[i] > 0.25 ? "var(--on-c)" : "var(--ink)" }}>{w}</text></g>; })}
      </svg>
      <Say>“{W[s]}” looks most at “<b>{W[top]}</b>” ({pct(a[top])}). Click other words. Then switch big to small and select “it”: one word changes, and “it” now means something else.</Say>
      <Note>These weights were written by hand to show the idea. In a real model they are learned, differ in each head, and are harder to interpret.</Note>
    </>
  );
}
export function Positions({ rope = false }: { rope?: boolean }) {
  const [p, setP] = useState(5), [g, setG] = useState(3);
  if (rope) { const A = (q: number, sp: number) => -q * sp, R = 42, speeds = [0.5, 0.2, 0.06]; return (<><svg viewBox="0 0 400 130" role="img" aria-label="Clock hands rotating with position">{speeds.map((sp, i) => <g key={i} transform={`translate(${70 + i * 130} 58)`}><circle r={R + 6} fill="var(--sunk)" />{[p, p + g].map((q, j) => <line key={j} x2={Math.cos(A(q, sp)) * R} y2={Math.sin(A(q, sp)) * R} stroke={j ? "var(--a)" : "var(--ball)"} strokeWidth="5" strokeLinecap="round" />)}<text y="66" fontSize="12.5" textAnchor="middle">angle between: {((g * sp * 180) / Math.PI).toFixed(0)}°</text></g>)}</svg><Controls><Slider label="Position of the first word" value={p} min={0} max={100} set={setP} /><Slider label="Distance to the second word" value={g} min={0} max={20} set={setG} /></Controls><Say>Move the first word: both hands turn, but the angle between them stays the same. Only the distance changes it. That is how attention feels relative position.</Say></>); }
  const D = 24, N = 20, v = (q: number, d: number) => (d % 2 ? Math.cos : Math.sin)(q / 100 ** ((2 * Math.floor(d / 2)) / D));
  return (<><svg viewBox="0 0 396 226" role="img" aria-label="Heatmap: each row is a position, each column a number in its vector">{Array.from({ length: N * D }, (_, i) => <rect key={i} x={30 + (i % D) * 15} y={Math.floor(i / D) * 11} width="15.3" height="11.3" fill={viridis((v(Math.floor(i / D), i % D) + 1) / 2)} />)}<rect x="30" y={p * 11} width="361" height="11.3" fill="none" stroke="var(--ball)" strokeWidth="3" /><text x="24" y={p * 11 + 10} fontSize="12.5" textAnchor="end" fontWeight="700">{p}</text></svg><Controls><Slider label="Position in the sentence" value={p} min={0} max={N - 1} set={setP} /></Controls><Say>Each row is the “signature” of one position. Columns on the left change quickly, those on the right slowly, like the seconds and hours hands of a clock. No two rows are the same.</Say></>);
}

/* ---------- LLM engineering ---------- */
export function Quant() {
  const [b, setB] = useState(3), n = 2 ** b, f = (x: number) => Math.sin(x * 6.28) * 0.65 + Math.sin(x * 17) * 0.25, q = (v: number) => Math.round(((v + 1) / 2) * (n - 1)) / (n - 1) * 2 - 1, xs = Array.from({ length: 900 }, (_, i) => i / 899), path = (g: (v: number) => number) => xs.map((x, i) => `${i ? "L" : "M"}${10 + x * 380} ${100 - g(f(x)) * 88}`).join("");
  return (<><svg viewBox="0 0 400 200" role="img" aria-label={`A curve approximated with ${n} levels`}>{n <= 32 && Array.from({ length: n }, (_, i) => <path key={i} d={`M10 ${12 + (i / (n - 1)) * 176}H390`} stroke="var(--line)" strokeWidth=".8" />)}<path d={path((v) => v)} fill="none" stroke="var(--muted)" strokeWidth="2" strokeDasharray="4 4" /><path d={path(q)} fill="none" stroke="var(--ball)" strokeWidth="3" /></svg><Controls><Slider label="Bits for each number" value={b} min={1} max={16} set={setB} /></Controls><Say>{b} bits allow <b>{n.toLocaleString("en")}</b> different values. A model with 7 billion parameters would need <b>{((7 * b) / 8).toFixed(1)} GB</b> for its weights, compared with 28 GB at 32 bits. The dashed line is the original.</Say></>);
}
export function LoRA() {
  const [r, setR] = useState(16), full = 4096 * 4096, k = 2 * 4096 * r, w = Math.max(3, (r / 256) * 62);
  return (<><svg viewBox="0 0 400 170" role="img" aria-label="A large frozen matrix plus two thin matrices"><rect x="10" y="20" width="130" height="130" fill="var(--c)" opacity=".5" /><text x="75" y="82" textAnchor="middle" fontSize="14" fontWeight="700">W</text><text x="75" y="100" textAnchor="middle" fontSize="12">frozen</text><text x="166" y="94" fontSize="26" textAnchor="middle">+</text><rect x="195" y="20" width={w} height="130" fill="var(--ball)" /><text x={195 + w / 2} y="166" textAnchor="middle" fontSize="14" fontWeight="700">B</text><text x={195 + w + 16} y="92" fontSize="20" textAnchor="middle">×</text><rect x={195 + w + 32} y={85 - w / 2 * 0.95} width="105" height={w * 0.95} fill="var(--ball)" /><text x={195 + w + 84} y={85 - w / 2 - 8} textAnchor="middle" fontSize="14" fontWeight="700">A</text></svg><Controls><Slider label="Rank" value={r} min={1} max={256} set={setR} /></Controls><div style={{ marginTop: 16 }}><Bars rows={[["Numbers in the original matrix", full, "16,777,216"], ["Numbers you actually train", k, k.toLocaleString("en")]]} /></div><Say>You train only <b>{((k / full) * 100).toFixed(2)}%</b> of the matrix. The original stays as it was, so you can swap corrections like lenses.</Say></>);
}
export function Context() {
  const [v, setV] = useState([600, 6, 4, 1]), size = [v[0], v[1] * 350, v[2] * 500, v[3] * 900], cap = 8000, sum = size.reduce((a, b) => a + b, 0), col = [viridis(0.1), viridis(0.35), viridis(0.62), viridis(0.88)], names = ["Instructions", "Conversation", "Documents", "Tool results"], over = sum > cap - 1000;
  return (<><div className="win" role="img" aria-label={`${sum} of ${cap} tokens used`}>{size.map((s, i) => <i key={i} style={{ width: `${(s / Math.max(cap, sum)) * 100}%`, background: col[i] }} />)}</div><div className="key">{names.map((n, i) => <span key={n}><i style={{ background: col[i] }} />{n}: {size[i].toLocaleString("en")}</span>)}<span><i style={{ background: "var(--sunk)", outline: "1px solid var(--muted)" }} />Free: {Math.max(0, cap - sum).toLocaleString("en")}</span></div><Controls><Slider label="Instructions (tokens)" value={v[0]} min={100} max={2000} step={100} set={(x) => setV([x, v[1], v[2], v[3]])} /><Slider label="Messages in the chat" value={v[1]} min={0} max={30} set={(x) => setV([v[0], x, v[2], v[3]])} /><Slider label="Document pieces" value={v[2]} min={0} max={16} set={(x) => setV([v[0], v[1], x, v[3]])} /><Slider label="Tool results" value={v[3]} min={0} max={8} set={(x) => setV([v[0], v[1], v[2], x])} /></Controls><Say>{sum > cap ? <b>Too much: the request doesn&apos;t fit. Remove documents or summarise the conversation.</b> : over ? <b>It fits, but there is little room left for the answer.</b> : "Everything fits, with room for the answer."} What isn&apos;t in this bar doesn&apos;t exist for the model.</Say><Note>A small 8,000-token window, to make the limit visible. Many current models have much larger ones.</Note></>);
}
const docs: [string, number, number][] = [["Returns are accepted within 30 days", 0.95, 0.12], ["Refunds reach your card in 5 days", 0.86, 0.35], ["Standard shipping takes 3 days", 0.35, 0.92], ["We ship to all of Europe", 0.15, 0.95], ["The shop opens Monday to Friday", -0.8, 0.45], ["Our phone number is on the website", -0.9, 0.12]];
const asks: [string, number, number, string][] = [["Can I send it back?", 0.97, 0.2, "Yes, within 30 days."], ["When will it arrive?", 0.3, 0.94, "Standard shipping takes 3 days."], ["Are you open on Saturday?", -0.83, 0.4, "No. The shop opens Monday to Friday."]];
export function RAG() {
  const [q, setQ] = useState(0), [k, setK] = useState(2), [, x, y, ans] = asks[q], cos = (a: number, b: number) => (a * x + b * y) / Math.hypot(a, b) / Math.hypot(x, y), rank = docs.map((d) => ({ d, s: cos(d[1], d[2]) })).sort((a, b) => b.s - a.s);
  return (<><Controls>{asks.map((a, i) => <button key={a[0]} className="tok" aria-pressed={i === q} onClick={() => setQ(i)}>{a[0]}</button>)}</Controls><div className="cols" style={{ marginTop: 14 }}><svg viewBox="-160 -145 320 175" role="img" aria-label="Map of meaning: the question and the documents as points"><path d="M-150 0H150M0 12V-140" stroke="var(--line)" />{rank.map(({ d }, i) => <g key={d[0]}>{i < k && <line x1={x * 130} y1={-y * 130} x2={d[1] * 130} y2={-d[2] * 130} stroke="var(--ball)" strokeWidth="2.5" />}<circle cx={d[1] * 130} cy={-d[2] * 130} r="7" fill={i < k ? "var(--c-ink)" : "var(--line)"} stroke="var(--ink)" /></g>)}<path d={`M${x * 130} ${-y * 130 - 10}l9 17h-18z`} fill="var(--ball)" stroke="var(--ink)" /><text x="0" y="26" fontSize="12.5" textAnchor="middle">Triangle: your question. Circles: documents.</text></svg><Bars max={1} rows={rank.slice(0, 4).map(({ d, s }, i) => [`${i < k ? "Used: " : ""}${d[0]}`, s, f2(s)])} /></div><Controls><Slider label="Documents passed to the model" value={k} min={1} max={4} set={setK} /></Controls><Say>Answer built from the first {k === 1 ? "document" : `${k} documents`}: <b>{ans}</b> {k > 2 && "Notice the extra documents: they cost tokens and may distract."}</Say><Note>The positions are invented and have two dimensions. Real embeddings have hundreds or thousands.</Note></>);
}
export function Agent() {
  const [n, setN] = useState(3), [broken, setB] = useState(false);
  const steps: [string, string][] = [["", "You: What should I wear in Rome tomorrow?"], ["", "Thinks: I need tomorrow's forecast."], ["act", 'get_weather(city="Rome", day="tomorrow")'], ...(broken ? ([["bad", "Tool: Error. The day must be written as a date, for example 2026-05-14."], ["", "Thinks: the error tells me how to fix it."], ["act", 'get_weather(city="Rome", day="2026-05-14")']] as [string, string][]) : []), ["", "Tool: 14 to 19 °C, rain in the afternoon"], ["", "Thinks: I have what I need."], ["fin", "Agent: A light jacket and an umbrella. It will rain in the afternoon."]];
  return (<><ol className="trace" aria-live="polite">{steps.slice(0, n).map(([c, t], i) => <li key={i} className={c}>{t}</li>)}</ol><Controls><Btn on={() => setN(n + 1)} off={n >= steps.length}>Next step</Btn><Btn on={() => setN(1)}>Start again</Btn><button className="tok" aria-pressed={broken} onClick={() => { setB(!broken); setN(1); }}>Make the tool fail: {broken ? "on" : "off"}</button></Controls><Say>The model only writes the request. Your program runs the tool and returns the result. The cycle repeats until the agent can answer.</Say></>);
}

/* ---------- Reinforcement learning ---------- */
const S = 5, goal = 4, pits = [7, 13, 16], moves = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export function GridQ({ plan = false }: { plan?: boolean }) {
  const blank = () => Array.from({ length: 25 }, () => [0, 0, 0, 0]), [Q, setQ] = useState(blank), [n, setN] = useState(0), [g, setG] = useState(0.9), [path, setPath] = useState<number[]>([]), r = useRef(rng(8));
  const go = (s: number, a: number): [number, number, boolean] => { const x = (s % S) + moves[a][0], y = Math.floor(s / S) + moves[a][1], t = x < 0 || y < 0 || x >= S || y >= S ? s : y * S + x; return t === goal ? [t, 1, true] : pits.includes(t) ? [t, -1, true] : [t, 0, false]; };
  const learn = (times: number) => {
    const q = Q.map((v) => [...v]); let p: number[] = [];
    for (let e = 0; e < times; e++) {
      if (plan) { const old = q.map((v) => Math.max(...v)); for (let s = 0; s < 25; s++) if (s !== goal && !pits.includes(s)) for (let a = 0; a < 4; a++) { const [t, w, end] = go(s, a); q[s][a] = w + (end ? 0 : g * old[t]); } continue; }
      let s = 20; p = [s];
      for (let i = 0; i < 60; i++) { const m = Math.max(...q[s]), best = q[s].map((v, j) => (v === m ? j : -1)).filter((j) => j >= 0), a = r.current() < 0.2 ? Math.floor(r.current() * 4) : best[Math.floor(r.current() * best.length)], [t, w, end] = go(s, a); q[s][a] += 0.5 * (w + (end ? 0 : g * Math.max(...q[t])) - q[s][a]); s = t; p.push(s); if (end) break; }
    }
    setQ(q); setN(n + times); setPath(p);
  };
  const reset = () => { setQ(blank()); setN(0); setPath([]); }, C = 46;
  useEffect(() => { learn(plan ? 10 : 150); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (<><div className="cols"><svg viewBox="0 0 230 230" role="img" aria-label="Five by five grid with a goal and three holes" >{Q.map((q, s) => { const x = (s % S) * C, y = Math.floor(s / S) * C, m = Math.max(...q), a = q.indexOf(m), pit = pits.includes(s), end = s === goal, shown = m > 0.005; return <g key={s}><rect x={x + 1} y={y + 1} width={C - 2} height={C - 2} rx="5" fill={pit ? "var(--sunk)" : end ? "var(--ball)" : shown ? viridis(0.15 + m * 0.8) : "var(--sunk)"} />{end && <><path d={`M${x + 16} ${y + 31}V${y + 8}L${x + 33} ${y + 14}L${x + 16} ${y + 20}`} fill="#2a0b03" stroke="#2a0b03" strokeWidth="2" strokeLinejoin="round" /><text x={x + 23} y={y + 41} fontSize="9.5" textAnchor="middle" fontWeight="700" style={{ fill: "#2a0b03" }}>goal</text></>}{pit && <><ellipse cx={x + 23} cy={y + 20} rx="16" ry="9" fill="#10262b" /><text x={x + 23} y={y + 41} fontSize="9.5" textAnchor="middle">hole</text></>}{shown && !pit && !end && <><path d="M0 -9L6 2H2V8H-2V2H-6Z" transform={`translate(${x + 23} ${y + 16}) rotate(${a * 90})`} fill={m > 0.45 ? "#0c2227" : "#fff"} /><text x={x + 23} y={y + 41} fontSize="11.5" textAnchor="middle" style={{ fill: m > 0.45 ? "#0c2227" : "#fff" }}>{f2(m)}</text></>}</g>; })}{path.length > 1 && <path d={path.map((s, i) => `${i ? "L" : "M"}${(s % S) * C + 7} ${Math.floor(s / S) * C + 6}`).join("")} fill="none" stroke="#fff" strokeWidth="4.5" strokeDasharray="0.1 8" strokeLinecap="round" />}<circle cx="8" cy={4 * C + 8} r="5" fill="var(--ball)" stroke="#fff" strokeWidth="2" /></svg>
    <div><Say>{plan ? "The rules are known, so nobody needs to move. Each round passes the value of the goal back by one square." : "The robot starts at the circle, bottom left, and knew nothing at first. It tries, falls, and remembers. The line is its latest attempt. Press “Forget everything” to watch it learn from zero."}</Say><Controls>{plan ? <><Btn on={() => learn(1)}>Calculate one round</Btn><Btn on={() => learn(10)}>10 rounds</Btn></> : <><Btn on={() => learn(1)}>One attempt</Btn><Btn on={() => learn(100)}>100 attempts</Btn></>}<Btn on={reset}>Forget everything</Btn></Controls><Controls><Slider label="How much the future counts (γ)" value={g} min={0.5} max={0.99} step={0.01} set={(v) => { setG(v); reset(); }} show={f2} /></Controls><Say>{plan ? "Rounds" : "Attempts"}: <b>{n}</b>. The number in each square is the value of being there. Arrows show the best move found so far.</Say></div></div></>);
}
export function Bandit() {
  const real = [0.35, 0.55, 0.7], blank = { n: [0, 0, 0], w: [0, 0, 0] }, [s, setS] = useState({ n: [6, 5, 4], w: [2, 3, 3] }), [e, setE] = useState(0.1), tot = s.n.reduce((a, b) => a + b, 0), win = s.w.reduce((a, b) => a + b, 0);
  const pull = (k: number, arm?: number) => { const n = [...s.n], w = [...s.w]; for (let i = 0; i < k; i++) { const m = n.map((c, j) => (c ? w[j] / c : 0)), best = m.indexOf(Math.max(...m)), a = arm ?? (Math.random() < e ? Math.floor(Math.random() * 3) : best); n[a]++; if (Math.random() < real[a]) w[a]++; } setS({ n, w }); };
  return (<><div className="cols">{["Restaurant A", "Restaurant B", "Restaurant C"].map((l, i) => <div key={l} className="plate"><svg viewBox="0 0 160 124" role="img" aria-label={`${l}: ${s.w[i]} good dinners of ${s.n[i]}`}><circle cx="80" cy="62" r="50" fill="var(--sunk)" /><circle cx="80" cy="62" r="42" fill="var(--surface)" /><circle cx="80" cy="62" r="46" fill="none" stroke="var(--ball)" strokeWidth="8" strokeDasharray={`${s.n[i] ? (s.w[i] / s.n[i]) * 289 : 0} 289`} transform="rotate(-90 80 62)" style={{ transition: "stroke-dasharray .4s" }} /><path d="M12 22V44Q12 50 17 50V102M22 22V44Q22 50 17 50M17 22V44M145 102V22Q135 34 138 60H145" fill="none" stroke="var(--muted)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><text x="80" y="66" fontSize="22" fontWeight="700" textAnchor="middle">{s.n[i] ? pct(s.w[i] / s.n[i]) : "?"}</text><text x="80" y="82" fontSize="10.5" textAnchor="middle">{s.n[i] ? `${s.w[i]} of ${s.n[i]} good` : "never tried"}</text></svg><button className="btn small quiet" onClick={() => pull(1, i)}>Try {l}</button></div>)}</div><Controls><Slider label="Dinners spent exploring at random (ε)" value={e} min={0} max={1} step={0.05} set={setE} show={pct} /><Btn on={() => pull(100)}>Let the agent choose 100 times</Btn><Btn on={() => setS(blank)}>Start again</Btn></Controls><Say>{tot ? <>Good dinners: <b>{pct(win / tot)}</b> of {tot}. </> : ""}Press “Start again”, set exploration to 0% and let it choose: it stays with the first restaurant and never discovers the best. {tot > 150 && <>The real chances are 35%, 55% and 70%.</>}</Say></>);
}
