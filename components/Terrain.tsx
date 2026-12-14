/** @jsxImportSource @/lib/translatable */
"use client";
import { useEffect, useRef, useState } from "react";
import { Slider } from "./ui";
import { viridisRGB } from "@/lib/viridis";

type Ball = { x: number; y: number; trail: [number, number][]; still: number };
type Hill = [number, number, number, number, number]; // x, y, width, height of the spread, amount
// The hero keeps a deep, dark valley behind the headline so the text is readable.
const wide: Hill[] = [[0.2, 0.55, 0.3, 0.5, -1.25], [0.82, 0.68, 0.12, 0.2, -0.85], [0.62, 0.2, 0.12, 0.2, -0.45], [0.95, 0.1, 0.16, 0.25, 0.55], [0.6, 0.85, 0.12, 0.2, 0.5]];
const tall: Hill[] = [[0.45, 0.3, 0.75, 0.33, -1.35], [0.72, 0.84, 0.2, 0.09, -0.8], [0.15, 0.9, 0.25, 0.1, 0.5], [1, 0.65, 0.2, 0.08, 0.4]];
const lab: Hill[] = [[0.28, 0.6, 0.15, 0.22, -0.8], [0.72, 0.4, 0.17, 0.25, -1.15], [0.5, 0.12, 0.2, 0.15, 0.4], [0.08, 0.1, 0.2, 0.3, 0.4], [0.95, 0.95, 0.2, 0.25, 0.4]];
const height = (h: Hill[], x: number, y: number) =>
  h.reduce((s, [a, b, w, v, k]) => s + k * Math.exp(-(((x - a) / w) ** 2 + ((y - b) / v) ** 2) / 2), 0.75);

export function Terrain({ hero = false }: { hero?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), balls = useRef<Ball[]>([]), kick = useRef(() => {});
  const [rate, setRate] = useState(0.3), lr = useRef(rate);
  const [read, setRead] = useState("Click the map to choose where to start.");
  lr.current = rate;

  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let hills = lab, ground: HTMLCanvasElement, W = 0, H = 0, raf = 0, frame = 0, auto = 0;
    const size = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      if (!r.width) return;
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hills = hero ? (W > 760 ? wide : tall) : lab;
      ground = document.createElement("canvas"); ground.width = Math.ceil(W / 2); ground.height = Math.ceil(H / 2);
      const g = ground.getContext("2d")!, img = g.createImageData(ground.width, ground.height), bands = 15;
      for (let j = 0; j < ground.height; j++) for (let i = 0; i < ground.width; i++) {
        const v = (height(hills, i / ground.width, j / ground.height) + 0.5) / 1.65 * bands, edge = v - Math.floor(v) < 0.07 ? 0.8 : 1;
        const c = viridisRGB(Math.floor(v) / bands), o = (j * ground.width + i) * 4;
        img.data[o] = c[0] * edge; img.data[o + 1] = c[1] * edge; img.data[o + 2] = c[2] * edge; img.data[o + 3] = 255;
      }
      g.putImageData(img, 0, 0); draw();
    };
    const draw = () => {
      ctx.imageSmoothingEnabled = true; ctx.drawImage(ground, 0, 0, W, H);
      for (const b of balls.current) {
        ctx.beginPath(); b.trail.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](x * W, y * H));
        ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(b.x * W, b.y * H, 8, 0, 7); ctx.fillStyle = "#ff5a36"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke();
      }
    };
    const move = (b: Ball) => {
      const e = 1e-3, gx = (height(hills, b.x + e, b.y) - height(hills, b.x - e, b.y)) / (2 * e), gy = (height(hills, b.x, b.y + e) - height(hills, b.x, b.y - e)) / (2 * e);
      const k = hero ? 0.0016 : lr.current * 0.06;
      b.x = Math.min(1, Math.max(0, b.x - k * gx)); b.y = Math.min(1, Math.max(0, b.y - k * gy));
      b.trail.push([b.x, b.y]); if (b.trail.length > 400) b.trail.shift();
      b.still = Math.hypot(gx, gy) < 0.03 ? b.still + 1 : 0;
    };
    const loop = () => {
      raf = 0; frame++;
      if (hero || frame % 7 === 0) {
        balls.current.forEach((b) => b.still < 20 && b.trail.length < 399 && move(b));
        const b = balls.current.at(-1);
        if (!hero && b) setRead(`Step ${b.trail.length - 1}. Error: ${(height(hills, b.x, b.y) + 0.5).toFixed(2)}`);
      }
      draw();
      if (balls.current.some((b) => b.still < 20 && b.trail.length < 399)) kick.current();
    };
    kick.current = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const drop = (x: number, y: number) => {
      balls.current = [...balls.current.slice(hero ? -11 : 0, hero ? undefined : 0), { x, y, trail: [[x, y]], still: 0 }];
      if (calm) { const b = balls.current.at(-1)!; for (let i = 0; i < 390 && b.still < 20; i++) move(b); draw(); if (!hero) setRead(`After ${b.trail.length - 1} steps. Error: ${(height(hills, b.x, b.y) + 0.5).toFixed(2)}`); }
      else kick.current();
    };
    const click = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); drop((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); };
    const again = () => drop(0.06 + Math.random() * 0.88, 0.06 + Math.random() * 0.88);
    cv.addEventListener("pointerdown", click); cv.addEventListener("again", again);
    const ro = new ResizeObserver(size); ro.observe(cv); size();
    if (hero) { const spots = W > 760 ? [[0.52, 0.5], [0.97, 0.35], [0.7, 0.96]] : [[0.97, 0.66], [0.4, 0.8]]; auto = window.setTimeout(() => spots.forEach(([x, y]) => drop(x, y)), 500); }
    else drop(0.5, 0.2);
    return () => { cancelAnimationFrame(raf); clearTimeout(auto); ro.disconnect(); cv.removeEventListener("pointerdown", click); cv.removeEventListener("again", again); };
  }, [hero]);

  const canvas = <canvas ref={ref} className={hero ? "terrain hero-terrain" : "terrain"} role="img" aria-label="Map of a landscape of errors. Dark areas are low error, bright areas are high. Balls roll downhill." />;
  if (hero) return canvas;
  return (
    <>
      {canvas}
      <div className="controls">
        <Slider label="Learning rate (step size)" value={rate} min={0.02} max={4} step={0.02} set={setRate} show={(v) => v.toFixed(2)} />
        <button className="btn small" onClick={() => ref.current?.dispatchEvent(new Event("again"))}>Start somewhere else</button>
      </div>
      <p className="say" aria-live="off">{read}. Dark is low error. Two valleys exist, so the start decides where you finish. Raise the learning rate and the ball begins to jump around.</p>
    </>
  );
}
