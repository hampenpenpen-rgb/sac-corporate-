interface SectionHeadingProps {
  overline?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  overline,
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "text-center" : ""} ${className}`}
    >
      {overline && (
        <p className="text-accent text-xs tracking-[0.25em] uppercase mb-4">
          {overline}
        </p>
      )}
      <h2 className="text-2xl lg:text-3xl font-light text-primary tracking-wider leading-snug ja-text mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-secondary text-sm lg:text-base leading-relaxed ja-text max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
