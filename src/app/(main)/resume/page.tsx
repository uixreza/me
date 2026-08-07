import { contributions, email, socials } from "../../../../public/dt";
import {
  HiOutlineMail,
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineSparkles,
} from "react-icons/hi";
import { FiDownload } from "react-icons/fi";
import { IoArrowBackCircle } from "react-icons/io5";
import Link from "next/link";
import DownloadResumeButton from "@/components/UI/DownloadResumeButton";

export default function ResumePage() {
  const skills = [
    {
      group: "Front-End",
      items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Redux"],
    },
    {
      group: "Back-End",
      items: ["Nest.js", "Node.js", "REST APIs"],
    },
    {
      group: "Mobile",
      items: ["React Native", "Flutter"],
    },
    {
      group: "Tools",
      items: ["Git", "PostgreSQL", "Docker", "Figma"],
    },
  ];

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Resume Toolbar */}
      <div className="flex flex-row items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-50)]/30 hover:bg-[var(--bg-50)]/50 backdrop-blur-md rounded-full text-xs sm:text-sm transition-all group">
          <IoArrowBackCircle className="text-lg sm:text-xl group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Home</span>
        </Link>
        <DownloadResumeButton />
      </div>

      {/* Resume Document */}
      <div
        id="resume-document"
        className="bg-[var(--bg-70)] shadow-xl rounded-2xl overflow-hidden border border-[var(--foreground)]/5">
        {/* Header */}
        <div className="relative bg-gradient-to-br from-blue-500/15 via-purple-500/10 to-transparent p-6 sm:p-8 pb-5 print:p-4 print:pb-2">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4 print:gap-2">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight print:text-2xl">
                Reza Kamali
              </h1>
              <p className="text-blue-500 font-semibold mt-1 print:text-sm">
                Full-Stack Developer
              </p>
              <p className="opacity-60 text-sm mt-2 max-w-md print:text-[11px] print:mt-1 print:leading-4">
                Web & App developer from Iran crafting digital experiences that
                combine beautiful design with powerful functionality.
              </p>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-1.5 text-xs opacity-70 print:text-[10px] print:gap-1">
              <span className="inline-flex items-center gap-1.5">
                <HiOutlineMail className="w-4 h-4" />
                {email}
              </span>
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-100 transition-opacity">
                {socials.github.replace("https://", "")}
              </a>
              <a
                href={socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-100 transition-opacity">
                {socials.telegram.replace("https://", "")}
              </a>
              <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-1 bg-green-500/10 text-green-500 rounded-full">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                Available for work
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-6 p-6 sm:p-8 print:p-4 print:gap-4">
          {/* Main Column */}
          <div className="space-y-6 print:space-y-4">
            {/* Summary */}
            <section>
              <h2 className="flex items-center gap-2 font-bold mb-2 text-sm uppercase tracking-wider opacity-70">
                <HiOutlineSparkles className="w-4 h-4" />
                Summary
              </h2>
              <p className="text-sm leading-6 opacity-70 print:text-[11px] print:leading-4">
                Full-stack developer with hands-on experience across freelance
                projects, startups, and remote teams. I build scalable web
                applications and mobile apps with a strong focus on clean UI,
                performance, and maintainable code.
              </p>
            </section>

            {/* Experience */}
            <section>
              <h2 className="flex items-center gap-2 font-bold mb-3 text-sm uppercase tracking-wider opacity-70">
                <HiOutlineBriefcase className="w-4 h-4" />
                Experience
              </h2>
              <div className="space-y-4 print:space-y-2">
                {contributions.map((job) => (
                  <div
                    key={job.ref}
                    className="relative pl-4 border-l-2 border-[var(--foreground)]/10 hover:border-blue-500/50 transition-colors">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-blue-500"></div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <h3 className="font-semibold text-sm print:text-xs">
                        {job.Name}
                      </h3>
                      <span className="text-xs opacity-50 print:text-[10px]">
                        {job.Time}
                      </span>
                    </div>
                    <p className="text-xs text-blue-500 font-medium mt-0.5 print:text-[10px]">
                      {job.Title} • {job.Role}
                    </p>
                    <p className="text-xs leading-5 opacity-60 mt-1 line-clamp-2 print:text-[10px] print:leading-3 print:mt-0">
                      {job.Desc[0]}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Side Column */}
          <div className="space-y-6 print:space-y-4">
            {/* Skills */}
            <section>
              <h2 className="flex items-center gap-2 font-bold mb-3 text-sm uppercase tracking-wider opacity-70 print:text-xs print:mb-2">
                <HiOutlineAcademicCap className="w-4 h-4" />
                Skills
              </h2>
              <div className="space-y-3 print:space-y-2">
                {skills.map((skill) => (
                  <div key={skill.group}>
                    <p className="text-xs font-semibold opacity-60 mb-1.5 print:text-[10px] print:mb-1">
                      {skill.group}
                    </p>
                    <div className="flex flex-wrap gap-1.5 print:gap-1">
                      {skill.items.map((item) => (
                        <span
                          key={item}
                          className="px-2 py-1 text-[11px] bg-[var(--bg-50)]/50 backdrop-blur-sm rounded-lg opacity-80 print:text-[10px] print:px-1.5 print:py-0.5">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Languages */}
            <section>
              <h2 className="font-bold mb-3 text-sm uppercase tracking-wider opacity-70 print:text-xs print:mb-2">
                Languages
              </h2>
              <div className="space-y-1.5 text-xs opacity-70 print:text-[10px] print:space-y-1">
                <div className="flex items-center justify-between">
                  <span>Persian</span>
                  <span className="opacity-50">Native</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>English</span>
                  <span className="opacity-50">Fluent</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}