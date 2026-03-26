import type { Metadata } from "next";
import { PageHero } from "@/components/features/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Company",
  description: "SAC会社概要。流通・再販・AI業務効率化支援の会社です。",
};

const companyInfo = [
  { label: "会社名", value: "SAC" },
  { label: "設立", value: "2025年" },
  { label: "代表者", value: "谷口 響" },
  { label: "所在地", value: "神奈川県" },
  {
    label: "事業内容",
    value: "再流通事業 / 再販ビジネス支援 / AI業務効率化支援",
    multiline: true,
  },
  { label: "お問い合わせ", value: "sac.gig@gmail.com" },
];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        overline="Company"
        title="会社概要"
        subtitle="SACの基本情報をご案内します。"
      />

      <section className="py-24 lg:py-36 bg-bg">
        <Container>
          <div className="max-w-2xl mx-auto">
            <div className="space-y-0">
              {companyInfo.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-3 gap-6 py-6 border-b border-border"
                >
                  <dt className="text-secondary text-sm tracking-wider ja-text col-span-1">
                    {item.label}
                  </dt>
                  <dd className="text-primary text-sm leading-relaxed ja-text col-span-2">
                    {item.value}
                  </dd>
                </div>
              ))}
            </div>

            <div className="mt-16 p-6 border border-border/50 bg-surface">
              <p className="text-secondary text-xs leading-relaxed ja-text">
                ※ 設立年・代表者名・所在地・連絡先は現在準備中です。正式な情報は追って更新いたします。
                お急ぎの方はお問い合わせフォームよりご連絡ください。
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
