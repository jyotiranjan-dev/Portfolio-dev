"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      aria-pressed={theme === "dark"}
      className="w-11 h-11 flex items-center justify-center border-3 border-ink dark:border-white rounded-brut bg-yellow dark:bg-blue shadow-brut-sm hover:shadow-brut-hover hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150"
    >
      {theme === "light" ? (
        <Moon size={20} className="text-ink" aria-hidden="true" />
      ) : (
        <Sun size={20} className="text-white" aria-hidden="true" />
      )}
    </button>
  );
}
