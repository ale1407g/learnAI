/** @jsxImportSource @/lib/translatable */
"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Bars, Btn, Controls, Note, Say, Seg, Slider, f2, gauss, pct, rng } from "./ui";

/* ---------- Classifier playground: draw examples, watch the machine find a border ---------- */
type P = { x: number; y: number; c: 0 | 1 };
type Model = (x: number, y: number) => number;
const sig = (z: number) => 1 / (1 + Math.exp(-z));
const presets = ["Two groups", "Circle", "XOR"] as const;
function makePoints(kind: (typeof presets)[number], seed = 4): P[] {
  const r = rng(seed), out: P[] = [];
  for (let i = 0; i < 44; i++) {
    const c = (i % 2) as 0 | 1;
    if (kind === "Two groups") out.push({ x: (c ? 0.67 : 0.33) + gauss(r) * 0.11, y: (c ? 0.62 : 0.4) + gauss(r) * 0.13, c });
    if (kind === "Circle") { const a = r() * 6.28, d = c ? 0.33 + r() * 0.12 : r() * 0.2; out.push({ x: 0.5 + d * Math.cos(a), y: 0.5 + d * Math.sin(a), c }); }
    if (kind === "XOR") { const a = r(), b = r(); out.push({ x: 0.06 + a * 0.88, y: 0.06 + b * 0.88, c: a > 0.5 === b > 0.5 ? 0 : 1 }); }
  }
  return out.map((p) => ({ ...p, x: Math.min(0.97, Math.max(0.03, p.x)), y: Math.min(0.97, Math.max(0.03, p.y)) }));
}
type Row = { x: number; y: number; t: number };
function growTree(rows: Row[], depth: number, pick?: () => boolean): Model {
  const mean = rows.reduce((s, r) => s + r.t, 0) / (rows.length || 1);
  if (!depth || rows.length < 2 || rows.every((r) => r.t === rows[0].t)) return () => mean;
  let best: { e: number; f: "x" | "y"; at: number } | null = null;
  const err = (a: Row[]) => { const m = a.reduce((s, r) => s + r.t, 0) / a.length; return a.reduce((s, r) => s + (r.t - m) ** 2, 0); };
  for (const f of pick ? [pick() ? "x" : "y"] as const : (["x", "y"] as const)) {
    const v = [...new Set(rows.map((r) => r[f]))].sort((a, b) => a - b);
    for (let i = 1; i < v.length; i++) {
      const at = (v[i] + v[i - 1]) / 2, e = err(rows.filter((r) => r[f] <= at)) + err(rows.filter((r) => r[f] > at));
      if (!best || e < best.e) best = { e, f, at };
    }
  }
  if (!best) return () => mean;
  const { f, at } = best, L = growTree(rows.filter((r) => r[f] <= at), depth - 1, pick), R = growTree(rows.filter((r) => r[f] > at), depth - 1, pick);
  return (x, y) => ((f === "x" ? x : y) <= at ? L : R)(x, y);
}
const kinds = {
  knn: ["Neighbours that vote (k)", 1, 25, 5, 2], logistic: ["Training steps", 0, 600, 300, 20], svm: ["Training steps", 0, 2000, 1500, 100], bayes: null,
  tree: ["Depth of the tree", 1, 8, 2, 1], forest: ["Number of trees", 1, 60, 30, 1], boost: ["Number of trees, one after another", 0, 60, 10, 1], net: ["Hidden neurons", 1, 10, 6, 1],
} as const;
export type Kind = keyof typeof kinds;
function train(kind: Kind, pts: P[], k: number): Model {
  const n0 = pts.filter((p) => !p.c).length, n1 = pts.length - n0;
  if (!n0 || !n1) return () => (n1 ? 1 : n0 ? 0 : 0.5);
  const rows = pts.map((p) => ({ x: p.x, y: p.y, t: p.c as number })), r = rng(7);
  if (kind === "knn") return (x, y) => { const near = pts.map((p) => [(p.x - x) ** 2 + (p.y - y) ** 2, p.c]).sort((a, b) => a[0] - b[0]).slice(0, k); return near.reduce((s, p) => s + p[1], 0) / near.length; };
  if (kind === "bayes") {
    const fit = (c: number) => { const q = pts.filter((p) => p.c === c), m = (f: "x" | "y") => q.reduce((s, p) => s + p[f], 0) / q.length, v = (f: "x" | "y", mu: number) => q.reduce((s, p) => s + (p[f] - mu) ** 2, 0) / q.length + 1e-3; const mx = m("x"), my = m("y"), vx = v("x", mx), vy = v("y", my); return (x: number, y: number) => Math.log(q.length) - Math.log(vx * vy) / 2 - (x - mx) ** 2 / 2 / vx - (y - my) ** 2 / 2 / vy; };
    const a = fit(0), b = fit(1); return (x, y) => sig(b(x, y) - a(x, y));
  }
  if (kind === "tree") return growTree(rows, k);
  if (kind === "forest") { const ts = Array.from({ length: k }, () => growTree(rows.map(() => rows[Math.floor(r() * rows.length)]), 6, () => r() > 0.5)); return (x, y) => ts.reduce((s, t) => s + t(x, y), 0) / k; }
  if (kind === "boost") {
    const base = Math.log(n1 / n0), ts: Model[] = [], z = rows.map(() => base);
    for (let i = 0; i < k; i++) { const t = growTree(rows.map((q, j) => ({ ...q, t: q.t - sig(z[j]) })), 2); ts.push(t); rows.forEach((q, j) => (z[j] += 1.5 * t(q.x, q.y))); }
    return (x, y) => sig(ts.reduce((s, t) => s + 1.5 * t(x, y), base));
  }
  if (kind === "net") {
    const g = () => gauss(r), W = Array.from({ length: k }, () => [g() * 3, g() * 3, g() * 1.5]), V = W.map(() => g() * 0.5); let b = 0;
    const vW = W.map(() => [0, 0, 0]), vV = V.map(() => 0); let vb = 0;
    const N = rows.length, f = (x: number, y: number) => W.map((w) => Math.tanh(w[0] * (x - 0.5) * 4 + w[1] * (y - 0.5) * 4 + w[2]));
    for (let s = 0; s < 1200; s++) {
      const gW = W.map(() => [0, 0, 0]), gV = V.map(() => 0); let gb = 0;
      for (const q of rows) { const h = f(q.x, q.y), d = (sig(h.reduce((t, v, i) => t + v * V[i], b)) - q.t) / N; gb += d; h.forEach((v, i) => { gV[i] += d * v; const u = d * V[i] * (1 - v * v); gW[i][0] += u * (q.x - 0.5) * 4; gW[i][1] += u * (q.y - 0.5) * 4; gW[i][2] += u; }); }
      const lr = 0.3, m = 0.9; vb = m * vb + gb; b -= lr * vb;
      V.forEach((_, i) => { vV[i] = m * vV[i] + gV[i]; V[i] -= lr * vV[i]; gW[i].forEach((u, j) => { vW[i][j] = m * vW[i][j] + u; W[i][j] -= lr * vW[i][j]; }); });
    }
    return (x, y) => sig(f(x, y).reduce((t, v, i) => t + v * V[i], b));
  }
  let w = [0, 0, 0]; // straight-line models: logistic regression and SVM
  for (let s = 0; s < k; s++) {
    const g = [0, 0, 0];
    for (const p of pts) { const u = (p.x - 0.5) * 4, v = (p.y - 0.5) * 4, z = w[0] * u + w[1] * v + w[2], t = p.c ? 1 : -1; const d = kind === "svm" ? (t * z < 1 ? -t : 0) : sig(z) - p.c; g[0] += d * u; g[1] += d * v; g[2] += d; }
    const lr = kind === "svm" ? 0.05 : 0.15; w = w.map((a, i) => a - lr * (g[i] / pts.length + (kind === "svm" && i < 2 ? 0.02 * a : 0)));
  }
  return (x, y) => { const z = w[0] * (x - 0.5) * 4 + w[1] * (y - 0.5) * 4 + w[2]; return kind === "svm" ? 0.5 + Math.max(-1, Math.min(1, z)) * 0.5 : sig(z); };
}
/** The model's decisions painted as a smooth map behind the examples. */
function Decisions({ model }: { model: Model }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const N = 144, g = ref.current!.getContext("2d")!, im = g.createImageData(N, N);
    for (let i = 0; i < N * N; i++) { const v = model(((i % N) + 0.5) / N, (Math.floor(i / N) + 0.5) / N), s = Math.min(1, Math.abs(v - 0.5) * 2), c = v > 0.5 ? [53, 183, 121] : [74, 103, 181]; for (let j = 0; j < 3; j++) im.data[i * 4 + j] = 250 + (c[j] - 250) * (0.14 + s * 0.6); im.data[i * 4 + 3] = 255; }
    g.putImageData(im, 0, 0);
  }, [model]);
  return <canvas ref={ref} width={144} height={144} aria-hidden="true" />;
}
export function Playground({ kind, start = "Two groups", say }: { kind: Kind; start?: (typeof presets)[number]; say: string }) {
  const s = kinds[kind], [pts, setPts] = useState(() => makePoints(start)), [k, setK] = useState<number>(s ? s[3] : 0), [c, setC] = useState<"Blue circles" | "Green squares">("Green squares"), [set, setSet] = useState<(typeof presets)[number] | null>(start);
  const model = useMemo(() => train(kind, pts, k), [kind, pts, k]);
  const right = pts.filter((p) => (model(p.x, p.y) > 0.5 ? 1 : 0) === p.c).length;
  return (
    <>
      <div className="cols">
        <div className="map"><Decisions model={model} /><svg viewBox="0 0 360 360" role="img" aria-label={`Map of the model's decisions. It gets ${right} of ${pts.length} examples right.`} style={{ cursor: "copy" }}
          onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); setPts([...pts, { x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height, c: c === "Green squares" ? 1 : 0 }]); }}>
          {pts.map((p, i) => p.c ? <rect key={i} x={p.x * 360 - 5.5} y={p.y * 360 - 5.5} width="11" height="11" fill="#0e6b40" stroke="#fff" strokeWidth="1.8" /> : <circle key={i} cx={p.x * 360} cy={p.y * 360} r="6" fill="#243a7a" stroke="#fff" strokeWidth="1.8" />)}
        </svg></div>
        <div>
          <Say>{say}</Say>
          <Say>The model gets <b>{right} of {pts.length}</b> examples right. Click the map to add your own.</Say>
          <div style={{ marginTop: 14 }}><Seg label="What a click adds" options={["Blue circles", "Green squares"] as const} value={c} set={setC} /></div>
          {s && <Controls><Slider label={s[0]} value={k} min={s[1]} max={s[2]} step={s[4]} set={setK} /></Controls>}
          <Controls><Seg label="Examples" options={presets} value={set as (typeof presets)[number]} set={(p) => { setPts(makePoints(p)); setSet(p); }} /><Btn on={() => { setPts([]); setSet(null); }}>Clear</Btn></Controls>
        </div>
      </div>
    </>
  );
}

