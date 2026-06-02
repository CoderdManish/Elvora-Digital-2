import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import { SERVICES, PRICING_PLANS } from '@/lib/data';
import { BtnPrimary, BtnGhost, SectionLabel, Eyebrow } from '@/components/ui/primitives';
import { FAQSection } from '@/components/sections/HomeSections';
import { CTABanner } from '@/components/sections/HomeSections';

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) return { title: 'Service Not Found' };
  return {
    title: svc.title,
    description: svc.fullDesc,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) notFound();

  const related = SERVICES.filter((s) => s.category === svc.category && s.slug !== svc.slug).slice(0, 3);

  return (
    <>
      {/* Back */}
      <div className="pt-[calc(60px+1.5rem)] sm:pt-[calc(72px+2rem)] px-4 sm:px-6">
        <div className="container-fluid">
          <Link href="/services" className="inline-flex items-center gap-2 text-[0.8rem] text-text-3 hover:text-text-2 transition-colors mb-6 sm:mb-8">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Services
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="pb-14 sm:pb-20 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-center">
            <div>
              <Eyebrow>{svc.title}</Eyebrow>
              <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-5">
                {svc.title}
              </h1>
              <p className="text-[0.95rem] sm:text-[1rem] text-text-2 leading-relaxed mb-8">
                {svc.fullDesc}
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <BtnPrimary href="/contact">Get Started</BtnPrimary>
                <BtnGhost href="/contact" icon>Free Consultation</BtnGhost>
              </div>
            </div>

            {/* Features card */}
            <div className="bg-bg-surface border border-border rounded-card-lg p-5 sm:p-7">
              <h2 className="font-syne text-[0.88rem] font-semibold text-text-3 uppercase tracking-wider mb-4">
                What&rsquo;s Included
              </h2>
              <ul className="space-y-2.5 sm:space-y-3 mb-6">
                {svc.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-[0.85rem] sm:text-[0.88rem]">
                    <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="pt-5 border-t border-border">
                <div className="text-[0.72rem] text-text-3 uppercase tracking-wider mb-2">Starting from</div>
                <div className="font-syne text-2xl sm:text-3xl font-extrabold tracking-tight text-text">{svc.startingPrice}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="section-pad bg-bg-2">
        <div className="container-fluid">
          <SectionLabel>Technologies</SectionLabel>
          <h2 className="fluid-h3 font-syne font-bold tracking-tight mb-6 sm:mb-8">Tools we use for {svc.title}.</h2>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {svc.technologies.map((t) => (
              <span key={t} className="px-3 sm:px-4 py-1.5 sm:py-2 bg-bg-surface border border-border rounded-pill text-[0.78rem] sm:text-[0.82rem] text-text-2 hover:border-accent/30 hover:text-accent transition-all cursor-default">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-pad bg-bg">
        <div className="container-fluid">
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="fluid-h3 font-syne font-bold tracking-tight mb-8 sm:mb-12">Choose your plan.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-4xl">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.plan}
                className={`relative p-5 sm:p-7 rounded-card-lg border transition-all hover:-translate-y-1 ${
                  plan.featured
                    ? 'border-accent/40 bg-accent/4'
                    : 'border-border bg-bg-surface hover:border-border-2'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-bg text-[0.68rem] font-semibold px-3 py-0.5 rounded-pill whitespace-nowrap">
                    Most Popular
                  </div>
                )}
                <div className="text-[0.72rem] text-text-3 uppercase tracking-wider mb-2">{plan.plan}</div>
                <div className="font-syne text-3xl sm:text-4xl font-extrabold tracking-tight mb-0.5">{plan.price}</div>
                <div className="text-[0.75rem] text-text-3 mb-5">{plan.period}</div>
                <ul className="space-y-2 mb-6">
                  {plan.features.slice(0, 6).map((f) => (
                    <li key={f.text} className={`flex items-center gap-2 text-[0.78rem] sm:text-[0.8rem] ${f.included ? '' : 'opacity-40'}`}>
                      <span className={f.included ? 'text-accent' : 'text-text-3'}>{f.included ? '✓' : '✕'}</span>
                      {f.text}
                    </li>
                  ))}
                </ul>
                {plan.featured
                  ? <BtnPrimary href="/contact" className="w-full justify-center">Start Project</BtnPrimary>
                  : <BtnGhost href="/contact" className="w-full justify-center">Get Started</BtnGhost>
                }
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      {related.length > 0 && (
        <section className="section-pad bg-bg-2">
          <div className="container-fluid">
            <SectionLabel>Related</SectionLabel>
            <h2 className="fluid-h3 font-syne font-bold tracking-tight mb-8">You might also need.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link key={r.slug} href={`/services/${r.slug}`} className="group flex items-start gap-4 p-5 bg-bg-surface border border-border rounded-card-lg hover:border-border-2 transition-all">
                  <span className="text-xl shrink-0 mt-0.5">{r.icon}</span>
                  <div>
                    <h3 className="font-syne text-[0.88rem] font-semibold mb-1 group-hover:text-accent transition-colors">{r.title}</h3>
                    <p className="text-[0.75rem] text-text-3">{r.shortDesc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FAQSection limit={4} />
      <CTABanner />
    </>
  );
}
