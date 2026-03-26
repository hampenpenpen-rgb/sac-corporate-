import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { newsItems, getNewsBySlug } from "@/data/news";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.excerpt,
  };
}

export async function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) notFound();

  const formattedDate = new Date(item.date).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const paragraphs = item.content.split("\n\n").filter(Boolean);

  return (
    <>
      <section className="pt-32 lg:pt-40 pb-16 bg-surface border-b border-border">
        <Container>
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <time className="text-secondary text-xs tracking-wider">{formattedDate}</time>
              <Badge>{item.category}</Badge>
            </div>
            <h1 className="text-2xl lg:text-3xl font-light text-primary tracking-wider leading-snug ja-text">
              {item.title}
            </h1>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24 bg-bg">
        <Container>
          <div className="max-w-2xl">
            <article className="prose-custom space-y-6">
              {paragraphs.map((p, i) => {
                if (p.startsWith("**") && p.endsWith("**")) {
                  return (
                    <h3 key={i} className="text-primary text-base font-light tracking-wider ja-text mt-8">
                      {p.replace(/\*\*/g, "")}
                    </h3>
                  );
                }
                if (p.startsWith("・")) {
                  const items = p.split("\n").filter(Boolean);
                  return (
                    <ul key={i} className="space-y-2">
                      {items.map((li, j) => (
                        <li key={j} className="flex items-start gap-2 text-secondary text-sm leading-relaxed ja-text">
                          <span className="text-accent mt-1.5">·</span>
                          <span>{li.replace("・", "")}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={i} className="text-secondary text-sm lg:text-base leading-relaxed ja-text">
                    {p}
                  </p>
                );
              })}
            </article>

            <div className="mt-16 pt-8 border-t border-border">
              <Link
                href="/news"
                className="inline-flex items-center gap-2 text-sm text-accent-soft hover:text-accent tracking-widest transition-colors duration-300 group"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="group-hover:-translate-x-1 transition-transform duration-300"
                >
                  <path
                    d="M13 8H3M3 8L7 4M3 8L7 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                <span>ニュース一覧へ戻る</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
