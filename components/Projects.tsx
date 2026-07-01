import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import Reveal from "./ui/Reveal";

const badgeColors = ["yellow", "blue", "coral", "lime", "orange"] as const;

export default function Projects() {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <Reveal>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl mb-3">
          Projects
        </h2>
        <div className="w-20 h-2 bg-lime border-2 border-ink dark:border-white mb-10" />
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.08}>
            <Card className="flex flex-col h-full overflow-hidden" hover>
              <div className="relative w-full aspect-[16/10] border-b-3 border-ink dark:border-white bg-blue">
                <Image
                  src={p.thumbnail}
                  alt={`${p.title} project thumbnail`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display font-bold text-xl mb-2">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink/80 dark:text-white/80 mb-4 flex-1">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map((t, idx) => (
                    <Badge key={t} color={badgeColors[idx % badgeColors.length]}>
                      {t}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} source code on GitHub`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 text-sm font-display font-bold px-3 py-2 border-3 border-ink dark:border-white rounded-brut bg-ink text-white dark:bg-white dark:text-ink shadow-brut-sm hover:shadow-brut-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                  >
                    <Github size={16} aria-hidden="true" /> Code
                  </a>
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} live demo`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 text-sm font-display font-bold px-3 py-2 border-3 border-ink dark:border-white rounded-brut bg-blue text-white shadow-brut-sm hover:shadow-brut-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                  >
                    <ExternalLink size={16} aria-hidden="true" /> Live
                  </a>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
