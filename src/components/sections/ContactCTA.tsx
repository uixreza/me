import { FiArrowUpRight } from "react-icons/fi";
import Button from "@/components/UI/Button";
import Reveal from "@/components/UI/Reveal";

export default function ContactCTA() {
  return (
    <section className="section border-t border-[var(--border)]">
      <div className="container-shell">
        <Reveal>
          <p className="eyebrow">05 / Contact</p>
          <h2 className="section-title mt-6 max-w-5xl">
            Let&apos;s build something <span className="accent">great.</span>
          </h2>
          <p className="text-muted mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
            Have an idea, a project, or an interesting opportunity? Let&apos;s talk.
          </p>
          <div className="mt-10">
            <Button href="/contact" icon={<FiArrowUpRight aria-hidden="true" />}>
              Get in touch
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
