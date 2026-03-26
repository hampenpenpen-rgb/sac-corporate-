"use client";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useInView } from "@/hooks/useInView";

export function AboutPreview() {
  const { ref: sectionRef, inView } = useInView(0.15);

  return (
    <section className="py-28 lg:py-40 bg-bg overflow-hidden" ref={sectionRef}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left */}
          <div
            className="lg:col-span-5 transition-all duration-700"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(-32px)",
            }}
          >
            <p className="text-accent text-xs tracking-[0.25em] uppercase mb-4">About SAC</p>
            <h2 className="text-2xl lg:text-3xl font-light text-primary tracking-wider leading-snug ja-text mb-8">
              流通・再販・業務設計を軸に、
              <br />
              事業を前に進める。
            </h2>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm text-accent-soft hover:text-accent tracking-widest transition-colors duration-300 group"
            >
              <span>About SAC</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-1 transition-transform duration-300">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </Link>
          </div>

          {/* Right */}
          <div
            className="lg:col-span-7 transition-all duration-700 delay-200"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(32px)",
            }}
          >
            {/* Animated left border */}
            <div className="relative pl-8 lg:pl-12">
              <div
                className="absolute left-0 top-0 w-px bg-accent transition-all duration-1000 delay-500 origin-top"
                style={{ height: inView ? "100%" : "0%" }}
              />
              <p className="text-secondary text-sm lg:text-base leading-relaxed ja-text mb-8">
                SACは、流通・再販・業務設計を軸に、事業の収益化と効率化を支援する会社です。
                個人から小規模事業者まで、現場に近い課題に対して、実行可能な改善策を設計・提供します。
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { label: "Mission", text: "収益構造を整え、実行しやすい業務へ変える。" },
                  { label: "Vision", text: "実務に強い仕組みで、小さな事業の可能性を広げる。" },
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className="transition-all duration-700"
                    style={{
                      opacity: inView ? 1 : 0,
                      transform: inView ? "translateY(0)" : "translateY(16px)",
                      transitionDelay: `${600 + i * 150}ms`,
                    }}
                  >
                    <p className="text-accent text-xs tracking-widest uppercase mb-2">{item.label}</p>
                    <p className="text-primary text-sm leading-relaxed ja-text">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
