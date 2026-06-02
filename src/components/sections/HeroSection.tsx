'use client';
import { BtnPrimary, BtnGhost, Eyebrow } from '@/components/ui/primitives';
import { useMultiReveal } from '@/hooks/useScrollReveal';

const FLOAT_CARDS = [
  {
    pos: 'top-0 right-0 sm:top-2 sm:right-2',
    anim: 'animate-float-slow',
    content: (
      <>
        <p className="text-[0.65rem] text-text-3 uppercase tracking-widest mb-1">Active Projects</p>
        <p className="font-syne text-2xl font-bold text-text leading-none">24</p>
        <p className="text-[0.72rem] text-text-2 mt-1">Across 12 industries</p>
        <span className="inline-block mt-2 bg-accent/10 text-accent text-[0.68rem] font-medium px-2.5 py-0.5 rounded-pill">↑ +3 this month</span>
      </>
    ),
  },
  {
    pos: 'top-1/2 -translate-y-1/2 right-6 sm:right-10',
    anim: 'animate-float-medium',
    content: (
      <>
        <div className="text-2xl mb-1.5">⚡</div>
        <p className="text-[0.65rem] text-text-3 uppercase tracking-widest mb-1">Avg PageSpeed</p>
        <p className="font-syne text-2xl font-bold text-text leading-none">97</p>
        <p className="text-[0.72rem] text-text-2 mt-1">Lighthouse Score</p>
      </>
    ),
  },
  {
    pos: 'bottom-0 left-0 sm:bottom-4',
    anim: 'animate-float-fast',
    content: (
      <>
        <p className="text-[0.65rem] text-text-3 uppercase tracking-widest mb-1">Client Satisfaction</p>
        <p className="font-syne text-2xl font-bold text-text leading-none">4.9 / 5.0</p>
        <p className="text-[0.72rem] text-text-2 mt-1">Based on 240 reviews</p>
        <span className="inline-block mt-2 bg-accent/10 text-accent text-[0.68rem] font-medium px-2.5 py-0.5 rounded-pill">★★★★★</span>
      </>
    ),
  },
];

export function HeroSection() {
  const ref = useMultiReveal();

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center pt-[calc(60px+3rem)] pb-16 sm:pt-[calc(72px+4rem)] sm:pb-20 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 bg-grid pointer-events-none"
        style={{ maskImage: 'radial-gradient(ellipse at 65% 40%, black 20%, transparent 70%)' }}
        aria-hidden="true"
      />
      {/* Glow */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[min(600px,80vw)] h-[min(600px,80vw)] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(200,240,100,0.07) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-fluid w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-10 xl:gap-16 items-center">

          {/* Left */}
          <div>
            <div className="reveal">
              <Eyebrow>Est. 2015 · Pimpri-Chinchwad, Pune</Eyebrow>
            </div>

            <h1
              id="hero-heading"
              className="reveal delay-100 fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.0] mb-5 sm:mb-6"
            >
              We Build<br />
              <span className="text-accent">Digital</span><br />
              Experiences.
            </h1>

            <p className="reveal delay-200 text-[1rem] sm:text-[1.1rem] font-light text-text-2 max-w-[540px] leading-relaxed mb-8 sm:mb-10">
              NEXUS crafts premium web, mobile, and digital marketing solutions that elevate brands and drive measurable growth in the modern digital landscape.
            </p>

            <div className="reveal delay-300 flex flex-wrap items-center gap-3 sm:gap-4">
              <BtnPrimary href="/services">Explore Services</BtnPrimary>
              <BtnGhost href="/contact">Book a Consultation</BtnGhost>
            </div>

            {/* Stats */}
            <div className="reveal delay-400 mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-border grid grid-cols-3 gap-4 sm:gap-8">
              {[
                { num: '320+', label: 'Projects Delivered' },
                { num: '98%', label: 'Client Retention' },
                { num: '10+', label: 'Years Experience' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-syne text-xl sm:text-2xl lg:text-3xl font-bold text-text tracking-tight">{s.num}</div>
                  <div className="text-[0.72rem] sm:text-[0.78rem] text-text-3 mt-1 leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating cards (hidden on small screens) */}
          <div className="relative h-[420px] hidden lg:block" aria-hidden="true">
            {FLOAT_CARDS.map((card, i) => (
              <div
                key={i}
                className={`absolute ${card.pos} ${card.anim} w-[190px] xl:w-[210px] bg-bg-surface border border-border-2 rounded-card-lg p-4 xl:p-5 shadow-[0_16px_48px_rgba(0,0,0,0.5)]`}
              >
                {card.content}
              </div>
            ))}

            {/* Decorative circle */}
            <div className="absolute inset-[15%] rounded-full border border-border/50" />
            <div className="absolute inset-[30%] rounded-full border border-border/30" />
          </div>
        </div>
      </div>
    </section>
  );
}
