import type { Metadata } from "next";
import Link from "next/link";
import { ChapterProgress, TopicTick } from "@/components/Progress";
import { chapterBySlug, chapters, inline } from "@/lib/content";
import { contourPath } from "@/lib/contours";
import { chapterStyle } from "@/lib/viridis";

type Props = { params: Promise<{ chapter: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => chapters.map((c) => ({ chapter: c.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = chapterBySlug((await params).chapter);
  return { title: c.title, description: c.simple };
}
const Md = ({ children }: { children: string }) => <span dangerouslySetInnerHTML={{ __html: inline(children) }} />;

export default async function ChapterPage({ params }: Props) {
  const c = chapterBySlug((await params).chapter), next = chapters[c.n + 1];
  const groups = [...new Set(c.topics.map((t) => t.group))];
  return (
    <div style={chapterStyle(c.n)}>
      <header className="band">
        <svg className="contours" viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d={contourPath(c.n + 3)} /></svg>
        <div className="wrap">
          <p className="num">Chapter {c.n}</p>
          <h1>{c.title}</h1>
          <p className="lead"><Md>{c.simple}</Md></p>
          <Link className="btn on-band" href={`/chapters/${c.slug}/${c.topics[0].slug}/`}>Open the first topic</Link>
        </div>
      </header>
      <div className="wrap chapter">
        <section>
          <h2>Topics</h2>
          <ChapterProgress chapter={c.slug} topics={c.topics.map((t) => t.slug)} />
          {groups.map((g) => (
            <div key={g ?? "all"}>
              {g && <h3>{g}</h3>}
              <ol className="topics" start={c.topics.find((t) => t.group === g)!.index + 1}>
                {c.topics.filter((t) => t.group === g).map((t) => (
                  <li key={t.slug}><Link href={`/chapters/${c.slug}/${t.slug}/`}><span className="i">{t.index + 1}</span><span>{t.title}</span><TopicTick id={`${c.slug}/${t.slug}`} /></Link></li>
                ))}
              </ol>
            </div>
          ))}
        </section>
        <aside>
          <section><h2>Try it without code</h2><p><Md>{c.tryIt}</Md></p></section>
          <section><h2>What you need first</h2><p><Md>{c.first}</Md></p></section>
        </aside>
        <section className="practice">
          <h2>Practise</h2>
          <p>Do the essential exercises first. The others are optional.</p>
          <h3>Essential</h3>
          <ul>{c.exercises.filter((e) => e.essential).map((e) => <li key={e.text}><Md>{e.text}</Md></li>)}</ul>
          <h3>Optional</h3>
          <ul>{c.exercises.filter((e) => !e.essential).map((e) => <li key={e.text}><Md>{e.text}</Md></li>)}</ul>
          <h3>Project</h3><p><Md>{c.project}</Md></p>
          <h3>You&apos;re ready to move on when</h3><p><Md>{c.ready}</Md></p>
          {next && <p><Link className="btn" href={`/chapters/${next.slug}/`}>Next chapter: {next.title}</Link></p>}
        </section>
      </div>
    </div>
  );
}
