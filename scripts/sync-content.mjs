// The two Markdown files in the parent folder are the source of the text.
// This copies them into content/ so the website folder also works on its own.
import { copyFileSync, existsSync } from "node:fs";
const files = {
  "map.md": "Artificial Intelligence - complete topic map.md",
  "explained.md": "Artificial Intelligence - every topic explained.md",
};
for (const [to, from] of Object.entries(files)) {
  const source = new URL("../../" + encodeURIComponent(from), import.meta.url);
  if (existsSync(source)) copyFileSync(source, new URL("../content/" + to, import.meta.url));
}
