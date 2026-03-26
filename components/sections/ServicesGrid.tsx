"use client";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/features/ServiceCard";
import { useInView } from "@/hooks/useInView";

const services = [
  {
    number: "01",
    en: "Secondary Distribution",
    ja: "再流通事業",
    description: "メディア商材を中心とした再流通事業。市場性、在庫回転、販売設計を踏まえ、継続的な収益化を追求します。",
    href: "/services#secondary",
    image: "/images/service-secondary.png",
  },
  {
    number: "02",
    en: "Resale Consulting",
    ja: "再販支援",
    description: "再販ビジネスの立ち上げから運用改善までを支援。商材選定、出品設計、運用導線、改善視点まで、実務に即して伴走します。",
    href: "/services#resale",
    image: "/images/service-resale.png",
  },
  {
    number: "03",
    en: "AI Workflow Optimization",
    ja: "AI業務効率化",
    description: "AIを活用し、日々の業務をより速く、より軽く。反復作業の削減、業務設計の見直し、自動化導入までを支援します。",
    href: "/services#ai",
    image: "/images/service-ai.png",
  },
];

export function ServicesGrid() {
  const { ref: headRef, inView: headIn } = useInView(0.2);
  const { ref: gridRef, inView: gridIn } = useInView(0.1);

  return (
    <section className="py-28 lg:py-40 bg-bg overflow-hidden">
      <Container>
        <div
          ref={headRef}
          className="transition-all duration-700"
          style={{
            opacity: headIn ? 1 : 0,
            transform: headIn ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <SectionHeading
            overline="Services"
            title="3つのサービス"
            subtitle="再流通、再販支援、AI業務効率化。SACは、実務起点で3つのサービスを提供しています。"
            className="mb-16"
          />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {services.map((service, i) => (
            <div
              key={service.number}
              className="transition-all duration-700"
              style={{
                opacity: gridIn ? 1 : 0,
                transform: gridIn ? "translateY(0)" : "translateY(40px)",
                transitionDelay: `${i * 120}ms`,
              }}
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
