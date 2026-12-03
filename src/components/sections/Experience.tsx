import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "@/components/UI/Reveal";
import SectionHeading from "@/components/UI/SectionHeading";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section border-t border-[var(--border)]">
      <div className="container-shell">
        <SectionHeading
          eyebrow="02 / Experience"
          title={
            <>
              The journey <span className="accent">so far.</span>
            </>
          }
          description="A timeline of roles, responsibilities, and the work that shaped my approach to building software."
        />

        <div className="mt-16">
          {experiences.map((item, index) => (
            <Reveal key={item.id}>
              <article className="group relative grid gap-6 border-t border-[var(--border)] py-10 transition-colors duration-300 hover:border-accent md:grid-cols-12 md:gap-8 md:py-12">
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full"
                />

                <div className="md:col-span-4">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <div>
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-accent">
                        {item.period}
                      </p>
                      {item.location ? (
                        <p className="text-muted mt-2 text-xs uppercase tracking-[0.12em]">
                          {item.location}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-8">
                  <p className="text-muted text-[0.68rem] font-bold uppercase tracking-[0.18em]">
                    {String(index + 1).padStart(2, "0")} / {item.company}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] md:text-3xl">
                    {item.position}
                  </h3>
                  <p className="text-muted mt-5 max-w-3xl leading-relaxed">
                    {item.description}
                  </p>

                  {item.responsibilities.length > 0 ? (
                    <ul className="mt-6 space-y-2.5">
                      {item.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-60)]"
                        >
                          <span aria-hidden="true" className="mt-2 h-px w-4 flex-shrink-0 bg-accent" />
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {item.technologies.length > 0 ? (
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Technologies used at ${item.company}`}>
                      {item.technologies.map((technology) => (
                        <li key={technology} className="chip">
                          {technology}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {item.notableAchievements.length > 0 ? (
                    <div className="mt-6">
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">
                        Notable achievements
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-[var(--text-60)]">
                        {item.notableAchievements.map((achievement) => (
                          <li key={achievement}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {item.links && item.links.length > 0 ? (
                    <div className="mt-6 flex flex-wrap gap-4">
                      {item.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted transition-colors duration-300 hover:text-accent"
                        >
                          {link.label}
                          <FiArrowUpRight aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