/* ---------- Curve fitting: overfitting and regularisation ---------- */
function solve(A: number[][], b: number[]) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]]; for (let j = i + 1; j < n; j++) { const f = M[j][i] / M[i][i]; for (let q = i; q <= n; q++) M[j][q] -= f * M[i][q]; } }
  const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) x[i] = (M[i][n] - M[i].slice(i + 1, n).reduce((s, v, j) => s + v * x[i + 1 + j], 0)) / M[i][i]; return x as number[];
}
const truth = (x: number) => Math.sin(x * 2.6) * 0.6 + x * 0.25;
const cloud = (seed: number, n: number) => { const r = rng(seed); return Array.from({ length: n }, (_, i) => { const x = -0.96 + (1.92 * i) / (n - 1) + (r() - 0.5) * 0.06; return [x, truth(x) + gauss(r) * 0.2]; }); };
export function Fit({ linear = false, reg = true, resample = false }: { linear?: boolean; reg?: boolean; resample?: boolean }) {
  const [deg, setDeg] = useState(linear ? 1 : resample ? 9 : 10), [lam, setLam] = useState(-6), [seed, setSeed] = useState(25);
  const tr = useMemo(() => cloud(seed, 13), [seed]), te = useMemo(() => cloud(91, 30), []);
  const w = useMemo(() => { const F = tr.map(([x]) => Array.from({ length: deg + 1 }, (_, d) => x ** d)), l = 10 ** lam; return solve(Array.from({ length: deg + 1 }, (_, i) => Array.from({ length: deg + 1 }, (_, j) => F.reduce((s, r) => s + r[i] * r[j], 0) + (i === j ? (i ? l : 1e-9) : 0))), F[0].map((_, i) => F.reduce((s, r, q) => s + r[i] * tr[q][1], 0))); }, [tr, deg, lam]);
  const f = (x: number) => w.reduce((s, a, d) => s + a * x ** d, 0), mse = (d: number[][]) => d.reduce((s, [x, y]) => s + (f(x) - y) ** 2, 0) / d.length;
  const X = (x: number) => 200 + x * 190, Y = (y: number) => 125 - Math.max(-3, Math.min(3, y)) * 88, a = mse(tr), b = mse(te);
  const line = (g: (x: number) => number) => Array.from({ length: 161 }, (_, i) => -1 + i / 80).map((x, i) => `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(g(x)).toFixed(1)}`).join("");
  return (
    <>
      <svg viewBox="0 0 400 250" role="img" aria-label={`A curve of degree ${deg} fitted to 13 points`}>
        <path d={line(truth)} fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 5" />
        {te.map(([x, y], i) => <circle key={i} cx={X(x)} cy={Y(y)} r="3" fill="none" stroke="var(--muted)" />)}
        {tr.map(([x, y], i) => <line key={i} x1={X(x)} x2={X(x)} y1={Y(y)} y2={Y(f(x))} stroke="var(--ball)" strokeWidth="1.5" />)}
        <path d={line(f)} fill="none" stroke="var(--c-ink)" strokeWidth="3" />
        {tr.map(([x, y], i) => <circle key={i} cx={X(x)} cy={Y(y)} r="5" fill="var(--ball)" stroke="var(--surface)" strokeWidth="1.5" />)}
      </svg>
      <ul className="legend"><li><i className="dot" style={{ background: "var(--ball)" }} />learned from</li><li><i className="dot" style={{ border: "1.5px solid var(--muted)" }} />new points</li><li><i style={{ background: "var(--c-ink)", height: 3 }} />the model</li><li><i style={{ borderTop: "2px dashed var(--muted)" }} />true pattern</li></ul>
      <Controls><Slider label="Flexibility of the curve (degree)" value={deg} min={1} max={11} set={setDeg} />{reg && <Slider label="Regularisation λ" value={lam} min={-6} max={1} step={0.5} set={setLam} show={(v) => (v <= -6 ? "almost none" : `10^${v}`.replace("-", "−"))} />}{resample && <Btn on={() => setSeed(seed + 1)}>Draw a new training set</Btn>}</Controls>
      <div className="pad"><Bars max={0.4} rows={[["Error on the points it learned from (filled)", a, f2(a)], ["Error on new points (empty)", b, f2(b)]]} /></div>
      <Say>{resample ? "Keep the degree and draw new training sets. A stiff line hardly moves but is always wrong in the same way: bias. A flexible curve changes wildly each time: variance." : deg < 3 ? "The curve is too stiff to follow the pattern, so it does badly on both sets. This is underfitting." : b > a * 4 && b > 0.09 ? "It follows the training points almost perfectly and fails on new ones. This is overfitting: it learned the noise." : "The curve is close to the dashed line, which is the true pattern. Both errors are low."}</Say>
    </>
  );
}

