import * as R from "react/jsx-dev-runtime";
import { wrap } from "./wrap";

type Dev = (type: unknown, props: object, ...rest: unknown[]) => React.ReactElement;
export { Fragment } from "react/jsx-dev-runtime";
export type { JSX } from "react";
export const jsxDEV: Dev = (type, props, ...rest) => (R as unknown as { jsxDEV: Dev }).jsxDEV(type, wrap(type, props), ...rest);
