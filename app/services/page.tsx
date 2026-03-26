import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/features/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Services",
  description: "SACの3つのサービス：再流通事業、再販コンサルティング、AI業務効率化支援。",
};

const services = [
  {
    id: "secondary",
    number: "01",
    en: "Secondary Distribution",
    ja: "再流通事業",
    description: "メディア商材を中心とした再流通事業。市場性、在庫回転、販売設計を踏まえ、継続的な収益化を追求します。",
    details: [
      "市場性・トレンドの継続的なモニタリング",
      "在庫回転を意識した仕入れ・出品設計",
      "プラットフォームごとの販売最適化",
      "収益データをもとにした継続改善",
    ],
    image: "/images/service-secondary.png",
  },
  {
    id: "resale",
    number: "02",
    en: "Resale Consulting",
    ja: "再販コンサルティング",
    description: "再販ビジネスの立ち上げから運用改善までを支援。商材選定、出品設計、運用導線、改善視点まで、実務に即して伴走します。",
    details: [
      "ビジネス立ち上げの初期設計・商材選定",
      "出品・価格・運用フローの構築",
      "KPI設定と定期的な改善レビュー",
      "実務に即した継続的な伴走支援",
    ],
    image: "/images/service-resale.png",
  },
  {
    id: "ai",
    number: "03",
    en: "AI Workflow Optimization",
    ja: "AI業務効率化支援",
    description: "AIを活用し、日々の業務をより速く、より軽く。反復作業の削減、業務設計の見直し、自動化導入までを支援します。",
    details: [
      "業務フローの現状整理と改善余地の特定",
      "AIツールの選定・導入設計",
      "反復作業の自動化実装",
      "運用定着までのフォローアップ",
    ],
    image: "/images/service-ai.png",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        overline="Services"
        title="サービス"
        subtitle="再流通、再販支援、AI業務効率化。実務起点の3つのサービスを提供しています。"
      />

      <section className="py-24 lg:py-36 bg-bg">
        <Container>
          <div className="space-y-24 lg:space-y-36">
            {services.map((service, i) => (
              <div
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
              >
                {/* Image + label side */}
                <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:col-start-8 lg:row-start-1" : ""}`}>
                  <div className="sticky top-32">
                    {/* Image */}
                    <div className="relative w-full aspect-[4/3] overflow-hidden mb-8">
                      <Image
                        src={service.image}
                        alt={service.ja}
                        fill
                        className="object-cover object-center opacity-80"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent" />
                    </div>
                    <span className="text-accent/30 text-6xl font-light tracking-wider block mb-2">
                      {service.number}
                    </span>
                    <p className="text-accent-soft text-xs tracking-widest mb-2">
                      {service.en}
                    </p>
                    <h2 className="text-2xl font-light text-primary tracking-wider ja-text">
                      {service.ja}
                    </h2>
                  </div>
                </div>

                {/* Content side */}
                <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <p className="text-secondary text-sm lg:text-base leading-relaxed ja-text mb-10">
                    {service.description}
                  </p>

                  <div className="border-t border-border pt-8">
                    <p className="text-accent text-xs tracking-widest uppercase mb-6">
                      Service Details
                    </p>
                    <ul className="space-y-3">
                      {service.details.map((detail, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span className="w-px h-4 bg-accent flex-shrink-0 mt-1" />
                          <span className="text-secondary text-sm leading-relaxed ja-text">
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
