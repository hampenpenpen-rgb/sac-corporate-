"use client";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useInView } from "@/hooks/useInView";

export function ContactBanner() {
  const { ref, inView } = useInView(0.2);

  return (
    <section className="py-28 lg:py-40 bg-bg overflow-hidden">
      <Container>
        <div
          ref={ref}
          className="relative overflow-hidden border border-border transition-all duration-1000"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(32px)",
          }}
        >
          {/* Background image */}
          <div className="absolute inset-0">
            <Image
              src="/images/contact.png"
              alt=""
              fill
              className="object-cover object-center opacity-50"
              sizes="(max-width: 1120px) 100vw, 1120px"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface/80 via-surface/50 to-surface/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/60 via-transparent to-surface/20" />
          </div>

          {/* Animated top border line */}
          <div
            className="absolute top-0 left-0 h-px bg-accent transition-all duration-1000 delay-500"
            style={{ width: inView ? "100%" : "0%" }}
          />

          {/* Content */}
          <div className="relative z-10 p-12 lg:p-20 text-center">
            <p
              className="text-accent text-xs tracking-[0.25em] uppercase mb-6 transition-all duration-700 delay-300"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(12px)",
              }}
            >
              Contact
            </p>
            <h2
              className="text-2xl lg:text-3xl font-light text-primary tracking-wider leading-snug ja-text mb-4 transition-all duration-700 delay-[400ms]"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(12px)",
              }}
            >
              事業相談・業務改善の
              <br />
              ご相談はこちら
            </h2>
            <p
              className="text-secondary text-sm leading-relaxed ja-text mb-10 max-w-md mx-auto transition-all duration-700 delay-500"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(12px)",
              }}
            >
              再販事業の立ち上げ、運用改善、AI導入支援まで、
              内容に応じてご案内します。
            </p>
            <div
              className="transition-all duration-700 delay-700"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(12px)",
              }}
            >
              <Button href="/contact" variant="outline" size="lg">
                お問い合わせ
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
