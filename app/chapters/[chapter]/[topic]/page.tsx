import type { Metadata } from "next";
import Link from "next/link";
import { LessonMenu } from "@/components/LessonMenu";
import { MarkDone } from "@/components/Progress";
import { Visual } from "@/components/Visual";
import { chapterBySlug, chapters, lesson } from "@/lib/content";
import { chapterStyle } from "@/lib/viridis";
import { visualFor } from "@/lib/visuals";

type Props = { params: Promise<{ chapter: string; topic: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => chapters.flatMap((c) => c.topics.map((t) => ({ chapter: c.slug, topic: t.slug })));
async function find(params: Props["params"]) {
  const p = await params, c = chapterBySlug(p.chapter);
  return { c, t: c.topics.find((x) => x.slug === p.topic)! };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, t } = await find(params);
  return { title: t.title, description: `${t.title}, explained with a picture or experiment. Chapter ${c.n}: ${c.title}.` };
}

export default async function TopicPage({ params }: Props) {
  const { c, t } = await find(params);
  const link = (k: number) => c.topics[k] && `/chapters/${c.slug}/${c.topics[k].slug}/`;
  const text = lesson(t.body);
  const nextChapter = chapters[c.n + 1];
  return (
    <div className="lesson" style={chapterStyle(c.n)}>
      <LessonMenu n={c.n} chapter={c.title} slug={c.slug} current={t.index} topics={c.topics.map(({ title, slug }) => ({ title, slug }))} others={chapters.map(({ title, slug }) => ({ title, slug }))} />
      <article>
        <header className="lessonhead">
          <span className="relief" aria-hidden="true" style={{ "--relief": `url(/contours/${c.n}.svg)` } as React.CSSProperties} />
          <p className="crumb"><Link href={`/chapters/${c.slug}/`}>Chapter {c.n}: {c.title}</Link><span>Lesson {t.index + 1} of {c.topics.length}</span></p>
          <h1>{t.title}</h1>
          <ol className="steps" aria-hidden="true">{c.topics.map((x, i) => <li key={x.slug} className={i === t.index ? "here" : i < t.index ? "past" : ""} />)}</ol>
        </header>
        <div className="split">
          <div className="look"><Visual spec={visualFor(c.n, t.index, t.title)} title={t.title} /></div>
          <div className="read">
            <div className={text.rich ? "prose rich" : "prose"} dangerouslySetInnerHTML={{ __html: text.html }} />
            <MarkDone id={`${c.slug}/${t.slug}`} />
          </div>
        </div>
        <nav className="pager" aria-label="Previous and next topic">
          {t.index > 0 ? <Link href={link(t.index - 1)}><small>Previous</small>{c.topics[t.index - 1].title}</Link> : <span />}
          {c.topics[t.index + 1]
            ? <Link className="next" href={link(t.index + 1)}><small>Next</small>{c.topics[t.index + 1].title}</Link>
            : <Link className="next" href={`/chapters/${c.slug}/`}><small>Chapter finished</small>Go to the exercises</Link>}
        </nav>
        {!c.topics[t.index + 1] && nextChapter && <p className="skipnext">Or go straight to <Link href={`/chapters/${nextChapter.slug}/`}>Chapter {nextChapter.n}: {nextChapter.title}</Link>.</p>}
      </article>
    </div>
  );
}
