import { LuInstagram } from "react-icons/lu";
import { RiTelegramLine } from "react-icons/ri";
import { VscGithub } from "react-icons/vsc";
import { socials } from "../../public/dt";

const items = [
  { label: "Instagram", href: socials.instagram, Icon: LuInstagram },
  { label: "Telegram", href: socials.telegram, Icon: RiTelegramLine },
  { label: "GitHub", href: socials.github, Icon: VscGithub },
];

export default function Socials() {
  return (
    <div className="container-shell flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] py-6">
      <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
        Follow me
      </p>
      <div className="flex items-center gap-3">
        {items.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-muted transition-colors duration-300 hover:text-accent"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
