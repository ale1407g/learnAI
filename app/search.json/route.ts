import { chapters } from "@/lib/content";
export const dynamic = "force-static";
// t: title, n: chapter, c: chapter title, h: address, k: the important terms written in bold in the text
export const GET = () =>
  Response.json(chapters.flatMap((c) => c.topics.map((t) => ({
    t: t.title, n: c.n, c: c.title, h: `/chapters/${c.slug}/${t.slug}/`,
    k: [...t.body.matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1]).join(" ") + (/chatgpt/i.test(t.body) ? " ChatGPT" : ""),
  }))));
