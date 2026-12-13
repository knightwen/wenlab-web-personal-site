import type { ReactNode } from "react";
export function Visit({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="button button-secondary" target="_blank" rel="noopener noreferrer">
      {children} ↗
    </a>
  );
}
