import Reveal from "@/components/UI/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-6 max-w-5xl">{title}</h2>
      {description ? (
        <p className="text-muted mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
