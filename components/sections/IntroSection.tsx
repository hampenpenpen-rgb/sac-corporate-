"use client";
import { Container } from "@/components/ui/Container";
import { useInView } from "@/hooks/useInView";

export function IntroSection() {
  const { ref: leftRef, inView: leftIn } = useInView(0.2);
  const { ref: rightRef, inView: rightIn } = useInView(0.2);
  const { ref: lineRef, inView: lineIn } = useInView(0.3);

  return (
    <section className="py-28 lg:py-40 bg-surface overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left: quote */}
          <div className="lg:col-span-5" ref={leftRef}>
            <div
              className="w-px bg-accent mb-8 origin-top transition-all duration-1000"
              style={{ height: leftIn ? 64 : 0, opacity: leftIn ? 1 : 0 }}
            />
            <blockquote
              className="text-2xl lg:text-[2rem] xl:text-[2.5rem] font-light text-primary leading-snug tracking-wider ja-text transition-all duration-1000 delay-300"
              style={{
                opacity: leftIn ? 1 : 0,
                transform: leftIn ? "translateY(0)" : "translateY(24px)",
              }}
            >
              収益と効率は、
              <br />
              <span className="text-accent">設計で変わる。</span>
            </blockquote>
          </div>

          {/* Right: body + stats */}
          <div className="lg:col-span-7" ref={rightRef}>
            <p
              className="text-secondary text-sm lg:text-base leading-relaxed ja-text transition-all duration-700 delay-200"
              style={{
                opacity: rightIn ? 1 : 0,
                transform: rightIn ? "translateX(0)" : "translateX(24px)",
              }}
            >
              SACは、再流通の現場で培った運用知見と、AIを活用した業務設計の視点を掛け合わせ、
              事業の収益性と実行力を高める支援を行っています。
            </p>

            <div ref={lineRef} className="mt-10 mb-8 overflow-hidden">
              <div
                className="h-px bg-border transition-all duration-1000 delay-[400ms]"
                style={{ width: lineIn ? "100%" : "0%" }}
              />
            </div>

            <div className="grid grid-cols-3 gap-6">
              {[
                { num: "03", label: "事業領域", delay: 0 },
                { num: "100%", label: "現場起点", delay: 150 },
                { num: "—", label: "実務伴走", delay: 300 },
              ].map((item) => (
                <div
                  key={item.label}
                  className="transition-all duration-700"
                  style={{
                    opacity: rightIn ? 1 : 0,
                    transform: rightIn ? "translateY(0)" : "translateY(16px)",
                    transitionDelay: `${500 + item.delay}ms`,
                  }}
                >
                  <p className="text-accent text-2xl font-light tracking-wider mb-1">{item.num}</p>
                  <p className="text-secondary text-xs tracking-wider ja-text">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
