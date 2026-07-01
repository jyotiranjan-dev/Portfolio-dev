import { GraduationCap, MapPin, Lightbulb } from "lucide-react";
import { profile, education, stats, funFacts } from "@/lib/data";
import Card from "./ui/Card";
import Reveal from "./ui/Reveal";

export default function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <Reveal>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl mb-3">
          About Me
        </h2>
        <div className="w-20 h-2 bg-blue border-2 border-ink dark:border-white mb-10" />
      </Reveal>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8">
        <Reveal className="space-y-6">
          <Card className="p-6 sm:p-8" bg="bg-white dark:bg-ink">
            <p className="text-base sm:text-lg leading-relaxed">
              {profile.shortBio} I care about clean architecture as much as
              pixel-perfect UI — and I think the best products come from
              teams (or solo devs) who refuse to treat either side as an
              afterthought.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm font-semibold">
              <MapPin size={16} className="text-coral" aria-hidden="true" />
              {profile.location}
            </div>
          </Card>

          <Card className="p-6 sm:p-8" bg="bg-lime">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap size={20} aria-hidden="true" />
              <h3 className="font-display font-bold text-lg">Education</h3>
            </div>
            {education.map((ed) => (
              <div key={ed.school}>
                <p className="font-bold">{ed.school}</p>
                <p className="text-sm">{ed.degree}</p>
                <p className="text-sm font-semibold mt-1">{ed.period}</p>
              </div>
            ))}
          </Card>

          <Card className="p-6 sm:p-8" bg="bg-yellow">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb size={20} aria-hidden="true" />
              <h3 className="font-display font-bold text-lg">Fun Facts</h3>
            </div>
            <ul className="space-y-2 text-sm">
              {funFacts.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden="true">▸</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {stats.map((s, i) => {
              const colors = ["bg-blue text-white", "bg-coral", "bg-orange", "bg-white dark:bg-ink"];
              return (
                <Card
                  key={s.label}
                  bg={colors[i % colors.length]}
                  className="p-5 sm:p-6 text-center flex flex-col justify-center min-h-[130px]"
                >
                  <p className="font-display font-extrabold text-3xl sm:text-4xl">
                    {s.value}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold mt-1">
                    {s.label}
                  </p>
                </Card>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
