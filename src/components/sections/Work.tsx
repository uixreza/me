import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "@/components/UI/Reveal";
import SectionHeading from "@/components/UI/SectionHeading";
import { contributions } from "../../../public/dt";

export default function Work() {
  return (
    <section id="work" className="section border-t border-[var(--border)]">
      <div className="container-shell">
        <SectionHeading
          eyebrow="03 / Selected work"
          title={
            <>
              Selected <span className="accent">work.</span>
            </>
          }
          description="A few products and platforms I contributed to. Each entry opens a short case study."
        />

        <div className="mt-16">
          {contributions.map((project, index) => (
            <Reveal key={project.ref}>
              <Link
                href={`/companies/${project.ref}`}
                className="group grid gap-4 border-t border-[var(--border)] py-6 transition-colors duration-300 hover:border-accent md:grid-cols-12 md:items-center md:gap-8"
              >
                <span className="text-[0.68rem] font-bold tabular-nums text-accent md:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="md:col-span-6">
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent md:text-2xl">
                    {project.Name}
                  </h3>
                  <p className="text-muted mt-1.5 text-sm">{project.Title}</p>
                </div>
                <p className="text-muted text-xs uppercase tracking-[0.12em] md:col-span-3 md:text-right">
                  {project.Time}
                </p>
                <FiArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 justify-self-end text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
