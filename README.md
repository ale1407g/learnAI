# Downhill

A website that explains AI from zero: 20 chapters, one page per topic, and a visual or experiment on every page.

## Start it

```bash
npm install
npm run dev        # then open http://localhost:3000
```

`npm run build` creates the finished site in `out/`. It is made only of static files, so any static host can serve it.

To open it from a phone on the same Wi-Fi, use the "Network" address that `npm run dev` prints.

## Where things are

| Folder | What it contains |
| --- | --- |
| `content/` | The text. Copied from the two English Markdown files in the parent folder: edit those, not these copies |
| `lib/visuals.ts` | Which visual belongs to each topic, with the words inside the diagrams |
| `components/labs-ml.tsx`, `components/labs-ai.tsx` | The interactive experiments |
| `components/labs-draw.tsx`, `components/labs-scenes.tsx`, `lib/icons.ts` | The drawings for specific topics, and the icon of each diagram step |
| `components/Plot.tsx` | The graphs with a slider |
| `app/` | The pages and the styles (`globals.css`) |

If you add, remove or rename a topic in the Markdown files, update `lib/visuals.ts` too. The build stops and names the topic if its visual is missing.
