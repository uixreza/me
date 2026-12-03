import type { Technology } from "@/data/technologies";

export default function TechnologyItem({ technology }: { technology: Technology }) {
  const Icon = technology.icon;

  return (
    <li className="group flex items-center gap-3 border-t border-[var(--border)] py-4 transition-colors duration-300">
      <Icon
        aria-hidden="true"
        className="h-5 w-5 flex-shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-accent"
      />
      <span className="text-sm font-medium tracking-tight transition-colors duration-300 group-hover:text-accent">
        {technology.name}
      </span>
    </li>
  );
}
