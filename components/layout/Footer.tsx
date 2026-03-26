import Link from "next/link";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Company", href: "/company" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-container mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 mb-12">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-primary font-light tracking-[0.3em] text-xl hover:text-accent transition-colors duration-300 block mb-4"
            >
              SAC
            </Link>
            <p className="text-secondary text-sm leading-relaxed ja-text">
              流通・再販・AI業務効率化支援を通じて、
              <br />
              事業の収益性と実行力を高める会社です。
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-accent text-xs tracking-widest mb-4 uppercase">
              Navigation
            </p>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-secondary hover:text-primary text-sm tracking-wider transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-accent text-xs tracking-widest mb-4 uppercase">
              Contact
            </p>
            <p className="text-secondary text-sm leading-relaxed ja-text mb-4">
              事業相談・業務改善のご相談はお気軽にどうぞ。
            </p>
            <Link
              href="/contact"
              className="inline-block text-sm text-primary border border-border hover:border-accent px-5 py-2.5 tracking-wider transition-colors duration-300"
            >
              お問い合わせ
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-secondary text-xs tracking-wider">
            © {new Date().getFullYear()} SAC. All rights reserved.
          </p>
          <Link
            href="/privacy"
            className="text-secondary hover:text-primary text-xs tracking-wider transition-colors duration-300"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
