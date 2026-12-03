import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import Button from "@/components/UI/Button";
import { heroTechnologies } from "@/data/technologies";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden"
    >
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-art" />
        <div className="hero-veil" />
        <div className="hero-fade" />
      </div>

      <div className="container-shell relative z-10 flex flex-1 flex-col justify-center pb-36 pt-36 lg:pb-40 lg:pt-44">
        <div className="max-w-4xl">
          <p className="hero-reveal hero-reveal-1 eyebrow">WEB DEVELOPER / FULL-STACK</p>

          <h1
            id="hero-heading"
            className="mt-7 font-display text-[clamp(3.2rem,9vw,8.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.06em]"
          >
            <span className="hero-reveal hero-reveal-2 block">I BUILD</span>
            <span className="hero-reveal hero-reveal-3 hero-green block text-accent">
              DIGITAL
            </span>
            <span className="hero-reveal hero-reveal-4 block">
              EXPERIENCES<span className="hero-green text-accent">.</span>
            </span>
          </h1>

          <p className="hero-reveal hero-reveal-5 text-muted mt-8 max-w-xl text-base leading-relaxed md:text-lg">
            I design and develop thoughtful, high-performance web experiences —
            from interface to backend.
          </p>

          <div className="hero-reveal hero-reveal-6 mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              href="/experience"
              className="hero-green"
              icon={<FiArrowUpRight aria-hidden="true" />}
            >
              Explore my work
            </Button>
            <Button href="/contact" variant="ghost">
              Get in touch
            </Button>
          </div>
        </div>
      </div>

      <div className="container-shell relative z-10 pb-8 lg:pb-10">
        <div className="flex flex-col gap-6 border-t border-[var(--border)] pt-5 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {heroTechnologies.map((technology, index) => {
              const Icon = technology.icon;
              return (
                <li key={technology.name} className="flex items-center gap-5">
                  <span className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--text-60)] transition-colors duration-300 hover:text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {technology.name}
                  </span>
                  {index < heroTechnologies.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="hidden h-3 w-px bg-[var(--border)] sm:block"
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="hero-reveal hero-reveal-7 flex items-center gap-4">
            <span aria-hidden="true" className="hidden h-px w-16 bg-[var(--border)] sm:block lg:w-24" />
            <Link
              href="#about"
              className="inline-flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[var(--text-60)] transition-colors duration-300 hover:text-accent"
            >
              Scroll to explore
              <span className="scroll-arrow" aria-hidden="true">
                <FiArrowDown className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
