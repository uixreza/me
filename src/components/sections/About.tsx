import Reveal from "@/components/UI/Reveal";
import SectionHeading from "@/components/UI/SectionHeading";
import { aboutContent } from "@/data/about";

function FocusList({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li
          key={item}
          className="flex items-baseline gap-4 border-t border-[var(--border)] py-3.5"
        >
          <span className="text-[0.65rem] font-semibold tabular-nums text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-sm leading-snug text-[var(--text-60)]">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  return (
    <section id="about" className="section container-shell">
      <SectionHeading
        eyebrow="01 / About"
        title={
          <>
            More than <span className="accent">just code.</span>
          </>
        }
      />

      <div className="mt-14 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-display text-2xl leading-snug tracking-[-0.02em] md:text-3xl">
              {aboutContent.introduction}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-muted mt-8 max-w-2xl text-base leading-relaxed md:text-lg">
              {aboutContent.philosophy}
            </p>
          </Reveal>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:col-span-5">
          <Reveal delay={80}>
            <p className="mb-5 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
              Professional focus
            </p>
            <FocusList items={aboutContent.professionalFocus} />
          </Reveal>
          <Reveal delay={180}>
            <p className="mb-5 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
              Personal approach
            </p>
            <FocusList items={aboutContent.personalApproach} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
