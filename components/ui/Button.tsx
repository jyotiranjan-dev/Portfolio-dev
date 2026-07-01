"use client";

import { ReactNode, useRef, useState, MouseEvent } from "react";
import { motion } from "framer-motion";

type Variant = "yellow" | "blue" | "coral" | "lime" | "orange" | "black" | "white";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  type?: "button" | "submit";
  magnetic?: boolean;
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
  ariaLabel?: string;
}

const variantClasses: Record<Variant, string> = {
  yellow: "bg-yellow text-ink",
  blue: "bg-blue text-white",
  coral: "bg-coral text-ink",
  lime: "bg-lime text-ink",
  orange: "bg-orange text-ink",
  black: "bg-ink text-white dark:bg-white dark:text-ink",
  white: "bg-white text-ink",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "yellow",
  type = "button",
  magnetic = false,
  disabled = false,
  className = "",
  icon,
  ariaLabel,
}: ButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    setPos({ x, y });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const baseClasses = `inline-flex items-center justify-center gap-2 font-display font-bold text-sm sm:text-base px-6 py-3 border-3 border-ink dark:border-white rounded-brut shadow-brut-sm hover:shadow-brut-hover hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0`;

  const content = (
    <motion.span
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12 }}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {icon}
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="inline-block"
      >
        <a href={href} aria-label={ariaLabel} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
          {content}
        </a>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        className="block"
      >
        {content}
      </button>
    </div>
  );
}
