import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { NewsItem } from "@/data/news";

interface NewsCardProps {
  item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
  const formattedDate = new Date(item.date).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link
      href={`/news/${item.slug}`}
      className="group flex flex-col sm:flex-row sm:items-start gap-4 py-6 border-b border-border hover:border-accent/30 transition-colors duration-300"
    >
      <div className="flex-shrink-0 flex items-center gap-4 sm:w-48">
        <time className="text-secondary text-xs tracking-wider">
          {formattedDate}
        </time>
        <Badge>{item.category}</Badge>
      </div>
      <div className="flex-1">
        <p className="text-primary text-sm leading-relaxed ja-text group-hover:text-accent transition-colors duration-300">
          {item.title}
        </p>
      </div>
      <div className="flex-shrink-0 hidden sm:flex items-center">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="text-secondary group-hover:text-accent group-hover:translate-x-1 transition-all duration-300"
        >
          <path
            d="M3 8H13M13 8L9 4M13 8L9 12"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </Link>
  );
}
