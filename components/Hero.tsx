"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { profile } from "@/lib/data";
import Button from "./ui/Button";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pt-24 sm:pb-32"
    >
      {/* floating geometric decorations */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-16 right-[8%] w-16 h-16 bg-coral border-3 border-ink rounded-brut animate-float"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute bottom-24 left-[4%] w-12 h-12 bg-lime border-3 border-ink rounded-full animate-floatSlow"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-1/2 right-[2%] w-10 h-10 bg-blue border-3 border-ink rotate-12 animate-float"
      />

      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-1.5 mb-5 px-3 py-1.5 border-3 border-ink dark:border-white rounded-brut bg-lime shadow-brut-sm font-display font-bold text-xs uppercase tracking-wide text-ink">
            <Sparkles size={14} /> Available for select projects
          </span>

          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
            {profile.name}
          </h1>

          <p className="mt-4 font-display font-bold text-lg sm:text-2xl px-3 py-1.5 inline-block border-3 border-ink dark:border-white rounded-brut bg-yellow text-ink shadow-brut-sm">
            {profile.title}
          </p>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink/80 dark:text-white/80">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects" variant="blue" magnetic icon={<ArrowRight size={18} />}>
              View Projects
            </Button>
            <Button href="#contact" variant="white" magnetic icon={<Mail size={18} />}>
              Contact Me
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: -2 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative justify-self-center"
        >
          <div className="w-64 h-64 sm:w-80 sm:h-80 border-5 border-ink dark:border-white rounded-brut bg-coral shadow-brut-lg overflow-hidden">
            <div
              className="w-full h-full flex items-center justify-center font-display font-extrabold text-8xl text-ink select-none"
              aria-hidden="true"
            >
              {profile.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 w-20 h-20 bg-blue border-3 border-ink rounded-brut shadow-brut-sm rotate-6"
          />
          <div
            aria-hidden="true"
            className="absolute -top-4 -right-4 w-14 h-14 bg-yellow border-3 border-ink rounded-full shadow-brut-sm"
          />
        </motion.div>
      </div>
    </section>
  );
}
