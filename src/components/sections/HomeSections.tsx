'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { SectionLabel, BtnPrimary, BtnGhost, Tag } from '@/components/ui/primitives';
import { TECH_STACK, TESTIMONIALS, FAQ_ITEMS, BLOG_POSTS } from '@/lib/data';
import { useMultiReveal } from '@/hooks/useScrollReveal';

// ─── Tech Stack ───────────────────────────────────────────────────────────────
export function TechStackSection() {
  const ref = useMultiReveal();
  return (
    <section ref={ref} className="section-pad bg-bg-2" aria-labelledby="tech-heading">
      <div className="container-fluid">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8 sm:mb-12">
          <div>
            <SectionLabel className="reveal">Technology</SectionLabel>
            <h2 id="tech-heading" className="reveal delay-100 fluid-h2 font-syne font-bold tracking-tight leading-tight">
              Built with the<br className="hidden xs:block" /> best tools available.
            </h2>
          </div>
        </div>
        <div className="reveal delay-200 flex flex-wrap gap-2 sm:gap-2.5">
          {TECH_STACK.map((t) => (
            <span
              key={t}
              className="px-3 sm:px-4 py-1.5 sm:py-2 bg-bg-surface border border-border rounded-pill text-[0.78rem] sm:text-[0.82rem] text-text-2 hover:border-accent/30 hover:text-accent hover:bg-accent/4 transition-all duration-200 cursor-default"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
export function TestimonialsSection() {
  const ref = useMultiReveal();
  return (
    <section ref={ref} className="section-pad bg-bg" aria-labelledby="testi-heading">
      <div className="container-fluid">
        <SectionLabel className="reveal">Client Stories</SectionLabel>
        <h2 id="testi-heading" className="reveal delay-100 fluid-h2 font-syne font-bold tracking-tight leading-tight mb-10 sm:mb-14">
          Words from our partners.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {TESTIMONIALS.map((t, i) => (
            <article
              key={t.id}
              className={`reveal delay-${(i % 3) * 100} bg-bg-surface border border-border rounded-card-lg p-5 sm:p-6 hover:border-border-2 transition-colors duration-200`}
              aria-label={`Testimonial from ${t.name}`}
            >
              <div className="text-gold text-[0.75rem] tracking-[3px] mb-3 sm:mb-4" aria-label={`${t.rating} stars`}>
                {'★'.repeat(t.rating)}
              </div>
              <blockquote className="text-[0.85rem] sm:text-[0.88rem] text-text-2 leading-relaxed italic mb-4 sm:mb-5">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <footer className="flex items-center gap-3">
                <div
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-bg-3 border border-accent/20 flex items-center justify-center font-syne text-[0.78rem] font-bold text-accent shrink-0"
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-syne text-[0.85rem] font-semibold leading-tight">{t.name}</div>
                  <div className="text-[0.72rem] text-text-3 mt-0.5">{t.role}</div>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────
export function CTABanner() {
  const ref = useMultiReveal();
  return (
    <section
      ref={ref}
      className="relative py-16 sm:py-20 lg:py-28 px-4 sm:px-6 text-center bg-bg-2 overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(200,240,100,0.07) 0%, transparent 65%)' }}
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-2xl mx-auto">
        <SectionLabel className="reveal justify-center">Ready to Start?</SectionLabel>
        <h2
          id="cta-heading"
          className="reveal delay-100 fluid-h2 font-syne font-extrabold tracking-tight leading-tight mb-4 sm:mb-5"
        >
          Let&rsquo;s build something<br />
          <span className="text-accent">extraordinary.</span>
        </h2>
        <p className="reveal delay-200 text-[0.92rem] sm:text-[1rem] text-text-2 mb-8 sm:mb-10 leading-relaxed">
          Book a free strategy call. No pressure, no fluff &mdash; just a clear plan for your digital growth.
        </p>
        <div className="reveal delay-300 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <BtnPrimary href="/contact">Get Free Consultation</BtnPrimary>
          <BtnGhost href="/portfolio" icon>View Our Work</BtnGhost>
        </div>
      </div>
    </section>
  );
}

// ─── Blog Preview ─────────────────────────────────────────────────────────────
export function BlogSection() {
  const ref = useMultiReveal();
  const posts = BLOG_POSTS.slice(0, 3);
  return (
    <section ref={ref} className="section-pad bg-bg-2" aria-labelledby="blog-heading">
      <div className="container-fluid">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-14">
          <div>
            <SectionLabel className="reveal">Insights</SectionLabel>
            <h2 id="blog-heading" className="reveal delay-100 fluid-h2 font-syne font-bold tracking-tight leading-tight">
              From our studio.
            </h2>
          </div>
          <div className="reveal delay-200 shrink-0">
            <BtnGhost href="/blog" icon>All Articles</BtnGhost>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`reveal delay-${i * 100} group card-hover bg-bg-surface border border-border rounded-card-lg overflow-hidden focus-visible:ring-2 focus-visible:ring-accent/40`}
              aria-label={post.title}
            >
              <div className={`h-36 sm:h-40 bg-gradient-to-br ${post.gradient}`} aria-hidden="true" />
              <div className="p-4 sm:p-5">
                <Tag className="mb-1.5 block">{post.category}</Tag>
                <h3 className="font-syne text-[0.88rem] sm:text-[0.92rem] font-semibold leading-snug mb-2 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-[0.72rem] text-text-3">{post.date} · {post.readTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ Accordion ────────────────────────────────────────────────────────────
export function FAQSection({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useMultiReveal();
  const items = limit ? FAQ_ITEMS.slice(0, limit) : FAQ_ITEMS;

  return (
    <section ref={ref} className="section-pad bg-bg" aria-labelledby="faq-heading">
      <div className="container-fluid max-w-4xl">
        <SectionLabel className="reveal">FAQ</SectionLabel>
        <h2 id="faq-heading" className="reveal delay-100 fluid-h2 font-syne font-bold tracking-tight leading-tight mb-8 sm:mb-12">
          Questions, answered.
        </h2>
        <dl className="reveal delay-200 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-bg-surface border border-border rounded-card overflow-hidden"
            >
              <dt>
                <button
                  className="w-full flex items-start justify-between gap-3 p-4 sm:p-5 text-left font-syne text-[0.85rem] sm:text-[0.9rem] font-semibold hover:bg-white/2 transition-colors focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-inset"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span>{item.q}</span>
                  <Plus
                    className={`w-4 h-4 text-text-3 shrink-0 mt-0.5 transition-all duration-300 ${open === i ? 'rotate-45 text-accent' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </dt>
              <dd
                id={`faq-answer-${i}`}
                className="overflow-hidden transition-all duration-350 ease-in-out"
                style={{ maxHeight: open === i ? '200px' : '0' }}
              >
                <p className="px-4 sm:px-5 pb-4 sm:pb-5 text-[0.8rem] sm:text-[0.83rem] text-text-2 leading-relaxed">
                  {item.a}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
