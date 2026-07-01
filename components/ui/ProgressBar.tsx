"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const colorMap: Record<string, string> = {
  yellow: "bg-yellow",
  blue: "bg-blue",
  coral: "bg-coral",
  lime: "bg-lime",
  orange: "bg-orange",
};

export default function ProgressBar({
  label,
  value,
  color = "yellow",
}: {
  label: string;
  value: number;
  color?: keyof typeof colorMap;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="w-full">
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="font-semibold text-sm">{label}</span>
        <span className="font-display text-xs font-bold">{value}%</span>
      </div>
      <div
        className="w-full h-4 border-2 border-ink dark:border-white rounded bg-white dark:bg-ink overflow-hidden"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <motion.div
          className={`h-full ${colorMap[color]}`}
          initial={{ width: 0 }}
          animate={{ width: inView ? `${value}%` : 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
