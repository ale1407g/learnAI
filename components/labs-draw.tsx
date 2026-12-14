/** @jsxImportSource @/lib/translatable */
"use client";
import { useMemo, useState } from "react";
import { viridis } from "@/lib/viridis";
import { face } from "./labs-ai";
import { Bars, Btn, Controls, Say, Seg, gauss, rng } from "./ui";

const T = (p: React.SVGProps<SVGTextElement>) => <text fontSize="13" textAnchor="middle" {...p} />;
const Steps = ({ names, k, set }: { names: string[]; k: number; set: (k: number) => void }) => <Controls><Seg label="Step" options={names} value={names[k]} set={(v) => set(names.indexOf(v))} /></Controls>;

/* pandas: six rows that are filtered, grouped and averaged */
export function Frame() {
  const rows = [["Rome", 12], ["Milan", 9], ["Rome", 18], ["Milan", 22], ["Rome", 30], ["Milan", 14]] as const, [k, setK] = useState(2), seen = { Rome: 0, Milan: 0 };
  const code = ["df", "df[df.price > 10]", '.groupby("city")', ".price.mean()"], say = ["Six sales in Rome and Milan, each with a price.", "The condition is checked on every row. The sale at 9 is not above 10, so it leaves.", "The rows are separated into one group per city. Nothing has been calculated yet.", "Each group becomes one number: its average. The result is a small table with one row per city."];
  return (
    <>
      <svg viewBox="0 0 400 240" role="img" aria-label={say[k]}>
        <text x="200" y="22" textAnchor="middle" fontSize="15" style={{ fontFamily: "var(--mono)" }}>{code[k]}</text>
        {rows.map(([c, p], i) => {
          const out = p <= 10, g = c === "Rome" ? 0 : 1, n = out ? 0 : seen[c]++, split = k >= 2, x = split ? 25 + g * 190 : 120, y = split ? 70 + (k === 3 ? 0 : n * 36) : 40 + i * 32;
          return <g key={i} style={{ transform: `translate(${x}px, ${y}px)`, opacity: k > 0 && out ? (k === 1 ? 0.22 : 0) : k === 3 ? 0 : 1, transition: "transform .5s, opacity .4s" }}><rect width="160" height="28" rx="5" fill={g ? "var(--a)" : "var(--c)"} /><T x={45} y={19} fontWeight="700" style={{ fill: g ? "var(--on-a)" : "var(--on-c)" }}>{c}</T><T x={120} y={19} style={{ fill: g ? "var(--on-a)" : "var(--on-c)" }}>{p}</T>{k === 1 && out && <path d="M0 14H160" stroke="var(--ink)" strokeWidth="2" />}</g>;
        })}
        {["Rome", "Milan"].map((c, g) => <g key={c} style={{ transform: `translate(${25 + g * 190}px, 90px)`, opacity: k === 3 ? 1 : 0, transition: "opacity .5s .25s" }}><rect width="160" height="84" rx="8" fill="var(--ball)" /><T x={80} y={28} fontWeight="700" style={{ fill: "#2a0b03" }}>{c}</T><T x={80} y={64} fontSize="30" fontWeight="700" style={{ fill: "#2a0b03" }}>{g ? 18 : 20}</T></g>)}
      </svg>
      <Steps names={["Table", "Filter", "Split", "Average"]} k={k} set={setK} /><Say>{say[k]}</Say>
    </>
  );
}

/* matplotlib: the question decides the chart */
export function ChartPicker() {
  const d = useMemo(() => { const r = rng(5); return Array.from({ length: 26 }, () => { const x = r(); return [x, 0.75 * x + 0.12 + gauss(r) * 0.08]; }); }, []);
  const Box = ({ q, a, children }: { q: string; a: string; children: React.ReactNode }) => <div><svg viewBox="0 0 220 140" role="img" aria-label={a}><path d="M16 12V124H208" fill="none" stroke="var(--line)" strokeWidth="1.2" />{children}</svg><p><b>{q}</b>{a}</p></div>;
  return (
    <div className="gallery two">
      <Box q="How is it distributed?" a="Histogram: one variable, divided into intervals.">{[8, 20, 42, 70, 92, 78, 48, 24, 10].map((h, i) => <rect key={i} x={24 + i * 20} y={124 - h} width="18" height={h} fill="var(--c)" />)}</Box>
      <Box q="Which is larger?" a="Bars: categories compared, always starting at zero.">{[88, 64, 41, 23].map((h, i) => <rect key={i} x={34 + i * 44} y={124 - h} width="24" height={h} rx="3" fill={i ? "var(--c)" : "var(--ball)"} />)}</Box>
      <Box q="Are they related?" a="Scatter plot: two quantities, one dot per example.">{d.map(([x, y], i) => <circle key={i} cx={24 + x * 176} cy={118 - y * 104} r="4.2" fill="var(--c)" stroke="var(--surface)" />)}</Box>
      <Box q="How does it change?" a="Line: one value over time."><path d="M18 100C40 96 50 70 70 76S100 92 118 62S150 40 166 46S190 24 204 22" fill="none" stroke="var(--c)" strokeWidth="2.5" /><circle cx="204" cy="22" r="5" fill="var(--ball)" /></Box>
    </div>
  );
}

