// Browser translators (Chrome, for example) replace the text nodes of the page with their own elements.
// React then tries to update or remove text that is no longer there, and the experiment crashes or shows old values.
// Here every piece of text in an HTML element gets its own small element, replaced whole when the text changes.
// Files use it with the first line: /** @jsxImportSource @/lib/translatable */
import { createElement, Fragment, type ReactNode } from "react";

const tags = new Set("a b button code div em h1 h2 h3 i label li output p small span strong summary td th".split(" "));
const one = (c: ReactNode, i: number): ReactNode =>
  (typeof c === "string" && c.trim()) || typeof c === "number" ? createElement("font", { key: `${i}:${c}` }, c) : c;

export function wrap(type: unknown, props: { children?: ReactNode }) {
  // Text in a fragment is wrapped too, so inside an <svg> never put bare text in a fragment: <font> doesn't exist there.
  if ((type !== Fragment && !tags.has(type as string)) || props.children == null) return props;
  return { ...props, children: Array.isArray(props.children) ? props.children.map(one) : one(props.children, 0) };
}
