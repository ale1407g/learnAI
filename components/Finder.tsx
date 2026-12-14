/** @jsxImportSource @/lib/translatable */
"use client";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

type Entry = { t: string; n: number; c: string; h: string; k: string };
let cache: Promise<Entry[]> | null = null;
const load = () => (cache ??= fetch("/search.json").then((r) => { if (!r.ok) throw new Error(); return r.json(); }).catch((e) => { cache = null; throw e; }));
const plain = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9 ]+/g, " ");

export function Finder({ onPick }: { onPick?: () => void }) {
  const id = useId(), [q, setQ] = useState(""), [all, setAll] = useState<Entry[] | null>(null), [failed, setFailed] = useState(false);
  const get = () => load().then((d) => { setAll(d); setFailed(false); }).catch(() => setFailed(true));
  // Each word typed must begin a word in the title, the chapter name or the key terms. Titles count most.
  const words = plain(q).split(/\s+/).filter(Boolean).map((w) => (w.length > 4 ? w.replace(/s$/, "") : w));
  const hits = words.length && all ? all.map((x) => {
    const t = ` ${plain(x.t)}`, k = ` ${plain(x.k)}`, c = ` ${plain(x.c)}`;
    return { x, s: words.reduce((s, w) => (s < 0 ? s : t.includes(` ${w}`) ? s + 4 : k.includes(` ${w}`) ? s + 2 : c.includes(` ${w}`) ? s + 1 : -1), 0) };
  }).filter((r) => r.s > 0).sort((a, b) => b.s - a.s) : [];
  return (
    <div className="finder">
      <label htmlFor={id}>Find a topic</label>
      <input id={id} type="search" value={q} onFocus={get} onChange={(e) => { setQ(e.target.value); if (!all) get(); }} placeholder="attention, overfitting, ChatGPT" autoComplete="off" />
      <div aria-live="polite">
        {failed && <p>The topic list didn&apos;t load. Check your connection and type again.</p>}
        {words.length > 0 && all && !hits.length && <p>Nothing found for “{q}”. Try one shorter or more general word, in English.</p>}
        {hits.length > 0 && <ul>{hits.slice(0, 10).map(({ x }) => <li key={x.h}><Link href={x.h} onClick={onPick}><span>{x.t}</span><small>{x.n}. {x.c}</small></Link></li>)}</ul>}
        {hits.length > 10 && <p>{hits.length - 10} more. Add a word to narrow the list.</p>}
      </div>
    </div>
  );
}
export function SearchButton() {
  const ref = useRef<HTMLDialogElement>(null), [open, setOpen] = useState(false);
  useEffect(() => { const d = ref.current; if (open && d && !d.open) { d.showModal(); d.querySelector("input")?.focus(); } }, [open]);
  const close = () => ref.current?.close();
  return (
    <>
      <button className="plain" onClick={() => setOpen(true)}><Search aria-hidden size={20} />Find a topic</button>
      <dialog ref={ref} className="search" aria-label="Find a topic" onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && close()}>
        {open && <div><button className="icon" onClick={close} aria-label="Close search"><X aria-hidden /></button><Finder onPick={close} /></div>}
      </dialog>
    </>
  );
}