/* number, vector, matrix, image, batch */
export function Tensors() {
  const C = ({ x, y, s = 24, t, f = "var(--c)", on = "var(--on-c)" }: { x: number; y: number; s?: number; t?: string; f?: string; on?: string }) => <g><rect x={x} y={y} width={s - 2} height={s - 2} rx="3" fill={f} />{t && <T x={x + s / 2 - 1} y={y + s / 2 + 3.5} fontSize="11.5" fontWeight="700" style={{ fill: on }}>{t}</T>}</g>;
  const Sheet = ({ x, y, c, s = 66 }: { x: number; y: number; c: string; s?: number }) => <g><rect x={x} y={y} width={s} height={s} rx="3" fill={c} stroke="var(--surface)" strokeWidth="2" />{[1, 2, 3].map((i) => <path key={i} d={`M${x + (i * s) / 4} ${y}V${y + s}M${x} ${y + (i * s) / 4}H${x + s}`} stroke="var(--surface)" strokeWidth="1" opacity=".55" />)}</g>;
  const Box = ({ t, n, d, children }: { t: string; n: string; d: string; children: React.ReactNode }) => <div><svg viewBox="0 0 180 120" role="img" aria-label={`${t}, shape ${n}`}>{children}</svg><p><b>{t}</b><code>{n}</code><br />{d}</p></div>;
  const rgb = ["#4a67b5", "#3d9a62", "#e0553a"];
  return (
    <div className="gallery">
      <Box t="Number" n="( )" d="A single value."><C x={70} y={40} s={40} t="7" /></Box>
      <Box t="Vector" n="(3)" d="One flat: 80 m², 3 rooms, 2nd floor.">{["80", "3", "2"].map((t, i) => <C key={i} x={36 + i * 36} y={42} s={36} t={t} />)}</Box>
      <Box t="Matrix" n="(100, 3)" d="100 flats, one per row.">{[["80", "3", "2"], ["45", "2", "1"], ["120", "5", "4"], ["62", "3", "0"]].flatMap((r, j) => r.map((t, i) => <C key={`${i}${j}`} x={51 + i * 26} y={6 + j * 26} s={26} t={t} />))}<T x={90} y={117} fontWeight="700">⋮</T></Box>
      <Box t="Image" n="(3, 224, 224)" d="Three sheets: red, green and blue.">{rgb.map((c, i) => <Sheet key={c} x={36 + i * 20} y={6 + i * 20} c={c} />)}</Box>
      <Box t="Batch" n="(32, 3, 224, 224)" d="32 images, studied together.">{[0, 1, 2].flatMap((g) => rgb.map((c, i) => <Sheet key={`${g}${c}`} s={36} x={8 + g * 50 + i * 8} y={30 + i * 8} c={c} />))}<T x={170} y={66} fontSize="18">…</T></Box>
    </div>
  );
}

/* CNN: the image shrinks while the number of maps grows */
export function Cnn() {
  const [k, setK] = useState(1), L = [[0, 112, 1, "Pixels", "The input: only numbers for the colour of each dot."], [104, 92, 3, "Edges", "The first layers find lines and changes of colour. The sheets are called feature maps: each looks for one thing."], [196, 64, 5, "Textures", "The maps are smaller but more numerous. Now they recognise fur, bricks, leaves."], [276, 38, 7, "Parts", "Each square now sees a large area of the photo: eyes, wheels, windows."], [350, 0, 0, "Object", "The last layers join the parts and give one score per class: “cat”."]] as const;
  return (
    <>
      <svg viewBox="0 0 440 190" role="img" aria-label="An image passing through layers that get smaller and more numerous">
        {L.slice(0, 4).map(([x, s, n, t], i) => <g key={t} role="button" tabIndex={0} aria-label={t} onClick={() => setK(i)} onKeyDown={(e) => e.key === "Enter" && setK(i)} style={{ cursor: "pointer" }}>{Array.from({ length: n }, (_, j) => <rect key={j} x={x + 4 + j * 6} y={i ? 84 - s / 2 + j * 4 - n * 2 : 42} width={s * 0.72} height={i ? s : 80} rx="3" fill={i === k ? "var(--ball)" : "var(--c)"} stroke="var(--surface)" strokeWidth="1.5" />)}</g>)}
        <svg x="8" y="46" width="72" height="72" viewBox="0 0 24 24">{face.map((v, i) => <rect key={i} x={i % 24} y={Math.floor(i / 24)} width="1.03" height="1.03" fill={viridis((v + 1.2) / 2.4)} />)}</svg>
        <g role="button" tabIndex={0} aria-label="Object" onClick={() => setK(4)} onKeyDown={(e) => e.key === "Enter" && setK(4)} style={{ cursor: "pointer" }}>{[["cat", 0.92], ["dog", 0.06], ["car", 0.02]].map(([n, v], i) => <g key={n}><text x="350" y={56 + i * 28} fontSize="13">{n}</text><rect x="378" y={46 + i * 28} width={Math.max(2, +v * 58)} height="12" rx="3" fill={k === 4 ? "var(--ball)" : "var(--c)"} /></g>)}</g>
        {L.map(([x, s, n, t], i) => <T key={t} x={i === 4 ? 392 : x + 4 + (s * 0.72 + n * 6) / 2} y={172} fontWeight={i === k ? 700 : 400}>{t}</T>)}
      </svg>
      <Steps names={L.map((l) => l[3])} k={k} set={setK} /><Say>{L[k][4]}</Say>
    </>
  );
}

