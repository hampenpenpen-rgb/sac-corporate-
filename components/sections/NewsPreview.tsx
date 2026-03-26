"use client";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { newsItems } from "@/data/news";
import { useInView } from "@/hooks/useInView";

export function NewsPreview() {
  const recentNews = newsItems.slice(0, 4);
  const { ref: headRef, inView: headIn } = useInView(0.2);
  const { ref: listRef, inView: listIn } = useInView(0.1);

  return (
    <section className="py-28 lg:py-40 bg-surface overflow-hidden">
      <Container>
        <div
          ref={headRef}
          className="flex items-end justify-between mb-12 transition-all duration-700"
          style={{
            opacity: headIn ? 1 : 0,
            transform: headIn ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <SectionHeading overline="News" title="最新情報" />
          <Link
            href="/news"
            className="hidden sm:inline-flex items-center gap-2 text-sm text-accent-soft hover:text-accent tracking-widest transition-colors duration-300 group"
          >
            <span>All News</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-1 transition-transform duration-300">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </Link>
        </div>

        <div ref={listRef} className="divide-y divide-border">
          {recentNews.map((item, i) => (
            <Link
              key={item.slug}
              href={`/news/${item.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 py-6 hover:bg-surface2/50 px-2 -mx-2 transition-colors duration-300"
              style={{
                opacity: listIn ? 1 : 0,
                transform: listIn ? "translateX(0)" : "translateX(-20px)",
                transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s ease ${i * 80}ms`,
              }}
            >
              <time className="text-accent-soft text-xs tracking-widest whitespace-nowrap shrink-0">
                {item.date}
              </time>
              <span className="inline-flex items-center px-2 py-0.5 text-[10px] tracking-widest border border-border text-accent-soft shrink-0">
                {item.category}
              </span>
              <span className="text-primary text-sm ja-text group-hover:text-accent transition-colors duration-300 flex items-center gap-2">
                {item.title}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 shrink-0">
                  <path d="M2 6H10M10 6L7 3M10 6L7 9" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Link href="/news" className="text-sm text-accent-soft hover:text-accent tracking-widest transition-colors duration-300">
            すべてのニュース
          </Link>
        </div>
      </Container>
    </section>
  );
}
