import type { ReactNode } from "react";

/**
 * Next.js App Router template wrapper.
 * Plays a refined editorial arrival transition on every route navigation.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
