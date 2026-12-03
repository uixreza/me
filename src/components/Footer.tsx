import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { footerNavigation } from "@/data/navigation";
import { email, socials } from "../../public/dt";

const externalLinks = [
  { label: "GitHub", href: socials.github },
  { label: "Telegram", href: socials.telegram },
  { label: "Instagram", href: socials.instagram },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="container-shell py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-[-0.05em]">
              REZA<span className="text-accent">.</span>
            </p>
            <p className="text-muted mt-3 max-w-sm text-sm leading-relaxed">
              Stand out from the crowd. Thoughtful interfaces, resilient
              systems, and the details in between.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted inline-flex items-center gap-2 text-sm transition-colors duration-300 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
              Elsewhere
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${email}`}
                  className="text-muted inline-flex items-center gap-2 text-sm transition-colors duration-300 hover:text-accent"
                >
                  {email}
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
              {externalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted inline-flex items-center gap-2 text-sm transition-colors duration-300 hover:text-accent"
                  >
                    {link.label}
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-muted mt-12 flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Reza Kamali. All rights reserved.</p>
          <p>Built with Next.js and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