/* Transformer, read from the bottom upwards */
export function TransformerMap() {
  const [k, setK] = useState(2), P = [["Tokens", 262, "The text cut into pieces. Each piece has a number in the vocabulary."], ["Embeddings + position", 218, "Each token becomes a vector, and receives a signal that says where it is in the sentence."], ["Attention", 160, "The tokens exchange information: each one looks at the others and takes what it needs."], ["Feed-forward", 104, "Now each token thinks by itself, through a small neural network."], ["Probabilities", 14, "One probability for each possible next token. The model chooses from these."]] as const;
  return (
    <>
      <svg viewBox="0 0 400 300" role="img" aria-label="The Transformer, from the tokens at the bottom to the probabilities at the top">
        <path d="M180 262V44" stroke="var(--muted)" strokeWidth="2" /><path d="M174 52L180 42L186 52" fill="none" stroke="var(--muted)" strokeWidth="2" />
        <rect x="38" y="66" width="284" height="138" rx="14" fill="var(--tint)" /><path d="M334 72Q344 72 344 82V126L350 135L344 144V188Q344 198 334 198" fill="none" stroke="var(--muted)" strokeWidth="1.6" /><T x={374} y={132} fontWeight="700">× 12</T><T x={374} y={148} fontSize="11.5">or more</T>
        {[[210, 152], [154, 84]].map(([a, b]) => <path key={a} d={`M180 ${a}H58Q50 ${a} 50 ${a - 8}V${b + 8 - 6}Q50 ${b - 6} 58 ${b - 6}H180`} fill="none" stroke="var(--ball)" strokeWidth="2.2" strokeDasharray="5 4" />)}
        {P.map(([t, y], i) => i ? <g key={t} role="button" tabIndex={0} aria-label={t} onClick={() => setK(i)} onKeyDown={(e) => e.key === "Enter" && setK(i)} style={{ cursor: "pointer" }}><rect x="76" y={y} width="208" height="32" rx="8" fill={i === k ? "var(--ball)" : "var(--c)"} /><T x={180} y={y + 21} fontWeight="700" style={{ fill: i === k ? "#2a0b03" : "var(--on-c)" }}>{t}</T></g> : <g key={t}>{["The", "cat", "sat", "on"].map((w, j) => <g key={w}><rect x={76 + j * 53} y={y} width="49" height="28" rx="6" fill={k ? "var(--sunk)" : "var(--ball)"} /><T x={100 + j * 53} y={y + 19} style={k ? undefined : { fill: "#2a0b03" }}>{w}</T></g>)}</g>)}
      </svg>
      <Steps names={P.map((p) => p[0])} k={k} set={setK} /><Say>{P[k][2]} {(k === 2 || k === 3) && "The dashed orange line is a shortcut: the original vector passes by the side and is added to the result. The shaded block is repeated many times."}</Say>
    </>
  );
}

