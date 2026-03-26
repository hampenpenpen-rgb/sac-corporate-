import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { NewsCard } from "@/components/features/NewsCard";
import { newsItems } from "@/data/news";

export const metadata: Metadata = {
  title: "News",
  description: "SACの最新情報、サービス情報、コラムをお届けします。",
};

export default function NewsPage() {
  return (
    <>
      {/* Page header with image */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <Image
            src="/images/news.png"
            alt=""
            fill
            priority
            className="object-cover object-center opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/90 via-surface/80 to-surface" />
        </div>
        <Container className="relative z-10">
          <div className="max-w-2xl">
            <p className="text-accent text-xs tracking-[0.25em] uppercase mb-4">News</p>
            <h1 className="text-3xl lg:text-4xl font-light text-primary tracking-wider leading-snug ja-text mb-4">
              最新情報
            </h1>
            <p className="text-secondary text-sm lg:text-base leading-relaxed ja-text">
              SACからのお知らせ、サービス情報、コラムをお届けします。
            </p>
          </div>
        </Container>
      </section>

      <section className="py-24 lg:py-36 bg-bg">
        <Container>
          <div className="max-w-3xl mx-auto">
            {newsItems.map((item) => (
              <NewsCard key={item.slug} item={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