/* ---------- Vectors and matrices ---------- */
export function Vectors() {
  const [a, setA] = useState(30), [b, setB] = useState(75), [la, setLa] = useState(3), t = Math.PI / 180;
  const A = [la * Math.cos(a * t), la * Math.sin(a * t)], B = [3 * Math.cos(b * t), 3 * Math.sin(b * t)], dot = A[0] * B[0] + A[1] * B[1], cos = Math.cos((a - b) * t), k = 32;
  const Arrow = ({ v, c, n }: { v: number[]; c: string; n: string }) => <><line x2={v[0] * k} y2={-v[1] * k} stroke={c} strokeWidth="5" strokeLinecap="round" /><path d="M4 0L-12 -8V8Z" fill={c} transform={`translate(${v[0] * k} ${-v[1] * k}) rotate(${(-Math.atan2(v[1], v[0]) * 180) / Math.PI})`} /><text x={v[0] * k * 1.16 - 4} y={-v[1] * k * 1.16 + 5} fontWeight="700" fontSize="16">{n}</text></>;
  return (
    <div className="cols">
      <svg viewBox="-160 -160 320 320" role="img" aria-label="Two arrows starting from the same point">
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * k} -150V150M-150 ${i * k}H150`} stroke="var(--line)" strokeWidth={i ? 0.7 : 1.6} />)}
        <circle r={k} fill="none" stroke="var(--c-ink)" strokeDasharray="3 4" /><Arrow v={A} c="var(--ball)" n="a" /><Arrow v={B} c="var(--a)" n="b" />
      </svg>
      <div>
        <Controls><Slider label="Direction of a" value={a} min={0} max={360} set={setA} show={(v) => `${v}°`} /><Slider label="Direction of b" value={b} min={0} max={360} set={setB} show={(v) => `${v}°`} /><Slider label="Length of a" value={la} min={0.5} max={4} step={0.5} set={setLa} /></Controls>
        <Say>a = [{f2(A[0])}, {f2(A[1])}], length <b>{f2(la)}</b><br />Dot product a·b = <b>{f2(dot)}</b><br />Cosine similarity = <b>{f2(cos)}</b></Say>
        <Say>{cos > 0.9 ? "They point almost the same way: very similar." : Math.abs(cos) < 0.1 ? "They are at a right angle: unrelated." : cos < -0.9 ? "They point in opposite directions." : "Turn one arrow to see similarity change."} Changing the length of a changes the dot product but not the cosine.</Say>
      </div>
    </div>
  );
}
export function Matrix({ eigen = false }: { eigen?: boolean }) {
  const [m, setM] = useState(eigen ? [2, 1, 1, 2] : [1, 0.5, 0, 1.5]), [a, b, c, d] = m, k = 34, det = a * d - b * c, tr = a + d, disc = tr * tr / 4 - det;
  const T = (x: number, y: number) => `${((a * x + b * y) * k).toFixed(1)} ${(-(c * x + d * y) * k).toFixed(1)}`;
  const lam = disc >= 0 ? [tr / 2 + Math.sqrt(disc), tr / 2 - Math.sqrt(disc)] : [];
  const vec = (l: number): [number, number] => { const v: [number, number] = Math.abs(b) > 1e-6 ? [b, l - a] : Math.abs(c) > 1e-6 ? [l - d, c] : Math.abs(l - a) < 1e-6 && !(Math.abs(a - d) < 1e-6 && l === lam[1]) ? [1, 0] : [0, 1], n = Math.hypot(...v) || 1; return [v[0] / n, v[1] / n]; };
  return (
    <div className="cols">
      <svg viewBox="-150 -150 300 300" role="img" aria-label={`Grid transformed by a matrix with determinant ${f2(det)}`}>
        {Array.from({ length: 33 }, (_, i) => i - 16).map((i) => <g key={i}><path d={`M${i * k} -150V150M-150 ${i * k}H150`} stroke="var(--line)" strokeWidth=".7" /><path d={`M${T(i, -16)}L${T(i, 16)}M${T(-16, i)}L${T(16, i)}`} stroke="var(--c-ink)" opacity=".55" strokeWidth={i ? 1 : 2} /></g>)}
        <path d={`M0 0L${T(1, 0)}L${T(1, 1)}L${T(0, 1)}Z`} fill="var(--ball)" opacity=".75" />
        {eigen && lam.map((l, i) => { const v = vec(l); return <g key={i}><line x1={-v[0] * 150} y1={v[1] * 150} x2={v[0] * 150} y2={-v[1] * 150} stroke="var(--a)" strokeWidth="2.5" strokeDasharray="6 5" /><line x2={v[0] * l * k} y2={-v[1] * l * k} stroke="var(--a)" strokeWidth="6" strokeLinecap="round" /></g>; })}
      </svg>
      <div>
        <Controls>{["a", "b", "c", "d"].map((n, i) => <Slider key={n} label={["Row 1, column 1", "Row 1, column 2", "Row 2, column 1", "Row 2, column 2"][i]} value={m[i]} min={-2} max={3} step={0.25} set={(v) => setM(m.map((o, j) => (j === i ? v : o)))} />)}</Controls>
        <Say>The orange shape was a square with area 1. Now its area is <b>{f2(Math.abs(det))}</b>, so the determinant is <b>{f2(det)}</b>. {Math.abs(det) < 0.01 ? "Everything is flattened: no inverse exists." : det < 0 ? "Negative means the space was also mirrored." : ""}</Say>
        {eigen && <Say>{lam.length ? <>Along the dashed lines vectors keep their direction and are only stretched, by <b>{f2(lam[0])}</b> and <b>{f2(lam[1])}</b>: the eigenvalues.</> : "This matrix rotates everything, so no real direction stays still."}</Say>}
      </div>
    </div>
  );
}
export function Axis() {
  const pts = useMemo(() => { const r = rng(5); return Array.from({ length: 50 }, () => { const u = gauss(r) * 52, v = gauss(r) * 15; return [u * 0.85 - v * 0.52, -(u * 0.52 + v * 0.85)]; }); }, []);
  const [g, setG] = useState(65), t = (g * Math.PI) / 180, d = [Math.cos(t), -Math.sin(t)];
  const sp = (q: number[]) => pts.reduce((s, p) => s + (p[0] * q[0] + p[1] * q[1]) ** 2, 0), total = pts.reduce((s, p) => s + p[0] ** 2 + p[1] ** 2, 0), keep = sp(d) / total;
  return (
    <>
      <svg viewBox="-190 -120 380 240" role="img" aria-label="Points projected on a line you can rotate">
        <line x1={-d[0] * 185} y1={-d[1] * 185} x2={d[0] * 185} y2={d[1] * 185} stroke="var(--c-ink)" strokeWidth="2.5" />
        {pts.map((p, i) => { const q = p[0] * d[0] + p[1] * d[1]; return <g key={i}><line x1={p[0]} y1={p[1]} x2={q * d[0]} y2={q * d[1]} stroke="var(--line)" /><circle cx={p[0]} cy={p[1]} r="3.6" fill="var(--a)" /><circle cx={q * d[0]} cy={q * d[1]} r="3.4" fill="var(--ball)" /></g>; })}
      </svg>
      <Controls><Slider label="Angle of the line" value={g} min={0} max={180} set={setG} show={(v) => `${v}°`} /></Controls>
      <Say>Each blue point becomes an orange point on the line: two numbers become one. This line keeps <b>{pct(keep)}</b> of the spread. {keep > 0.91 ? "This is the first principal direction, the one PCA finds." : "Turn the line until the orange points are as spread out as possible."}</Say>
    </>
  );
}

/* ---------- Probability ---------- */
export function Tangent() {
  const [x, setX] = useState(3), [h, setH] = useState(1.5), X = (v: number) => 200 + v * 42, Y = (v: number) => 225 - v * 12, s = ((x + h) ** 2 - x ** 2) / h;
  return (
    <>
      <svg viewBox="0 0 400 250" role="img" aria-label="The curve x squared with a line that touches it">
        <path d="M10 225H390M200 10V245" stroke="var(--line)" /><path d={Array.from({ length: 85 }, (_, i) => -4.2 + i / 10).map((v, i) => `${i ? "L" : "M"}${X(v)} ${Y(v * v)}`).join("")} fill="none" stroke="var(--c-ink)" strokeWidth="3" />
        <line x1={X(x - 5)} y1={Y(x * x - 5 * s)} x2={X(x + 5)} y2={Y(x * x + 5 * s)} stroke="var(--ball)" strokeWidth="2.5" />
        <path d={`M${X(x)} ${Y(x * x)}H${X(x + h)}V${Y((x + h) ** 2)}`} fill="none" stroke="var(--a)" strokeWidth="2" strokeDasharray="4 3" /><circle cx={X(x)} cy={Y(x * x)} r="6" fill="var(--ball)" /><circle cx={X(x + h)} cy={Y((x + h) ** 2)} r="5" fill="var(--a)" />
      </svg>
      <Controls><Slider label="Position x" value={x} min={-3.5} max={3.5} step={0.1} set={setX} show={(v) => v.toFixed(1)} /><Slider label="Distance h between the points" value={h} min={0.01} max={1.5} step={0.01} set={setH} show={f2} /></Controls>
      <Say>Slope between the two points: <b>{f2(s)}</b>. The derivative of x² here is 2x = <b>{f2(2 * x)}</b>. Make h small and the two numbers meet.</Say>
    </>
  );
}
export function Dist() {
  const [k, setK] = useState<"Normal" | "Binomial" | "Uniform">("Normal"), [m, setM] = useState(0), [s, setS] = useState(1), [n, setN] = useState(10), [p, setP] = useState(0.5);
  const C = (a: number, b: number) => { let r = 1; for (let i = 1; i <= b; i++) r = (r * (a - b + i)) / i; return r; };
  const bars = k === "Normal" ? Array.from({ length: 49 }, (_, i) => { const x = -6 + i / 4; return { x, y: Math.exp(-((x - m) ** 2) / 2 / s / s) / s / 2.507, in: Math.abs(x - m) <= s }; }) : k === "Binomial" ? Array.from({ length: n + 1 }, (_, i) => ({ x: i, y: C(n, i) * p ** i * (1 - p) ** (n - i), in: false })) : Array.from({ length: 6 }, (_, i) => ({ x: i + 1, y: 1 / 6, in: false }));
  const top = k === "Normal" ? Math.max(0.42, 0.42 / s) : Math.max(...bars.map((b) => b.y)) * 1.1, w = 380 / bars.length;
  return (
    <>
      <Seg label="Distribution" options={["Normal", "Binomial", "Uniform"] as const} value={k} set={setK} />
      <svg viewBox="0 0 400 220" role="img" aria-label={`${k} distribution`} style={{ marginTop: 14 }}>
        {bars.map((b, i) => <rect key={i} x={10 + i * w} y={195 - (b.y / top) * 180} width={Math.max(1, w - 2)} height={(b.y / top) * 180} fill={b.in ? "var(--ball)" : "var(--c-ink)"} />)}
        {(k === "Normal" ? [-4, -2, 0, 2, 4] : bars.map((b) => b.x).filter((_, i) => n < 16 || k !== "Binomial" || i % 5 === 0)).map((x) => <text key={x} x={k === "Normal" ? 10 + ((x + 6) * 4 + 0.5) * w : 10 + (x - bars[0].x + 0.5) * w} y="213" fontSize="13" textAnchor="middle">{String(x).replace("-", "−")}</text>)}
      </svg>
      {k === "Normal" && <><Controls><Slider label="Mean" value={m} min={-3} max={3} step={0.5} set={setM} /><Slider label="Standard deviation" value={s} min={0.5} max={2.5} step={0.25} set={setS} /></Controls><Say>The mean moves the bell; the standard deviation widens it. About 68% of values fall in the orange part, within one standard deviation.</Say></>}
      {k === "Binomial" && <><Controls><Slider label="Number of coin tosses" value={n} min={1} max={30} set={setN} /><Slider label="Chance of heads" value={p} min={0.05} max={0.95} step={0.05} set={setP} show={pct} /></Controls><Say>How likely is each number of heads? On average you get <b>{f2(n * p)}</b>. With more tosses the shape becomes a bell.</Say></>}
      {k === "Uniform" && <Say>A fair die: each of the six faces has the same chance, 1 in 6.</Say>}
    </>
  );
}
export function Bayes() {
  const [pr, setPr] = useState(1), [se, setSe] = useState(90), [fp, setFp] = useState(9), sick = Math.round(pr * 10), tp = Math.round((sick * se) / 100), fa = Math.round(((1000 - sick) * fp) / 100), post = tp / (tp + fa || 1);
  return (
    <>
      <svg viewBox="0 0 400 202" role="img" aria-label={`1000 people: ${sick} sick, ${tp} correctly detected, ${fa} false alarms`}>
        {Array.from({ length: 1000 }, (_, i) => { const x = 4 + (i % 50) * 8, y = 5 + Math.floor(i / 50) * 10, s = i < sick, pos = s ? i < tp : i < sick + fa; return <circle key={i} cx={x} cy={y} r={s ? 3.9 : 3} fill={s ? "var(--ball)" : pos ? "var(--a)" : "var(--line)"} stroke={s && !pos ? "var(--ink)" : "none"} strokeWidth="1.3" />; })}
      </svg>
      <div className="key"><span><i style={{ background: "var(--ball)" }} />Sick: {sick} (outlined if missed)</span><span><i style={{ background: "var(--a)" }} />Healthy but positive: {fa}</span><span><i style={{ background: "var(--line)" }} />Healthy and negative</span></div>
      <Controls><Slider label="People who are sick" value={pr} min={0.1} max={30} step={0.1} set={setPr} show={(v) => `${v}%`} /><Slider label="Sick people the test finds" value={se} min={50} max={100} set={setSe} show={(v) => `${v}%`} /><Slider label="Healthy people wrongly positive" value={fp} min={0} max={20} set={setFp} show={(v) => `${v}%`} /></Controls>
      <Say>{tp + fa} people test positive and {tp} of them are sick. So after a positive test, the chance of being sick is <b>{pct(post)}</b>.</Say>
    </>
  );
}
export function Corr() {
  const base = useMemo(() => { const r = rng(12); return Array.from({ length: 90 }, () => [gauss(r), gauss(r)]); }, []), [q, setQ] = useState(0.8), [mode, setMode] = useState<"Straight line" | "Curve">("Straight line");
  const pts = base.map(([a, b]) => [a, mode === "Curve" ? a * a - 1 + b * 0.15 : q * a + Math.sqrt(1 - q * q) * b]), mean = (i: number) => pts.reduce((s, p) => s + p[i], 0) / pts.length, mx = mean(0), my = mean(1), cv = (i: number, j: number) => pts.reduce((s, p) => s + (p[i] - [mx, my][i]) * (p[j] - [mx, my][j]), 0), r = cv(0, 1) / Math.sqrt(cv(0, 0) * cv(1, 1));
  return (
    <>
      <Seg label="Relation" options={["Straight line", "Curve"] as const} value={mode} set={setMode} />
      <svg viewBox="-180 -110 360 220" role="img" aria-label={`Cloud of points with correlation ${f2(r)}`} style={{ marginTop: 12 }}><path d="M-175 0H175M0 -105V105" stroke="var(--line)" />{pts.map((p, i) => <circle key={i} cx={Math.max(-172, Math.min(172, p[0] * 55))} cy={Math.max(-104, Math.min(104, -p[1] * 34))} r="4" fill="var(--c-ink)" opacity=".8" />)}</svg>
      {mode === "Straight line" && <Controls><Slider label="Strength of the relation" value={q} min={-1} max={1} step={0.05} set={setQ} show={f2} /></Controls>}
      <Say>Correlation measured on these points: <b>{f2(r)}</b>. {mode === "Curve" ? "The points clearly follow a U shape, yet correlation is weak, because it only sees straight lines. Always look at the picture." : "Near 1 they rise together, near −1 one falls as the other rises, near 0 there is no straight-line relation."}</Say>
    </>
  );
}
export function Entropy() {
  const [p, setP] = useState(0.7), [q, setQ] = useState(0.4), l = (x: number) => Math.log2(Math.max(x, 1e-9)), H = -(p * l(p) + (1 - p) * l(1 - p)), X = -(p * l(q) + (1 - p) * l(1 - q));
  return (
    <>
      <Controls><Slider label="Reality: chance of rain" value={p} min={0.02} max={0.98} step={0.02} set={setP} show={pct} /><Slider label="Your belief: chance of rain" value={q} min={0.02} max={0.98} step={0.02} set={setQ} show={pct} /></Controls>
      <div className="pad"><Bars max={Math.max(2, X)} rows={[["Entropy: surprise you can't avoid", H, `${f2(H)} bits`], ["Cross-entropy: surprise with your belief", X, `${f2(X)} bits`], ["KL divergence: the extra, caused by a wrong belief", X - H, `${f2(X - H)} bits`]]} /></div>
      <Say>Move your belief towards reality. When they match, the extra disappears and cross-entropy equals entropy. A classifier learns by doing exactly this.</Say>
    </>
  );
}

/* ---------- Evaluation and data ---------- */
export function Threshold({ rare = false }: { rare?: boolean }) {
  const data = useMemo(() => { const r = rng(21), n = rare ? 12 : 60; return Array.from({ length: 160 }, (_, i) => ({ y: i < n, s: Math.min(0.99, Math.max(0.01, (i < n ? 0.65 : 0.36) + gauss(r) * 0.14)) })); }, [rare]);
  const [t, setT] = useState(0.5), c = (y: boolean, p: boolean) => data.filter((d) => d.y === y && d.s >= t === p).length, tp = c(true, true), fn = c(true, false), fp = c(false, true), tn = c(false, false), P = tp / (tp + fp || 1), R = tp / (tp + fn || 1);
  const seen: Record<string, number> = {};
  return (
    <>
      <svg viewBox="0 0 400 204" role="img" aria-label={`Emails sorted by suspicion score, threshold at ${t}`}>
        {data.map((d, i) => { const b = Math.floor(d.s * 34), k = `${b}${d.y}`, n = (seen[k] = (seen[k] ?? 0) + 1); return d.y ? <rect key={i} x={14 + b * 11 - 4} y={88 - n * 9.5} width="8" height="8" fill="var(--ball)" /> : <circle key={i} cx={14 + b * 11} cy={101 + n * 6.4} r="3" fill="var(--a)" />; })}
        <path d="M6 95H394" stroke="var(--line)" /><line x1={8.5 + t * 34 * 11} x2={8.5 + t * 34 * 11} y1="4" y2="200" stroke="var(--ink)" strokeWidth="2" />
        <text x="6" y="16" fontSize="13">Above: spam</text><text x="394" y="184" fontSize="13" textAnchor="end">Below: real mail</text>
      </svg>
      <Controls><Slider label="Call it spam when the score is above" value={t} min={0.05} max={0.95} step={0.01} set={setT} show={f2} /></Controls>
      <div className="cols" style={{ marginTop: 18 }}>
        <div className="table"><table><thead><tr><th /><th>Marked spam</th><th>Marked real</th></tr></thead><tbody><tr><th>Spam</th><td>{tp} found</td><td>{fn} missed</td></tr><tr><th>Real mail</th><td>{fp} false alarms</td><td>{tn} correct</td></tr></tbody></table></div>
        <Bars max={1} fmt={pct} rows={[["Accuracy", (tp + tn) / data.length], ["Precision: alarms that were right", P], ["Recall: spam that was found", R], ["F1", (2 * P * R) / (P + R || 1)]]} />
      </div>
      <Say>{rare ? "Spam is rare here. Move the line fully right: accuracy stays above 90% while not a single spam email is found." : "Move the line right for fewer false alarms but more missed spam. You can't have both, so decide which error costs more."}</Say>
    </>
  );
}
export function KMeans() {
  const pts = useMemo(() => { const r = rng(9); return [[90, 70], [280, 60], [200, 180]].flatMap(([x, y]) => Array.from({ length: 22 }, () => [x + gauss(r) * 26, Math.max(16, Math.min(224, y + gauss(r) * 20))])); }, []);
  const [k, setK] = useState(3), [st, setSt] = useState(0), init = [[150, 40], [170, 60], [130, 60], [230, 90], [60, 170]];
  const shade = ["#3b518b", "#35b779", "#ff5a36", "#b07cd8", "#d9a400"], mark = "●■▲◆★";
  const { c, own, sse, done } = useMemo(() => { let c = init.slice(0, k), own = pts.map(() => -1), done = false; const as = () => pts.map((p) => c.reduce((b, q, i) => ((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 < (p[0] - c[b][0]) ** 2 + (p[1] - c[b][1]) ** 2 ? i : b), 0)); for (let s = 1; s <= st; s++) { if (s % 2) { const o = as(); done = o.every((v, i) => v === own[i]); own = o; } else c = c.map((q, i) => { const m = pts.filter((_, j) => own[j] === i); return m.length ? [m.reduce((t, p) => t + p[0], 0) / m.length, m.reduce((t, p) => t + p[1], 0) / m.length] : q; }); } return { c, own, done, sse: own[0] < 0 ? 0 : pts.reduce((t, p, i) => t + (p[0] - c[own[i]][0]) ** 2 + (p[1] - c[own[i]][1]) ** 2, 0) / 1000 }; }, [st, k, pts]); // eslint-disable-line
  return (
    <>
      <svg viewBox="0 0 370 240" role="img" aria-label={`Points grouped around ${k} centres after ${st} steps`}>
        {pts.map((p, i) => <g key={i}>{own[i] >= 0 && <line x1={p[0]} y1={p[1]} x2={c[own[i]][0]} y2={c[own[i]][1]} stroke={shade[own[i]]} opacity=".35" />}<circle cx={p[0]} cy={p[1]} r="4.4" fill={own[i] < 0 ? "var(--muted)" : shade[own[i]]} /></g>)}
        {c.map((q, i) => <text key={i} x={q[0]} y={q[1] + 9} fontSize="27" textAnchor="middle" style={{ fill: shade[i], stroke: "var(--ink)", strokeWidth: 1.4 }}>{mark[i]}</text>)}
      </svg>
      <Controls><Slider label="Number of groups (k)" value={k} min={1} max={5} set={(v) => { setK(v); setSt(0); }} /><Btn off={done} on={() => setSt(st + 1)}>{st % 2 ? "Move each centre to the middle" : "Join points to the nearest centre"}</Btn><Btn on={() => setSt(0)}>Start again</Btn></Controls>
      <Say>{done ? "Nothing changed, so the algorithm has finished. " : "The big shapes are the centres. Press the button and alternate the two steps. "}{sse > 0 && <>Total distance: <b>{sse.toFixed(0)}</b>.</>} Try different values of k: the machine finds k groups even when that isn&apos;t the real number.</Say>
    </>
  );
}
export function Folds({ split = false }: { split?: boolean }) {
  const [f, setF] = useState(0), [tr, setTr] = useState(70), N = 50;
  const part = (i: number) => split ? (i < (N * tr) / 100 ? 0 : i < (N * (100 + tr)) / 200 ? 1 : 2) : Math.floor(i / 10) === f ? 1 : 0, col = ["var(--c-ink)", "var(--ball)", "var(--muted)"];
  return (
    <>
      <svg viewBox="0 0 400 88" role="img" aria-label="Fifty examples divided into groups">{Array.from({ length: N }, (_, i) => <rect key={i} x={(i % 25) * 16 + 1} y={Math.floor(i / 25) * 42 + 4} width="13" height="34" rx="3" fill={col[part(i)]} />)}</svg>
      <div className="key"><span><i style={{ background: col[0] }} />Train: the model studies these</span><span><i style={{ background: col[1] }} />Validation: the mock exam</span>{split && <span><i style={{ background: col[2] }} />Test: the final exam, used once</span>}</div>
      {split ? <><Controls><Slider label="Share used for training" value={tr} min={50} max={90} step={4} set={setTr} show={(v) => `${v}%`} /></Controls><Say>More training data helps the model learn. Fewer test examples make the final score less certain.</Say></> : <><Controls><Btn on={() => setF((f + 1) % 5)}>Next round</Btn></Controls><Say>Round <b>{f + 1} of 5</b>. After five rounds every example has been in the validation group exactly once. The final score is the average of the five.</Say></>}
      {!split && <Note>The real test set is kept apart and isn&apos;t shown here.</Note>}
    </>
  );
}
