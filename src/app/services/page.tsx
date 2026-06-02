'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, BtnPrimary } from '@/components/ui/primitives';
import { SERVICES } from '@/lib/data';

const CATS = [
  { id: 'all', label: 'All Services' },
  { id: 'dev', label: 'Development' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'design', label: 'Design' },
  { id: 'hosting', label: 'Hosting & Infra' },
];

export default function ServicesPage() {
  const [cat, setCat] = useState('all');
  const filtered = cat === 'all' ? SERVICES : SERVICES.filter((s) => s.category === cat);

  return (
    <>
      {/* Hero */}
      <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-12 sm:pb-16 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <Eyebrow>What We Do</Eyebrow>
          <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5 max-w-2xl">
            Full-spectrum digital services.
          </h1>
          <p className="text-[0.95rem] sm:text-[1.05rem] text-text-2 max-w-xl leading-relaxed">
            From strategy to launch — every service your brand needs under one roof.
          </p>

          {/* Filter tabs */}
          <div
            className="flex flex-wrap gap-2 mt-8 sm:mt-10"
            role="tablist"
            aria-label="Filter services by category"
          >
            {CATS.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-pill text-[0.78rem] sm:text-[0.82rem] border transition-all duration-200 focus-visible:ring-2 focus-visible:ring-accent/40 ${
                  cat === c.id
                    ? 'bg-accent border-accent text-bg font-medium'
                    : 'bg-bg-surface border-border text-text-2 hover:border-border-2 hover:text-text'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-20 sm:pb-28 px-4 sm:px-6 bg-bg" aria-live="polite" aria-label="Services list">
        <div className="container-fluid">
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filtered.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group p-5 sm:p-6 bg-bg-surface border border-border rounded-card-lg hover:border-border-2 hover:-translate-y-1 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-accent/40"
                aria-label={`${svc.title} — starting from ${svc.startingPrice}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-accent/8 border border-accent/15 rounded-[10px] flex items-center justify-center text-lg sm:text-xl group-hover:bg-accent/15 transition-colors">
                    {svc.icon}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-3 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
                </div>
                <h2 className="font-syne text-[0.92rem] sm:text-[1rem] font-semibold mb-2">{svc.title}</h2>
                <p className="text-[0.8rem] sm:text-[0.83rem] text-text-2 leading-relaxed mb-4">{svc.shortDesc}</p>
                <div className="pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-[0.72rem] font-medium text-accent">From {svc.startingPrice}</span>
                  <span className="text-[0.72rem] text-text-3 capitalize">{svc.category}</span>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center text-text-3">No services in this category yet.</div>
          )}

          {/* CTA */}
          <div className="mt-14 sm:mt-20 p-6 sm:p-10 bg-bg-surface border border-border rounded-card-lg text-center">
            <h2 className="font-syne text-xl sm:text-2xl font-bold mb-3">Need something custom?</h2>
            <p className="text-[0.88rem] text-text-2 mb-6 max-w-md mx-auto">
              Don&rsquo;t see exactly what you need? We build fully custom solutions. Let&rsquo;s talk.
            </p>
            <BtnPrimary href="/contact">Discuss Your Project</BtnPrimary>
          </div>
        </div>
      </section>
    </>
  );
}
