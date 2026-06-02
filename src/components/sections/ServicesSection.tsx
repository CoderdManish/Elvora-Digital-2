'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/lib/data';
import { SectionLabel, BtnGhost } from '@/components/ui/primitives';
import { useMultiReveal } from '@/hooks/useScrollReveal';

const FEATURED = SERVICES.slice(0, 6);

export function ServicesSection() {
  const ref = useMultiReveal();

  return (
    <section
      ref={ref}
      className="section-pad bg-bg-2"
      aria-labelledby="services-heading"
    >
      <div className="container-fluid">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-8 mb-10 sm:mb-14">
          <div>
            <SectionLabel className="reveal">Our Services</SectionLabel>
            <h2
              id="services-heading"
              className="reveal delay-100 fluid-h2 font-syne font-bold tracking-tight leading-tight"
            >
              Everything your<br className="hidden xs:block" /> brand needs to grow.
            </h2>
          </div>
          <div className="reveal delay-200 shrink-0">
            <BtnGhost href="/services" icon>View All Services</BtnGhost>
          </div>
        </div>

        {/* Grid */}
        <div className="reveal delay-200 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 border border-border rounded-card-lg overflow-hidden divide-y divide-border xs:divide-y-0 xs:[&>*:nth-child(odd)]:border-r xs:[&>*:nth-child(odd)]:border-border lg:[&>*]:border-r lg:[&>*:nth-child(3n)]:border-r-0 xs:[&>*:nth-child(n+3)]:border-t xs:[&>*:nth-child(n+3)]:border-border lg:[&>*:nth-child(n+4)]:border-t lg:[&>*:nth-child(n+4)]:border-border">
          {FEATURED.map((svc) => (
            <Link
              key={svc.slug}
              href={`/services/${svc.slug}`}
              className="group relative bg-bg-2 hover:bg-bg-surface p-5 sm:p-6 xl:p-8 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-inset"
              aria-label={`Learn about ${svc.title}`}
            >
              {/* Arrow */}
              <ArrowUpRight
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-4 h-4 text-text-3 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                aria-hidden="true"
              />

              {/* Icon */}
              <div
                className="w-10 h-10 sm:w-11 sm:h-11 bg-accent/8 border border-accent/15 rounded-[10px] flex items-center justify-center text-lg sm:text-xl mb-4 sm:mb-5 group-hover:bg-accent/15 group-hover:border-accent/30 transition-colors duration-200"
                aria-hidden="true"
              >
                {svc.icon}
              </div>

              <h3 className="font-syne text-[0.95rem] sm:text-[1rem] font-semibold text-text mb-2 pr-6">{svc.title}</h3>
              <p className="text-[0.8rem] sm:text-[0.83rem] text-text-2 leading-relaxed">{svc.shortDesc}</p>

              {/* Starting price */}
              <p className="mt-3 sm:mt-4 text-[0.72rem] font-medium text-accent">
                From {svc.startingPrice}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
