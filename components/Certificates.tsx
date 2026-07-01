import Image from "next/image";
import { Award } from "lucide-react";
import { certificates } from "@/lib/data";
import Card from "./ui/Card";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";

export default function Certificates() {
  return (
    <section id="certificates" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <Reveal>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl mb-3">
          Certificates
        </h2>
        <div className="w-20 h-2 bg-yellow border-2 border-ink dark:border-white mb-10" />
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {certificates.map((c, i) => (
          <Reveal key={c.title} delay={(i % 3) * 0.08}>
            <Card className="flex flex-col h-full overflow-hidden">
              <div className="relative w-full aspect-[4/3] border-b-3 border-ink dark:border-white bg-orange">
                <Image
                  src={c.image}
                  alt={`${c.title} certificate`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start gap-2 mb-1">
                  <Award size={18} className="text-coral shrink-0 mt-0.5" aria-hidden="true" />
                  <h3 className="font-display font-bold text-lg">{c.title}</h3>
                </div>
                <p className="text-sm font-semibold text-ink/70 dark:text-white/70 mb-4">
                  {c.issuer}
                </p>
                <div className="mt-auto">
                  <Button href={c.url} variant="yellow" className="w-full">
                    View Certificate
                  </Button>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
