import Link from "next/link";
import { ChapterList } from "@/components/ChapterList";
import { Finder } from "@/components/Finder";
import { Terrain } from "@/components/Terrain";
import { chapters } from "@/lib/content";

export default function Home() {
  const total = chapters.reduce((s, c) => s + c.topics.length, 0);
  const start = chapters[0];
  return (
    <>
      <section className="hero">
        <Terrain hero />
        <div className="hero-text">
          <h1>Understand AI by trying it</h1>
          <p>Click the landscape to drop a ball. It rolls towards the lowest error, which is how a machine learns.</p>
          <Link className="btn light" href={`/chapters/${start.slug}/${start.topics[0].slug}/`}>Start from zero</Link>
        </div>
      </section>
      <section className="wrap intro">
        <p>{chapters.length} chapters and {total} topics. Every topic has its own page, with a picture or an experiment first and the explanation after. You don&apos;t need to know how to code.</p>
        <Finder />
      </section>
      <ChapterList chapters={chapters.map((c) => ({ n: c.n, title: c.title, slug: c.slug, idea: c.simple, topics: c.topics.map((t) => t.slug) }))} />
    </>
  );
}
