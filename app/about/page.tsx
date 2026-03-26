import type { Metadata } from "next";
import { PageHero } from "@/components/features/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About",
  description: "SACの理念と事業について。収益構造を整え、実行しやすい業務へ変えることをミッションに活動しています。",
};

const values = [
  { title: "現場から考える", description: "実際の運用現場から課題を捉え、現実的な解決策を設計します。" },
  { title: "継続可能性を重視する", description: "一時的な改善ではなく、持続可能な仕組みとして定着することを重視します。" },
  { title: "シンプルに設計する", description: "複雑さは持続性を失わせます。できる限りシンプルな設計を目指します。" },
  { title: "AIを実装まで落とし込む", description: "提案だけで終わらず、実際に業務に組み込まれるまでを支援します。" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        overline="About SAC"
        title="SACについて"
        subtitle="流通・再販・業務設計を軸に、事業の収益化と効率化を支援する会社です。"
      />

      <section className="py-24 lg:py-36 bg-bg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <div className="sticky top-32">
                <div className="w-px h-16 bg-accent mb-8" />
                <h2 className="text-2xl lg:text-3xl font-light text-primary tracking-wider leading-snug ja-text">
                  実務に近い視点で、
                  <br />
                  事業を前に進める。
                </h2>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-12">
              <div>
                <p className="text-secondary text-sm lg:text-base leading-relaxed ja-text">
                  SACは、流通・再販・業務設計を軸に、事業の収益化と効率化を支援する会社です。
                  個人から小規模事業者まで、現場に近い課題に対して、実行可能な改善策を設計・提供します。
                </p>
              </div>

              <div className="border-t border-border pt-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <p className="text-accent text-xs tracking-widest uppercase mb-3">Mission</p>
                    <p className="text-primary text-base font-light leading-relaxed ja-text">
                      収益構造を整え、実行しやすい業務へ変える。
                    </p>
                  </div>
                  <div>
                    <p className="text-accent text-xs tracking-widest uppercase mb-3">Vision</p>
                    <p className="text-primary text-base font-light leading-relaxed ja-text">
                      実務に強い仕組みで、小さな事業の可能性を広げる。
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-12">
                <p className="text-accent text-xs tracking-widest uppercase mb-8">Values</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {values.map((value, i) => (
                    <div key={i} className="border border-border p-6">
                      <p className="text-primary text-sm font-light tracking-wider ja-text mb-2">
                        {value.title}
                      </p>
                      <p className="text-secondary text-xs leading-relaxed ja-text">
                        {value.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
