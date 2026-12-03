import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
  icon?: React.ReactNode;
  ariaLabel?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  icon,
  ariaLabel,
}: ButtonProps) {
  const classes = `btn ${variant === "primary" ? "btn-primary" : "btn-ghost"} ${className}`.trim();

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={classes}>
      {children}
      {icon}
    </Link>
  );
}
