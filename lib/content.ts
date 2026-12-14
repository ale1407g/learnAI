import { readFileSync } from "node:fs";
import { join } from "node:path";
import hljs from "highlight.js/lib/common";
import { Marked } from "marked";

export type Topic = { title: string; slug: string; group: string | null; body: string; index: number };
export type Chapter = {
  n: number; title: string; slug: string; bigIdea: string; simple: string; first: string; tryIt: string;
  topics: Topic[]; exercises: { text: string; essential: boolean }[]; project: string; ready: string;
};

const read = (file: string) => readFileSync(join(process.cwd(), "content", file), "utf8");
// The Markdown says "Module 4"; the website calls it "Chapter 4".
const asChapter = (s: string) => s.replace(/\bModule(s?) (?=\d)/g, "Chapter$1 ");
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60).replace(/-$/, "");

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const marked = new Marked({
  gfm: true,
  renderer: {
    // Code must stay as it is when the browser translates the page.
    codespan: ({ text }) => `<code translate="no">${escape(text)}</code>`,
    code({ text, lang }) {
      const known = lang && lang !== "text" && hljs.getLanguage(lang);
      const html = known ? hljs.highlight(text, { language: lang }).value : escape(text);
      return `<pre tabindex="0" translate="no"><code>${html}</code></pre>`;
    },
  },
});
export const html = (md: string) =>
  (marked.parse(md) as string).replace(/<code>(?=[^]*?<\/summary>)/g, (x, at: number, all: string) => (all.lastIndexOf("<summary>", at) > all.lastIndexOf("</summary>", at) ? '<code translate="no">' : x)).replace(/<table>/g, '<div class="table" tabindex="0"><table>').replace(/<\/table>/g, "</table></div>");
// Long explanations use "##### Title" for each section. "> _Try it._ text" (or Example, Common mistake, In short) becomes a highlighted block.
const notes: Record<string, string> = { "Try it": "try", Example: "example", "Common mistake": "mistake", "In short": "short" };
export function lesson(md: string) {
  const [lead, ...parts] = html(md)
    .replace(/<blockquote>\s*<p><em>(.+?)\.<\/em>\s*([\s\S]*?)<\/blockquote>/g, (all, name: string, text: string) =>
      notes[name] ? `<div class="callout ${notes[name]}"><b>${name}</b><p>${text}</div>` : all)
    .split(/(?=<h5>)/);
  return { rich: parts.length > 0, html: lead + parts.map((p) => p.replace(/<h5>(.+?)<\/h5>([\s\S]*)/, "<section><h2>$1</h2><div>$2</div></section>")).join("") };
}
export const inline = (md: string) => marked.parseInline(md) as string;

function modules(text: string) {
  return [...text.matchAll(/^## Module (\d+) · (.+)\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)].map((m) => ({ n: +m[1], title: m[2], body: m[3] }));
}
const field = (body: string, name: string) => capital(asChapter(body.match(new RegExp(`\\*\\*${name}:\\*\\* (.+)`))?.[1] ?? ""));

function load(): Chapter[] {
  const explained = modules(read("explained.md"));
  return modules(read("map.md")).map(({ n, title, body }) => {
    const text = explained.find((m) => m.n === n)!.body;
    const bodies = new Map([...text.matchAll(/^#### (.+)\n([\s\S]*?)(?=^#### |(?![\s\S]))/gm)].map((m) => [m[1], m[2].replace(/^### .+$/gm, "").trim()]));
    const [before, after] = body.split("**Exercises**");
    let group: string | null = null;
    const topics: Topic[] = [];
    for (const line of before.split("\n")) {
      if (line.startsWith("### ")) group = line.slice(4);
      if (!line.startsWith("- ")) continue;
      const t = line.slice(2), explanation = bodies.get(t);
      if (!explanation) throw new Error(`No explanation for "${t}" in module ${n}`);
      topics.push({ title: t, slug: slugify(t), group, body: asChapter(explanation), index: topics.length });
    }
    return {
      n, title, slug: `${n}-${slugify(title)}`, topics,
      bigIdea: field(text, "The big idea"), simple: field(body, "In simple words"),
      first: field(body, "What you need first"), tryIt: field(body, "Try it without code"),
      project: field(body, "Project"), ready: field(body, "You're ready when"),
      exercises: [...after.matchAll(/^- (⭐ )?(.+)$/gm)].map((m) => ({ essential: !!m[1], text: m[2] })),
    };
  });
}
export const chapters = load();
export const chapterBySlug = (slug: string) => chapters.find((c) => c.slug === slug)!;