/* GAN: the forger and the expert */
function Face({ x, y, q, s = 1 }: { x: number; y: number; q: number; s?: number }) {
  const m = (1 - q) * 16; // how wrong the drawing still is
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M${-19 - m * 0.3} -6Q${-18 + m} -30 0 -${28 - m * 0.5}Q${19 + m * 0.7} -29 20 -4Q${19 - m * 0.5} 26 0 29Q${-19 - m * 0.6} 25 ${-19 - m * 0.3} -6Z`} fill="#f3c9a5" stroke="#10262b" strokeWidth="1.5" /><path d={`M${-20 - m * 0.3} -6Q-20 -33 ${m * 0.4} -32Q22 -31 20 -5Q14 -20 -2 -19Q-15 -18 ${-20 - m * 0.3} -6Z`} fill="#5b3421" /><circle cx={-7 - m * 0.4} cy={-2 + m * 0.5} r={2.4 + m * 0.12} fill="#10262b" /><circle cx={8 + m * 0.2} cy={-2 - m * 0.4} r="2.4" fill="#10262b" /><path d={`M${-7 + m * 0.4} ${13 + m * 0.3}Q${1 + m * 0.3} ${19 - m * 0.9} 8 ${13 - m * 0.2}M1 3V8H4`} fill="none" stroke="#10262b" strokeWidth="1.8" strokeLinecap="round" /></g>;
}
export function Gan() {
  const [n, setN] = useState(0), q = [0, 0.4, 0.68, 0.86, 1][n], spot = [99, 88, 74, 61, 50][n];
  return (
    <>
      <svg viewBox="0 0 400 210" role="img" aria-label={`Round ${n}: the discriminator is right ${spot}% of the time`}>
        <T x={62} y={18} fontWeight="700">Forger</T><T x={62} y={35} fontSize="11.5">generator</T>{Array.from({ length: 25 }, (_, i) => <rect key={i} x={38 + (i % 5) * 10} y={62 + Math.floor(i / 5) * 10} width="9" height="9" fill="var(--c)" opacity={0.2 + ((i * 37) % 11) / 14} />)}<T x={62} y={130}>random numbers</T>
        <path d="M104 86H128M122 80L129 86L122 92" fill="none" stroke="var(--ink)" strokeWidth="2" />
        <rect x="140" y="48" width="84" height="76" rx="10" fill="var(--tint)" /><Face x={182} y={87} q={q} /><T x={182} y={42} fontSize="12">forged face</T><rect x="140" y="132" width="84" height="70" rx="10" fill="var(--sunk)" /><Face x={182} y={168} q={1} s={0.92} /><T x={108} y={172} fontSize="12">real face</T>
        <path d="M232 86L268 100M232 168L268 130" stroke="var(--ink)" strokeWidth="2" /><T x={322} y={18} fontWeight="700">Expert</T><T x={322} y={35} fontSize="11.5">discriminator</T>
        <circle cx="322" cy="112" r="46" fill="none" stroke="var(--sunk)" strokeWidth="12" /><circle cx="322" cy="112" r="46" fill="none" stroke="var(--ball)" strokeWidth="12" strokeDasharray={`${(spot / 100) * 289} 289`} transform="rotate(-90 322 112)" style={{ transition: "stroke-dasharray .4s" }} /><T x={322} y={118} fontSize="22" fontWeight="700">{spot}%</T><T x={322} y={184}>guesses right</T>
      </svg>
      <Controls><Btn off={n === 4} on={() => setN(n + 1)}>Train one more round</Btn><Btn on={() => setN(0)}>Start again</Btn></Controls>
      <Say>{["The forger has never seen a face, so its drawing is easy to spot.", "The expert pointed out the crooked eyes. The forger corrects them.", "The expert learns to notice finer details, and the forger has to improve again.", "The expert now struggles. Each one improves because the other does.", "The expert guesses right half the time, like tossing a coin. The forgeries are as good as real faces."][n]}</Say>
      <p className="note">An illustration with invented percentages. Real GANs are hard to balance and rarely reach 50% neatly.</p>
    </>
  );
}

/* Normalisation: the same two customers, measured in two ways */
export function Scale() {
  const [m, setM] = useState<"Raw numbers" | "Standardised">("Raw numbers"), raw = m === "Raw numbers";
  return (
    <>
      <div className="vs two">{[["Anna", 30, "20,000"], ["Marco", 50, "22,000"]].map(([n, a, i]) => <div key={n}><h3>{n}</h3><ul><li>Age {a}</li><li>Income {i} €</li></ul></div>)}</div>
      <Controls><Seg label="Numbers used" options={["Raw numbers", "Standardised"] as const} value={m} set={setM} /></Controls>
      <div className="pad"><Bars max={raw ? 2000 : 1.8} rows={[["Difference in age", raw ? 20 : 1.67, raw ? "20" : "1.7"], ["Difference in income", raw ? 2000 : 0.2, raw ? "2,000" : "0.2"]]} /></div>
      <Say>{raw ? "The machine sees only numbers. Income dominates because 2,000 is larger than 20, even though the two incomes are almost the same." : "Each difference is divided by how much that quantity normally varies: 12 years and 10,000 euros. Now you see that age is the real difference."} Calculate the mean and deviation on the training set only.</Say>
    </>
  );
}
