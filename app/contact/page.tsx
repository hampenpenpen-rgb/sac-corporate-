import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/features/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "SACへのお問い合わせはこちら。再販支援・AI業務効率化・その他のご相談を承ります。",
};

export default function ContactPage() {
  return (
    <>
      {/* Page header with image */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <Image
            src="/images/contact.png"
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
            <p className="text-accent text-xs tracking-[0.25em] uppercase mb-4">Contact</p>
            <h1 className="text-3xl lg:text-4xl font-light text-primary tracking-wider leading-snug ja-text mb-4">
              お問い合わせ
            </h1>
            <p className="text-secondary text-sm lg:text-base leading-relaxed ja-text">
              事業相談・業務改善のご相談はこちら。内容に応じてご案内します。
            </p>
          </div>
        </Container>
      </section>

      <section className="py-24 lg:py-36 bg-bg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left: info */}
            <div className="lg:col-span-4">
              <div className="space-y-8">
                <div>
                  <p className="text-accent text-xs tracking-widest uppercase mb-3">
                    こんなご相談に対応しています
                  </p>
                  <ul className="space-y-3">
                    {[
                      "再販事業の立ち上げ相談",
                      "運用フローの改善",
                      "AI導入の検討・実装支援",
                      "業務効率化の全般的な相談",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-secondary text-sm leading-relaxed ja-text"
                      >
                        <span className="w-px h-3.5 bg-accent/50 flex-shrink-0 mt-1" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border pt-8">
                  <p className="text-accent text-xs tracking-widest uppercase mb-3">
                    返信について
                  </p>
                  <p className="text-secondary text-sm leading-relaxed ja-text">
                    通常2〜3営業日以内にご返信いたします。内容によっては、ご回答に時間をいただく場合があります。
                  </p>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
