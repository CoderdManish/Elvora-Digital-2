'use client';
import { SectionLabel } from '@/components/ui/primitives';
import { useMultiReveal } from '@/hooks/useScrollReveal';

const WHY_ITEMS = [
  {
    num: '01',
    title: 'Performance-First Approach',
    text: 'Every project targets 95+ Lighthouse scores and Core Web Vitals compliance as a baseline standard, not a premium add-on.',
  },
  {
    num: '02',
    title: 'Conversion-Focused Design',
    text: 'Our UI/UX is backed by data and behavioral psychology. We design user journeys that convert visitors into paying customers.',
  },
  {
    num: '03',
    title: 'Full-Stack Ownership',
    text: 'From strategy to launch to scale — we own the entire digital lifecycle. No hand-offs, no finger-pointing, no surprises.',
  },
];

const STAT_CARDS = [
  { num: '320+', label: 'Projects Completed', accent: true },
  { num: '98%', label: 'Client Retention Rate', accent: false },
  { num: '10+', label: 'Years of Expertise', accent: false },
  { num: '45+', label: 'Team Members', accent: false },
];

export function WhyUsSection() {
  const ref = useMultiReveal();

  return (
    <section
      ref={ref}
      className="section-pad bg-bg"
      aria-labelledby="whyus-heading"
    >
      <div className="container-fluid">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-20 items-start">

          {/* Left */}
          <div>
            <SectionLabel className="reveal">Why NEXUS</SectionLabel>
            <h2
              id="whyus-heading"
              className="reveal delay-100 fluid-h2 font-syne font-bold tracking-tight leading-tight mb-8 sm:mb-10"
            >
              Built for results,<br className="hidden sm:block" /> not just beauty.
            </h2>

            <ul className="space-y-3 sm:space-y-4">
              {WHY_ITEMS.map((item, i) => (
                <li
                  key={item.num}
                  className={`reveal delay-${(i + 2) * 100} group flex gap-4 p-4 sm:p-5 border border-border rounded-card hover:border-border-2 hover:bg-bg-surface transition-all duration-200 cursor-default`}
                >
                  <span className="font-syne text-[0.72rem] font-bold text-accent tracking-[0.08em] shrink-0 mt-0.5 min-w-[28px]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-syne text-[0.92rem] sm:text-[0.95rem] font-semibold mb-1.5">{item.title}</h3>
                    <p className="text-[0.8rem] sm:text-[0.83rem] text-text-2 leading-relaxed">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — stat cards */}
          <div className="reveal delay-200">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {STAT_CARDS.map((s) => (
                <div
                  key={s.label}
                  className={`rounded-card-lg p-5 sm:p-7 transition-all duration-200 ${
                    s.accent
                      ? 'bg-accent border border-accent'
                      : 'bg-bg-surface border border-border hover:border-border-2'
                  }`}
                >
                  <div
                    className={`font-syne text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-[-0.04em] ${
                      s.accent ? 'text-bg' : 'text-text'
                    }`}
                  >
                    {s.num}
                  </div>
                  <div
                    className={`text-[0.78rem] sm:text-[0.82rem] mt-1.5 ${
                      s.accent ? 'text-bg/60' : 'text-text-2'
                    }`}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Extra trust block */}
            <div className="mt-3 sm:mt-4 p-5 sm:p-6 bg-bg-surface border border-border rounded-card-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-sm">★</div>
                <div>
                  <div className="font-syne text-[0.88rem] font-semibold">4.9 / 5.0 Rating</div>
                  <div className="text-[0.72rem] text-text-3">Based on 240+ verified reviews</div>
                </div>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex-1 h-1 rounded-full bg-accent" style={{ opacity: i === 4 ? 0.4 : 1 }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
