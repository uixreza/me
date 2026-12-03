import Reveal from "@/components/UI/Reveal";
import SectionHeading from "@/components/UI/SectionHeading";
import TechnologyItem from "@/components/UI/TechnologyItem";
import { technologyCategories } from "@/data/technologies";

export default function TechStack() {
  return (
    <section id="tech-stack" className="section border-t border-[var(--border)]">
      <div className="container-shell">
        <SectionHeading
          eyebrow="04 / Tech Stack"
          title={
            <>
              Tools of the <span className="accent">trade.</span>
            </>
          }
          description="A curated toolkit — the technologies I reach for when shaping interfaces, services, and the space between them."
        />

        <div className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {technologyCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 80}>
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-4">
                <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-accent">
                  {category.label}
                </h3>
                <span className="text-[0.65rem] tabular-nums text-muted">
                  {String(index + 1).padStart(2, "0")} / {String(technologyCategories.length).padStart(2, "0")}
                </span>
              </div>
              <ul>
                {category.items.map((technology) => (
                  <TechnologyItem key={technology.name} technology={technology} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
