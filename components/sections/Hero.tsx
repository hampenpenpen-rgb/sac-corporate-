"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { HeroCanvas } from "./HeroCanvas";

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg">
      {/* Canvas animation layer */}
      <HeroCanvas />

      {/* Hero image — subtle overlay on right */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/hero.png"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-50"
          sizes="100vw"
        />
        {/* Gradient: strong left for text, fade to image on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-bg/20" />
      </div>


      {/* Content */}
      <div className="relative z-10 max-w-container mx-auto px-6 lg:px-8 pt-24 lg:pt-0 w-full">
        <div className="max-w-3xl">

          {/* Overline */}
          <div
            className="flex items-center gap-3 mb-10 transition-all duration-700"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(12px)",
            }}
          >
            <div
              className="h-px bg-accent transition-all duration-700 delay-100"
              style={{ width: mounted ? 32 : 0 }}
            />
            <span className="text-accent text-xs tracking-[0.35em] uppercase font-light">
              SAC
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl xl:text-[88px] font-light text-primary leading-[1.15] tracking-wider ja-text mb-8 transition-all duration-1000 delay-200"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
            }}
          >
            流通を設計し、
            <br />
            <span className="text-accent/90">収益を磨く。</span>
          </h1>

          {/* Divider */}
          <div
            className="h-px bg-border mb-8 transition-all duration-700 delay-300"
            style={{ width: mounted ? 64 : 0 }}
          />

          {/* Sub copy */}
          <p
            className="text-secondary text-sm md:text-base leading-relaxed ja-text max-w-lg mb-12 transition-all duration-700 delay-500"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(12px)",
            }}
          >
            SACは、再流通事業、再販支援、AI業務効率化を通じて、<br className="hidden md:block" />
            小さなオペレーションを、より強い収益構造へ整える会社です。
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-700"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(12px)",
            }}
          >
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-xs tracking-[0.25em] text-bg bg-accent hover:bg-accent/85 transition-all duration-300 group"
            >
              サービスを見る
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform duration-300">
                <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-xs tracking-[0.25em] text-primary border border-border hover:border-accent hover:text-accent transition-all duration-300"
            >
              お問い合わせ
            </Link>
          </div>

          {/* Metrics strip */}
          <div
            className="mt-20 flex items-center gap-10 border-t border-border/50 pt-8 transition-all duration-700 delay-[900ms]"
            style={{ opacity: mounted ? 1 : 0 }}
          >
            {[
              { num: "3", label: "事業領域" },
              { num: "2025", label: "設立" },
              { num: "100%", label: "現場起点" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-primary text-xl font-light tracking-widest mb-1">{item.num}</p>
                <p className="text-accent-soft text-[10px] tracking-[0.2em]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 delay-[1000ms]"
        style={{ opacity: mounted ? 1 : 0 }}
      >
        <div className="w-px h-10 bg-gradient-to-b from-accent/40 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
