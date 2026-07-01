import { Briefcase } from "lucide-react";
import { experience } from "@/lib/data";
import Card from "./ui/Card";
import Reveal from "./ui/Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-white dark:bg-ink border-y-3 border-ink dark:border-white"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <Reveal>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl mb-3">
            Experience
          </h2>
          <div className="w-20 h-2 bg-orange border-2 border-ink dark:border-white mb-12" />
        </Reveal>

        <ol className="relative border-l-3 border-ink dark:border-white ml-4 space-y-10">
          {experience.map((exp, i) => (
            <Reveal key={exp.role + exp.duration} delay={i * 0.08}>
              <li className="relative pl-8">
                <span
                  aria-hidden="true"
                  className="absolute -left-[41px] top-1 w-9 h-9 flex items-center justify-center bg-yellow border-3 border-ink rounded-full"
                >
                  <Briefcase size={16} className="text-ink" />
                </span>
                <Card className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="font-display font-bold text-lg sm:text-xl">
                      {exp.role}
                    </h3>
                    <span className="text-xs font-bold font-display px-2 py-1 border-2 border-ink dark:border-white rounded bg-lime text-ink">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="font-semibold text-sm text-blue dark:text-yellow mb-2">
                    {exp.company}
                  </p>
                  <p className="text-sm leading-relaxed text-ink/80 dark:text-white/80">
                    {exp.description}
                  </p>
                </Card>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
