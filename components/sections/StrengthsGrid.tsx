"use client";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/hooks/useInView";

const strengths = [
  {
    number: "01",
    title: "現場起点",
    description: "理論だけでなく、実際の現場運用から積み上げた知見をベースに提案します。",
    icon: "◈",
  },
  {
    number: "02",
    title: "収益と運用の両立",
    description: "収益性を高めながら、持続可能な運用が成立する設計を重視します。",
    icon: "◈",
  },
  {
    number: "03",
    title: "小さく始めて強くする",
    description: "大きく投資する前に、小さく試して確かめる。確実性の高い改善を積み重ねます。",
    icon: "◈",
  },
  {
    number: "04",
    title: "AIを実装まで落とす",
    description: "AI活用を提案だけで終わらせず、実際に業務に組み込まれるまで伴走します。",
    icon: "◈",
  },
];

export function StrengthsGrid() {
  const { ref: headRef, inView: headIn } = useInView(0.2);
  const { ref: gridRef, inView: gridIn } = useInView(0.1);

  return (
    <section className="py-28 lg:py-40 bg-surface overflow-hidden">
      <Container>
        <div
          ref={headRef}
          className="transition-all duration-700"
          style={{
            opacity: headIn ? 1 : 0,
            transform: headIn ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <SectionHeading overline="Strengths" title="SACの強み" className="mb-16" />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border">
          {strengths.map((item, i) => (
            <div
              key={item.number}
              className="group bg-surface p-8 lg:p-10 hover:bg-surface2 transition-colors duration-300 overflow-hidden relative"
              style={{
                opacity: gridIn ? 1 : 0,
                transform: gridIn ? "translateY(0)" : "translateY(32px)",
                transition: `opacity 0.7s ease ${i * 100}ms, transform 0.7s ease ${i * 100}ms, background-color 0.3s`,
              }}
            >
              {/* Hover accent line */}
              <div className="absolute top-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-500" />

              <span className="text-accent text-xs tracking-[0.3em] font-light block mb-5">
                {item.number}
              </span>
              <h3 className="text-primary text-base font-light tracking-wider ja-text mb-3">
                {item.title}
              </h3>
              <p className="text-secondary text-sm leading-relaxed ja-text">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
