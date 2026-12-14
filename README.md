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

## Writing a long explanation

Inside a topic of "every topic explained", start each section with `##### Title`. These blocks get their own design:

- `> _Try it._ text`, and the same with `_Example._`, `_Common mistake._` and `_In short._`
- `<details><summary>Question</summary>`, an empty line, the answer, an empty line, `</details>`

Chapters 0 to 3 are the model to follow.

## Browser translation

The site is in English and readers can use their browser's translator. Translators replace the text in the page, which breaks React components that change their text. So every component with changing text starts with `/** @jsxImportSource @/lib/translatable */`. Keep that line in new ones. Code blocks are marked so that they are not translated.
