import type { Metadata } from "next";
import { contributions, email, socials } from "../../../../public/dt";
import {
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineMail,
  HiOutlineSparkles,
} from "react-icons/hi";
import { BackToHome } from "@/components/UI/Buttons";
import DownloadResumeButton from "@/components/UI/DownloadResumeButton";

export const metadata: Metadata = {
  title: "Resume | Reza Kamali",
  description: "A concise resume of Reza Kamali's development experience and skills.",
};

const skills = [
  { group: "Front-End", items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Redux"] },
  { group: "Back-End", items: ["Nest.js", "Node.js", "REST APIs"] },
  { group: "Mobile", items: ["React Native", "Flutter"] },
  { group: "Tools", items: ["Git", "PostgreSQL", "Docker", "Figma"] },
];

export default function ResumePage() {
  return (
    <main className="pt-28 pb-24">
      <div className="container-shell">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <BackToHome />
          <DownloadResumeButton />
        </div>

        <article
          id="resume-document"
          className="mt-6 border border-[var(--border)] bg-[var(--bg-70)] print:border-none"
        >
          <header className="border-b border-[var(--border)] p-6 print:p-4 sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row">
              <div>
                <h1 className="font-display text-3xl font-bold tracking-[-0.04em] print:text-2xl">
                  Reza Kamali
                </h1>
                <p className="text-accent mt-1 text-sm font-semibold print:text-xs">
                  Full-Stack Developer
                </p>
                <p className="text-muted mt-3 max-w-md text-sm leading-relaxed print:text-[11px]">
                  Web and app developer focused on digital experiences that
                  combine clear interfaces with reliable functionality.
                </p>
              </div>
              <div className="text-muted flex flex-col gap-1.5 text-xs print:text-[10px]">
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineMail className="h-4 w-4" aria-hidden="true" />
                  {email}
                </span>
                <a href={socials.github} target="_blank" rel="noopener noreferrer">
                  {socials.github.replace("https://", "")}
                </a>
                <a href={socials.telegram} target="_blank" rel="noopener noreferrer">
                  {socials.telegram.replace("https://", "")}
                </a>
                <span className="mt-1 inline-flex w-fit items-center gap-2 border border-[var(--border)] px-2.5 py-1 uppercase tracking-[0.12em] text-accent">
                  <span className="status-dot" aria-hidden="true" />
                  Available for work
                </span>
              </div>
            </div>
          </header>

          <div className="grid gap-8 p-6 print:gap-4 print:p-4 md:grid-cols-[1fr_220px] sm:p-8">
            <div className="space-y-8 print:space-y-4">
              <section>
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-accent">
                  <HiOutlineSparkles className="h-4 w-4" aria-hidden="true" />
                  Summary
                </h2>
                <p className="text-muted mt-3 text-sm leading-6 print:text-[11px] print:leading-4">
                  Full-stack developer with hands-on experience across freelance
                  projects, startups, and remote teams. I build scalable web
                  applications with a strong focus on clean UI, performance, and
                  maintainable code.
                </p>
              </section>

              <section>
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-accent">
                  <HiOutlineBriefcase className="h-4 w-4" aria-hidden="true" />
                  Experience
                </h2>
                <div className="mt-4 space-y-5 print:space-y-2">
                  {contributions.map((job) => (
                    <div
                      key={job.ref}
                      className="relative border-l border-[var(--border)] pl-4"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[4px] top-1.5 h-2 w-2 rounded-full bg-accent"
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <h3 className="text-sm font-semibold print:text-xs">
                          {job.Name}
                        </h3>
                        <span className="text-muted text-xs print:text-[10px]">
                          {job.Time}
                        </span>
                      </div>
                      <p className="text-accent mt-0.5 text-xs font-medium print:text-[10px]">
                        {job.Title} • {job.Role}
                      </p>
                      <p className="text-muted mt-1 text-xs leading-5 print:text-[10px] print:leading-3">
                        {job.Desc[0]}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-8 print:space-y-4">
              <section>
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-accent">
                  <HiOutlineAcademicCap className="h-4 w-4" aria-hidden="true" />
                  Skills
                </h2>
                <div className="mt-4 space-y-4 print:space-y-2">
                  {skills.map((skill) => (
                    <div key={skill.group}>
                      <p className="text-muted text-xs font-semibold uppercase tracking-[0.1em] print:text-[10px]">
                        {skill.group}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {skill.items.map((item) => (
                          <span key={item} className="chip print:px-1.5 print:py-0.5">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-accent">
                  Languages
                </h2>
                <div className="text-muted mt-4 space-y-1.5 text-xs print:text-[10px]">
                  <div className="flex items-center justify-between">
                    <span>Persian</span>
                    <span className="opacity-60">Native</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>English</span>
                    <span className="opacity-60">Fluent</span>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
