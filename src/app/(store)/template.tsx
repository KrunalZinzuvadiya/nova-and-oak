import type { ReactNode } from "react";

/** Page transition: each route fades and rises in (pure CSS, so it never delays first paint). */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
