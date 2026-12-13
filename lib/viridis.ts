// Viridis: the colour scale scientists use to draw heights and errors.
const stops = [[68,1,84],[71,44,122],[59,81,139],[44,113,142],[33,144,141],[39,173,129],[92,200,99],[170,220,50],[253,231,37]];
export function viridisRGB(t: number): [number, number, number] {
  const x = Math.min(0.9999, Math.max(0, t)) * (stops.length - 1), i = Math.floor(x), f = x - i;
  return [0, 1, 2].map((c) => Math.round(stops[i][c] + (stops[i + 1][c] - stops[i][c]) * f)) as [number, number, number];
}
export const viridis = (t: number) => `rgb(${viridisRGB(t).join(" ")})`;
/** Text colour that stays readable on top of a viridis colour. */
export const onViridis = (t: number) => (t > 0.5 ? "#0c2227" : "#ffffff");
export const chapterStyle = (n: number) =>
  ({ "--c": viridis(n / 19), "--on-c": onViridis(n / 19), "--btn-text": n / 19 > 0.5 ? "#ffffff" : "#10262b" }) as React.CSSProperties;
