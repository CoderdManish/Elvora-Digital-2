import type { Metadata } from 'next';
import { Check, X } from 'lucide-react';
import { Eyebrow, BtnPrimary, BtnGhost, SectionLabel } from '@/components/ui/primitives';
import { PRICING_PLANS } from '@/lib/data';
import { FAQSection } from '@/components/sections/HomeSections';
import { CTABanner } from '@/components/sections/HomeSections';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Simple, transparent pricing for web development, ecommerce, mobile apps, and digital marketing. No surprises, no hidden fees.',
};

const ADDONS = [
  { name: 'Monthly SEO Package', price: 'from ₹12,000/mo' },
  { name: 'Google Ads Management', price: 'from ₹10,000/mo' },
  { name: 'Social Media Marketing', price: 'from ₹10,000/mo' },
  { name: 'WhatsApp Marketing', price: 'from ₹8,000/mo' },
  { name: 'Managed Hosting', price: 'from ₹3,000/yr' },
  { name: 'Monthly Maintenance', price: 'from ₹5,000/mo' },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-12 sm:pb-16 px-4 sm:px-6 bg-bg text-center relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(200,240,100,0.06) 0%, transparent 60%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-2xl mx-auto">
          <Eyebrow className="justify-center">Transparent Pricing</Eyebrow>
          <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5">
            Simple, honest pricing.
          </h1>
          <p className="text-[0.95rem] sm:text-[1.05rem] text-text-2 leading-relaxed">
            No surprises. No hidden fees. Choose a plan that fits your stage and scale as you grow.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="pb-16 sm:pb-20 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto">
            {PRICING_PLANS.map((plan) => (
              <article
                key={plan.plan}
                className={`relative p-6 sm:p-7 lg:p-8 rounded-card-lg border transition-all hover:-translate-y-1 ${
                  plan.featured
                    ? 'border-accent/40 bg-accent/4 shadow-[0_0_60px_rgba(200,240,100,0.08)]'
                    : 'border-border bg-bg-surface hover:border-border-2'
                }`}
                aria-label={`${plan.plan} plan`}
              >
                {plan.featured && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-bg text-[0.68rem] font-semibold px-3 py-1 rounded-pill whitespace-nowrap"
                    aria-label="Most popular plan"
                  >
                    Most Popular
                  </div>
                )}

                <div className="text-[0.72rem] sm:text-[0.75rem] text-text-3 uppercase tracking-[0.1em] mb-2">{plan.plan}</div>
                <div className="font-syne text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] mb-1">{plan.price}</div>
                <div className="text-[0.75rem] text-text-3 mb-2">{plan.period}</div>
                <p className="text-[0.8rem] text-text-2 mb-6 leading-relaxed">{plan.desc}</p>

                <ul className="space-y-2.5 mb-8" role="list">
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-start gap-2.5">
                      {f.included
                        ? <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-label="Included" />
                        : <X className="w-3.5 h-3.5 text-text-3 shrink-0 mt-0.5" aria-label="Not included" />}
                      <span className={`text-[0.8rem] sm:text-[0.82rem] leading-snug ${f.included ? 'text-text-2' : 'text-text-3'}`}>
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {plan.featured
                  ? <BtnPrimary href="/contact" className="w-full justify-center">Start Project</BtnPrimary>
                  : <BtnGhost href="/contact" className="w-full justify-center" icon>{plan.plan === 'Enterprise' ? 'Talk to Us' : 'Get Started'}</BtnGhost>
                }
              </article>
            ))}
          </div>

          <p className="text-center text-[0.78rem] text-text-3 mt-6 sm:mt-8">
            All prices are starting points. Final pricing depends on scope.{' '}
            <a href="/contact" className="text-accent hover:text-accent-2 transition-colors underline">Book a free call</a>{' '}
            for a custom quote.
          </p>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section-pad bg-bg-2">
        <div className="container-fluid">
          <SectionLabel>Add-Ons</SectionLabel>
          <h2 className="fluid-h3 font-syne font-bold tracking-tight mb-8 sm:mb-10 max-w-xl">
            Ongoing services to keep you growing.
          </h2>
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {ADDONS.map((a) => (
              <div key={a.name} className="flex items-center justify-between p-4 sm:p-5 bg-bg-surface border border-border rounded-card hover:border-border-2 transition-colors">
                <span className="text-[0.85rem] sm:text-[0.88rem] font-medium">{a.name}</span>
                <span className="text-[0.78rem] text-accent font-medium ml-3 shrink-0">{a.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection limit={6} />
      <CTABanner />
    </>
  );
}
