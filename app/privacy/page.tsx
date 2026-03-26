import type { Metadata } from "next";
import { PageHero } from "@/components/features/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "SACのプライバシーポリシー",
};

const sections = [
  {
    title: "個人情報の取得",
    content:
      "当社は、お問い合わせフォームその他の手段を通じて、お名前、メールアドレス、会社名等の個人情報を取得することがあります。",
  },
  {
    title: "個人情報の利用目的",
    content:
      "取得した個人情報は、お問い合わせへの対応、サービスに関するご案内、その他業務上必要な連絡のために利用します。",
  },
  {
    title: "第三者提供",
    content:
      "当社は、法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供することはありません。",
  },
  {
    title: "個人情報の管理",
    content:
      "当社は、個人情報の紛失・破壊・改ざん・不正アクセス等を防止するため、適切な安全管理措置を講じます。",
  },
  {
    title: "Cookie等の利用",
    content:
      "当社ウェブサイトでは、サービス向上のためCookieを利用する場合があります。ブラウザの設定によりCookieを無効にすることができますが、一部機能が利用できなくなる場合があります。",
  },
  {
    title: "開示・訂正・削除",
    content:
      "ご本人から個人情報の開示・訂正・削除等のご依頼があった場合、合理的な期間内に対応いたします。お問い合わせフォームよりご連絡ください。",
  },
  {
    title: "プライバシーポリシーの変更",
    content:
      "本ポリシーは、法令の変更やサービス内容の変更等に応じて、予告なく変更される場合があります。変更後のポリシーは本ページに掲載します。",
  },
  {
    title: "お問い合わせ",
    content: "個人情報の取り扱いに関するお問い合わせは、お問い合わせフォームよりご連絡ください。",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        overline="Legal"
        title="プライバシーポリシー"
        subtitle="個人情報の取り扱いについて定めます。"
      />

      <section className="py-24 lg:py-36 bg-bg">
        <Container>
          <div className="max-w-2xl mx-auto">
            <p className="text-secondary text-sm leading-relaxed ja-text mb-12">
              SAC（以下「当社」）は、ご利用者の個人情報の保護を重要事項として認識し、以下のとおりプライバシーポリシーを定めます。
            </p>

            <div className="space-y-10">
              {sections.map((section, i) => (
                <div key={i} className="border-t border-border pt-8">
                  <h2 className="text-primary text-sm font-light tracking-wider ja-text mb-3">
                    {i + 1}. {section.title}
                  </h2>
                  <p className="text-secondary text-sm leading-relaxed ja-text">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 pt-8 border-t border-border">
              <p className="text-secondary text-xs tracking-wider ja-text">
                制定日：2025年1月15日（※ダミー）
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
