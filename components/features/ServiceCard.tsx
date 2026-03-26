import Link from "next/link";
import Image from "next/image";

interface Service {
  number: string;
  en: string;
  ja: string;
  description: string;
  href: string;
  image?: string;
}

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={service.href}
      className="group block bg-surface hover:bg-surface2 transition-colors duration-300"
    >
      {/* Image */}
      {service.image && (
        <div className="relative w-full h-48 overflow-hidden">
          <Image
            src={service.image}
            alt={service.ja}
            fill
            className="object-cover object-center opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
        </div>
      )}

      <div className="p-8 lg:p-10">
        <div className="mb-6">
          <span className="text-accent/50 text-xs tracking-[0.3em] font-light block mb-4">
            {service.number}
          </span>
          <p className="text-accent-soft text-xs tracking-widest mb-2">
            {service.en}
          </p>
          <h3 className="text-primary text-lg font-light tracking-wider ja-text">
            {service.ja}
          </h3>
        </div>

        <p className="text-secondary text-sm leading-relaxed ja-text mb-8">
          {service.description}
        </p>

        <div className="flex items-center gap-2 text-accent-soft text-xs tracking-widest group-hover:text-accent transition-colors duration-300">
          <span>詳しく見る</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="group-hover:translate-x-1 transition-transform duration-300"
          >
            <path
              d="M3 8H13M13 8L9 4M13 8L9 12"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
