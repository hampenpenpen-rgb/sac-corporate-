import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  overline?: string;
  title: string;
  subtitle?: string;
}

export function PageHero({ overline, title, subtitle }: PageHeroProps) {
  return (
    <section className="pt-32 lg:pt-40 pb-16 lg:pb-24 bg-surface border-b border-border">
      <Container>
        <div className="max-w-2xl">
          {overline && (
            <p className="text-accent text-xs tracking-[0.25em] uppercase mb-4">
              {overline}
            </p>
          )}
          <h1 className="text-3xl lg:text-4xl font-light text-primary tracking-wider leading-snug ja-text mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-secondary text-sm lg:text-base leading-relaxed ja-text">
              {subtitle}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
