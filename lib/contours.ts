// Draws the contour lines of an invented terrain, different for each chapter.
export function contourPath(seed: number, w = 60, h = 20, levels = 15) {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const hills = Array.from({ length: 7 }, () => ({ x: rnd() * w, y: rnd() * h, r: 5 + rnd() * 9, a: rnd() * 2 - 0.7 }));
  const f = (x: number, y: number) => hills.reduce((t, b) => t + b.a * Math.exp(-((x - b.x) ** 2 + (y - b.y) ** 2) / (2 * b.r * b.r)), 0);
  let d = "";
  for (let l = 0; l < levels; l++) {
    const L = -0.8 + (l / (levels - 1)) * 2.6;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const c = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], v = c.map(([a, b]) => f(a, b) - L), cut: string[] = [];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        if (v[i] > 0 !== v[j] > 0) {
          const t = v[i] / (v[i] - v[j]);
          cut.push(`${((c[i][0] + (c[j][0] - c[i][0]) * t) * 10).toFixed(0)} ${((c[i][1] + (c[j][1] - c[i][1]) * t) * 10).toFixed(0)}`);
        }
      }
      if (cut.length >= 2) d += `M${cut[0]}L${cut[1]}`;
    }
  }
  return d;
}
