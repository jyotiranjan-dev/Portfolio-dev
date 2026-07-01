"use client";

import { ReactNode, useState, useId } from "react";

export default function Tooltip({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span aria-describedby={id} tabIndex={0} className="inline-flex">
        {children}
      </span>
      {open && (
        <span
          id={id}
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap px-2.5 py-1 text-xs font-bold font-display bg-ink text-white dark:bg-white dark:text-ink border-2 border-ink dark:border-white rounded shadow-brut-sm z-50"
        >
          {label}
        </span>
      )}
    </span>
  );
}
