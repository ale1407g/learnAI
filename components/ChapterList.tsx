/** @jsxImportSource @/lib/translatable */
"use client";
import { Check, Eye, Hammer, Microscope } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useDone } from "./Progress";
import { chapterStyle } from "@/lib/viridis";

const paths = [
  { name: "Curious", Icon: Eye, who: "I want to understand AI, without programming", text: "Read these two chapters fully. In the others, read the introduction and play with the experiments.", on: [0, 17] },
  { name: "Builder", Icon: Hammer, who: "I want to create apps with AI", text: "Follow these 13 chapters in order. Open the others when you need them.", on: [0, 1, 2, 3, 5, 7, 11, 12, 13, 15, 16, 17, 19] },
  { name: "Expert", Icon: Microscope, who: "I want to understand and build the models", text: "Follow all 20 chapters in order.", on: Array.from({ length: 20 }, (_, i) => i) },
];
type Item = { n: number; title: string; slug: string; idea: string; topics: string[] };
export function ChapterList({ chapters }: { chapters: Item[] }) {
  const [p, setP] = useState(2), done = useDone(), path = paths[p];
  const on = chapters.filter((c) => path.on.includes(c.n)), off = chapters.filter((c) => !path.on.includes(c.n));
  return (
    <section id="chapters" aria-labelledby="ch-title">
      <div className="wrap paths">
        <h2 id="ch-title">Choose your path</h2>
        <div className="pathpick" role="group" aria-label="Path">
          {paths.map(({ name, who, Icon, on }, i) => <button key={name} aria-pressed={p === i} onClick={() => setP(i)}><Icon aria-hidden size={34} strokeWidth={1.8} /><b>{name}{p === i && <Check aria-hidden size={20} />}</b><span>{who}</span><small>{on.length} chapters</small></button>)}
        </div>
        <p aria-live="polite">{path.text}</p>
      </div>
      <ol className="strata">
        {on.map((c) => {
          const n = c.topics.filter((t) => done.includes(`${c.slug}/${t}`)).length;
          return (
            <li key={c.n} style={chapterStyle(c.n)}>
              <Link href={`/chapters/${c.slug}/`}>
                <span className="n">{c.n}</span><span className="t"><b>{c.title}</b><span>{c.idea}</span></span>
                <span className="count">{n ? `${n} of ${c.topics.length} understood` : `${c.topics.length} topics`}</span>
              </Link>
            </li>
          );
        })}
      </ol>
      {off.length > 0 && <div className="wrap rest"><h3>Not on this path, but open to you</h3><ul>{off.map((c) => <li key={c.n} style={chapterStyle(c.n)}><Link href={`/chapters/${c.slug}/`}><i>{c.n}</i>{c.title}</Link></li>)}</ul></div>}
    </section>
  );
}
