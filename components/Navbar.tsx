"use client";

import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";
import Button from "./ui/Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b-3 border-ink dark:border-white bg-white dark:bg-ink transition-shadow ${
        scrolled ? "shadow-brut-sm" : ""
      }`}
    >
      <nav
        className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-20"
        aria-label="Primary"
      >
        <a
          href="#home"
          className="font-display font-extrabold text-xl sm:text-2xl px-2 py-1 border-3 border-ink dark:border-white rounded-brut bg-yellow shadow-brut-sm text-ink"
        >
          {profile.name.split(" ")[0]}<span className="text-blue">.</span>
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display font-bold text-sm uppercase tracking-wide hover:text-blue dark:hover:text-yellow transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <Button href={profile.resumeUrl} variant="blue" icon={<Download size={16} />}>
            Resume
          </Button>
        </div>

        <div className="flex lg:hidden items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="w-11 h-11 flex items-center justify-center border-3 border-ink dark:border-white rounded-brut bg-white dark:bg-ink shadow-brut-sm"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t-3 border-ink dark:border-white bg-white dark:bg-ink px-4 py-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display font-bold text-lg uppercase tracking-wide"
            >
              {link.label}
            </a>
          ))}
          <Button href={profile.resumeUrl} variant="blue" icon={<Download size={16} />} className="w-fit">
            Resume
          </Button>
        </div>
      )}
    </header>
  );
}
