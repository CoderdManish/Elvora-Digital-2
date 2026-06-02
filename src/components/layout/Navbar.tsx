'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BtnPrimary } from '@/components/ui/primitives';

const MEGA_SERVICES = [
  { icon: '🌐', label: 'Web Development', sub: 'Next.js, React & full-stack', href: '/services/web-development' },
  { icon: '🛒', label: 'Ecommerce', sub: 'Shopify, Magento, WooCommerce', href: '/services/ecommerce-development' },
  { icon: '📱', label: 'Mobile Apps', sub: 'iOS & Android', href: '/services/mobile-app-development' },
  { icon: '📈', label: 'SEO', sub: 'Technical & content SEO', href: '/services/seo' },
  { icon: '🎯', label: 'Google Ads', sub: 'Search, Display & Shopping', href: '/services/google-ads' },
  { icon: '💬', label: 'WhatsApp Marketing', sub: 'Automation & broadcasts', href: '/services/whatsapp-marketing' },
  { icon: '✍️', label: 'WordPress', sub: 'Themes, plugins & WooCommerce', href: '/services/wordpress-development' },
  { icon: '📍', label: 'Google My Business', sub: 'Local SEO & listings', href: '/services/google-my-business' },
];

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
];

const MOBILE_ALL = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Process', href: '/process' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/careers' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const megaTimerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => { setDrawerOpen(false); }, [pathname]);

  // Close mega on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const openMega = () => { clearTimeout(megaTimerRef.current); setMegaOpen(true); };
  const closeMega = () => { megaTimerRef.current = setTimeout(() => setMegaOpen(false), 150); };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-[90] h-[60px] sm:h-[72px] flex items-center justify-between',
          'px-4 sm:px-6 lg:px-10 transition-all duration-300',
          scrolled
            ? 'bg-bg/92 backdrop-blur-xl border-b border-border shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
            : 'bg-bg/70 backdrop-blur-md border-b border-transparent'
        )}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-syne text-xl sm:text-2xl font-extrabold tracking-[-0.04em] text-text hover:opacity-90 transition-opacity shrink-0"
          aria-label="NEXUS Home"
        >
          NEXUS<span className="text-accent">.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {/* Services mega */}
          <div
            ref={megaRef}
            className="relative"
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
          >
            <button
              className={cn(
                'flex items-center gap-1 px-3 xl:px-4 py-2 text-sm text-text-2 hover:text-text rounded-lg transition-colors duration-150',
                megaOpen && 'text-text bg-bg-surface'
              )}
              onClick={() => setMegaOpen((v) => !v)}
              aria-expanded={megaOpen}
              aria-haspopup="true"
            >
              Services
              <ChevronDown className={cn('w-3.5 h-3.5 transition-transform duration-200', megaOpen && 'rotate-180')} />
            </button>

            {/* Mega Menu */}
            <div
              className={cn(
                'absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[540px] xl:w-[580px]',
                'bg-bg-3 border border-border-2 rounded-card-lg p-4 xl:p-5',
                'grid grid-cols-2 gap-1 shadow-[0_24px_60px_rgba(0,0,0,0.6)]',
                'transition-all duration-200 origin-top',
                megaOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
              )}
              role="menu"
            >
              {MEGA_SERVICES.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  role="menuitem"
                  className="flex items-start gap-3 p-3 rounded-card hover:bg-bg-surface transition-colors duration-150 group"
                >
                  <span className="text-lg mt-0.5 shrink-0">{s.icon}</span>
                  <div>
                    <div className="text-[0.85rem] font-medium text-text group-hover:text-accent transition-colors">{s.label}</div>
                    <div className="text-[0.74rem] text-text-3 mt-0.5">{s.sub}</div>
                  </div>
                </Link>
              ))}
              <Link
                href="/services"
                className="col-span-2 flex items-center justify-center gap-2 mt-1 py-2.5 border border-border-2 rounded-card text-[0.8rem] text-text-2 hover:text-text hover:border-border-3 transition-colors"
              >
                View All Services <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'px-3 xl:px-4 py-2 text-sm rounded-lg transition-colors duration-150',
                pathname === l.href ? 'text-text bg-bg-surface' : 'text-text-2 hover:text-text'
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/contact" className="text-sm text-text-2 hover:text-text transition-colors px-3 py-2">
            Contact
          </Link>
          <BtnPrimary href="/contact" className="text-sm px-4 py-2.5">
            Start a Project
          </BtnPrimary>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-border hover:border-border-2 transition-colors"
          onClick={() => setDrawerOpen((v) => !v)}
          aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={drawerOpen}
        >
          {drawerOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={cn(
          'fixed inset-0 z-[80] lg:hidden transition-all duration-300',
          drawerOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-bg/80 backdrop-blur-sm transition-opacity duration-300',
            drawerOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />

        {/* Drawer panel */}
        <div
          className={cn(
            'absolute top-0 right-0 w-[min(320px,100vw)] h-full bg-bg-3 border-l border-border',
            'flex flex-col transition-transform duration-300 ease-out',
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between px-5 h-[60px] sm:h-[72px] border-b border-border shrink-0">
            <span className="font-syne text-xl font-extrabold tracking-[-0.04em]">
              NEXUS<span className="text-accent">.</span>
            </span>
            <button
              onClick={() => setDrawerOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-border hover:border-border-2 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 overflow-y-auto py-4 px-4 no-scrollbar">
            {MOBILE_ALL.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'flex items-center justify-between w-full px-3 py-3 rounded-lg text-[0.92rem] transition-colors duration-150',
                  pathname === l.href
                    ? 'text-text bg-bg-surface font-medium'
                    : 'text-text-2 hover:text-text hover:bg-bg-surface/50'
                )}
              >
                {l.label}
                <ArrowRight className="w-3.5 h-3.5 opacity-40" />
              </Link>
            ))}
          </nav>

          {/* Drawer footer */}
          <div className="px-4 pb-6 pt-2 border-t border-border shrink-0 space-y-2">
            <BtnPrimary href="/contact" className="w-full justify-center">
              Start a Project
            </BtnPrimary>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 border border-border-2 rounded-pill text-sm text-text-2 hover:text-text hover:border-border-3 transition-colors"
            >
              <span className="text-base">💬</span> WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
