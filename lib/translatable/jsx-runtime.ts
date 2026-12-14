import * as R from "react/jsx-runtime";
import { wrap } from "./wrap";

export { Fragment } from "react/jsx-runtime";
export type { JSX } from "react";
export const jsx: typeof R.jsx = (type, props, key) => R.jsx(type, wrap(type, props as object), key);
export const jsxs: typeof R.jsxs = (type, props, key) => R.jsxs(type, wrap(type, props as object), key);
