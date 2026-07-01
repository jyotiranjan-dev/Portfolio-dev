import { ReactNode } from "react";

export default function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block text-[11px] uppercase tracking-wide font-bold font-display px-2 py-0.5 border-2 border-ink dark:border-white rounded bg-white dark:bg-ink text-ink dark:text-white">
      {children}
    </span>
  );
}
