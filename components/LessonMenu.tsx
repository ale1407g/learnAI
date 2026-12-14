/** @jsxImportSource @/lib/translatable */
"use client";
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { TopicTick } from "./Progress";

type Item = { title: string; slug: string };
type Props = { n: number; chapter: string; slug: string; topics: Item[]; current: number; others: Item[] };
function List({ n, chapter, slug, topics, current, others, go }: Props & { go?: () => void }) {
  return (
    <>
      <Link className="side-head" href={`/chapters/${slug}/`} onClick={go}>Chapter {n}<b>{chapter}</b></Link>
      <ol>{topics.map((t, i) => (
        <li key={t.slug}><Link href={`/chapters/${slug}/${t.slug}/`} aria-current={i === current ? "page" : undefined} onClick={go}><span className="i">{i + 1}</span><span>{t.title}</span><TopicTick id={`${slug}/${t.slug}`} /></Link></li>
      ))}</ol>
      <details><summary>Other chapters</summary><ol>{others.map((c, i) => i !== n && <li key={c.slug}><Link href={`/chapters/${c.slug}/`} onClick={go}><span className="i">{i}</span><span>{c.title}</span></Link></li>)}</ol></details>
    </>
  );
}
export function LessonMenu(p: Props) {
  const ref = useRef<HTMLDialogElement>(null), close = () => ref.current?.close();
  const at = (i: number) => p.topics[i] && `/chapters/${p.slug}/${p.topics[i].slug}/`;
  return (
    <>
      <nav className="side" aria-label="Lessons in this chapter"><List {...p} /></nav>
      <div className="lessonbar">
        <button className="btn small" onClick={() => { ref.current?.showModal(); ref.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "center" }); }}><Menu aria-hidden size={20} />Lessons</button>
        <span>{p.current + 1} of {p.topics.length}</span>
        {at(p.current - 1) ? <Link className="icon" href={at(p.current - 1)!} aria-label="Previous lesson"><ChevronLeft aria-hidden /></Link> : <i className="icon" />}
        {at(p.current + 1) ? <Link className="icon" href={at(p.current + 1)!} aria-label="Next lesson"><ChevronRight aria-hidden /></Link> : <i className="icon" />}
      </div>
      <dialog ref={ref} className="drawer" aria-label="Lessons in this chapter" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="side in"><button className="icon" onClick={close} aria-label="Close menu"><X aria-hidden /></button><List {...p} go={close} /></div>
      </dialog>
    </>
  );
}
