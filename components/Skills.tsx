import {
  Code2,
  LayoutTemplate,
  Server,
  BrainCircuit,
  Database,
  Cloud,
  Wrench,
} from "lucide-react";
import { skillGroups } from "@/lib/data";
import Card from "./ui/Card";
import ProgressBar from "./ui/ProgressBar";
import Reveal from "./ui/Reveal";

const iconMap: Record<string, React.ElementType> = {
  "Programming Languages": Code2,
  Frontend: LayoutTemplate,
  Backend: Server,
  "AI & ML": BrainCircuit,
  Databases: Database,
  Cloud: Cloud,
  Tools: Wrench,
};

const bgMap: Record<string, string> = {
  yellow: "bg-yellow",
  blue: "bg-blue text-white",
  coral: "bg-coral",
  lime: "bg-lime",
  orange: "bg-orange",
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-white dark:bg-ink border-y-3 border-ink dark:border-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <Reveal>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl mb-3">
            Skills
          </h2>
          <div className="w-20 h-2 bg-coral border-2 border-ink dark:border-white mb-10" />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => {
            const Icon = iconMap[group.category] ?? Code2;
            return (
              <Reveal key={group.category} delay={(i % 3) * 0.08}>
                <Card className="p-6 h-full flex flex-col">
                  <div
                    className={`w-11 h-11 flex items-center justify-center border-3 border-ink rounded-brut mb-4 ${bgMap[group.color]}`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-4">
                    {group.category}
                  </h3>
                  <div className="space-y-4">
                    {group.skills.map((s) => (
                      <ProgressBar
                        key={s.name}
                        label={s.name}
                        value={s.level}
                        color={group.color as any}
                      />
                    ))}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
