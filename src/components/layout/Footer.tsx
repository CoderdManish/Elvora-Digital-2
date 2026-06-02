'use client';
import Link from 'next/link';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const FOOTER_COLS = [
  {
    title: 'Services',
    links: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Ecommerce', href: '/services/ecommerce-development' },
      { label: 'Mobile Apps', href: '/services/mobile-app-development' },
      { label: 'SEO', href: '/services/seo' },
      { label: 'Google Ads', href: '/services/google-ads' },
      { label: 'WhatsApp Marketing', href: '/services/whatsapp-marketing' },
    ],
  },
  {
    title: 'Technology',
    links: [
      { label: 'WordPress', href: '/services/wordpress-development' },
      { label: 'Shopify', href: '/services/shopify-development' },
      { label: 'Magento', href: '/services/magento-development' },
      { label: 'React / Next.js', href: '/services/web-development' },
      { label: 'PHP / Laravel', href: '/services/php-development' },
      { label: 'Flutter', href: '/services/mobile-app-development' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Clients', href: '/clients' },
      { label: 'Careers', href: '/careers' },
      { label: 'Process', href: '/process' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Refund Policy', href: '/terms#refund' },
      { label: 'Cookie Policy', href: '/privacy#cookies' },
      { label: 'Sitemap', href: '/sitemap.xml' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
];

const SOCIALS = [
  { label: 'LinkedIn', icon: 'in', href: 'https://linkedin.com/company/nexusdigital' },
  { label: 'Instagram', icon: 'ig', href: 'https://instagram.com/nexusdigital' },
  { label: 'Twitter / X', icon: '𝕏', href: 'https://x.com/nexusdigital' },
  { label: 'YouTube', icon: '▶', href: 'https://youtube.com/@nexusdigital' },
  { label: 'WhatsApp', icon: '💬', href: 'https://wa.me/919876543210' },
];

export function Footer() {
  return (
    <footer className="bg-bg-3 border-t border-border" role="contentinfo">
      <div className="container-fluid py-12 sm:py-16 lg:py-20">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-8 lg:gap-10 xl:gap-12 pb-10 sm:pb-14 border-b border-border">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-syne text-2xl font-extrabold tracking-[-0.04em] text-text hover:opacity-90 transition-opacity"
              aria-label="NEXUS Home"
            >
              NEXUS<span className="text-accent">.</span>
            </Link>
            <p className="text-[0.83rem] text-text-3 leading-relaxed max-w-[260px] mt-3 mb-5">
              A premium digital agency in Pimpri-Chinchwad, Pune — building exceptional web, mobile, and marketing solutions.
            </p>

            {/* Contact info */}
            <ul className="space-y-2.5 mb-6">
              {[
                { icon: Mail, text: 'hello@nexusdigital.in', href: 'mailto:hello@nexusdigital.in' },
                { icon: Phone, text: '+91 98765 43210', href: 'tel:+919876543210' },
                { icon: MapPin, text: 'Pimpri-Chinchwad, Pune 411018', href: '#' },
                { icon: Clock, text: 'Mon–Sat, 9 AM – 7 PM IST', href: '#' },
              ].map(({ icon: Icon, text, href }) => (
                <li key={text}>
                  <a
                    href={href}
                    className="flex items-center gap-2 text-[0.8rem] text-text-3 hover:text-text-2 transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    {text}
                  </a>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div>
              <p className="text-[0.78rem] font-medium text-text-2 mb-2">Stay in the loop</p>
              <form
                className="flex"
                onSubmit={(e) => e.preventDefault()}
                aria-label="Newsletter signup"
              >
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 min-w-0 bg-bg-surface border border-border-2 border-r-0 rounded-l-lg px-3 py-2 text-[0.8rem] text-text placeholder-text-3 outline-none focus:border-accent/40 transition-colors"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="bg-accent text-bg px-3 py-2 rounded-r-lg text-[0.78rem] font-medium hover:bg-accent-2 transition-colors shrink-0"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h3 className="font-syne text-[0.82rem] font-semibold text-text mb-4">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[0.8rem] text-text-3 hover:text-text-2 transition-colors leading-relaxed"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col xs:flex-row items-start xs:items-center justify-between gap-4">
          <p className="text-[0.75rem] text-text-3 leading-relaxed">
            © {new Date().getFullYear()} NEXUS Digital Agency · Pimpri-Chinchwad, Maharashtra, India. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-bg-surface border border-border rounded-lg text-[0.8rem] text-text-3 hover:text-text hover:border-border-2 transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
