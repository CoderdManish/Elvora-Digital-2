'use client';
import { useState, useEffect } from 'react';
import { SectionLabel } from '@/components/ui/primitives';
import { PROCESS_STEPS } from '@/lib/data';
import { useMultiReveal } from '@/hooks/useScrollReveal';

export function ProcessSection() {
  const [active, setActive] = useState(0);
  const ref = useMultiReveal();

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % PROCESS_STEPS.length), 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={ref}
      className="section-pad bg-bg-2"
      aria-labelledby="process-heading"
    >
      <div className="container-fluid">
        <SectionLabel className="reveal">How We Work</SectionLabel>
        <h2
          id="process-heading"
          className="reveal delay-100 fluid-h2 font-syne font-bold tracking-tight leading-tight mb-10 sm:mb-14 max-w-lg"
        >
          A process that never misses a deadline.
        </h2>

        {/* Horizontal timeline — scrollable on mobile */}
        <div className="reveal delay-200 overflow-x-auto pb-4 no-scrollbar">
          <div className="grid grid-cols-6 min-w-[640px] sm:min-w-[800px] lg:min-w-0 gap-0 relative">
            {/* Connecting line */}
            <div
              className="absolute top-5 left-[calc(100%/12)] right-[calc(100%/12)] h-px bg-border-2"
              aria-hidden="true"
            />

            {PROCESS_STEPS.map((step, i) => (
              <button
                key={step.num}
                className="flex flex-col items-center text-center px-2 sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-lg"
                onClick={() => setActive(i)}
                aria-current={active === i ? 'step' : undefined}
              >
                {/* Number circle */}
                <div
                  className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-syne text-[0.78rem] font-bold mb-4 transition-all duration-300 ${
                    active === i
                      ? 'bg-accent border-accent text-bg shadow-[0_0_20px_rgba(200,240,100,0.4)]'
                      : i < active
                      ? 'bg-bg-surface border border-accent/40 text-accent'
                      : 'bg-bg-surface border border-border-2 text-text-2'
                  }`}
                >
                  {i < active ? '✓' : step.num}
                </div>
                <h3
                  className={`font-syne text-[0.82rem] sm:text-[0.88rem] font-semibold mb-1.5 transition-colors duration-200 ${
                    active === i ? 'text-text' : 'text-text-2'
                  }`}
                >
                  {step.title}
                </h3>
                <p className="text-[0.72rem] sm:text-[0.75rem] text-text-3 leading-snug px-1">{step.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Active step detail card */}
        <div className="mt-6 sm:mt-8 p-5 sm:p-6 bg-bg-surface border border-border rounded-card-lg transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center font-syne text-[0.78rem] font-bold text-bg shrink-0">
              {PROCESS_STEPS[active].num}
            </div>
            <div>
              <h3 className="font-syne text-[0.95rem] sm:text-[1rem] font-semibold mb-1">
                Step {PROCESS_STEPS[active].num}: {PROCESS_STEPS[active].title}
              </h3>
              <p className="text-[0.82rem] text-text-2 leading-relaxed">{PROCESS_STEPS[active].desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
