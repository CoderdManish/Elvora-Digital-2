'use client';
import { SectionLabel, Tag, BtnGhost } from '@/components/ui/primitives';
import { PROJECTS } from '@/lib/data';
import { useMultiReveal } from '@/hooks/useScrollReveal';
import { ArrowUpRight } from 'lucide-react';

function MockScreen() {
  return (
    <div className="w-[140px] sm:w-[160px] h-[90px] sm:h-[100px] bg-white/5 border border-white/10 rounded-lg p-2.5 flex flex-col gap-1.5">
      <div className="h-1.5 rounded-full bg-accent/60 w-4/5" />
      <div className="h-1.5 rounded-full bg-white/15 w-3/5" />
      <div className="h-1.5 rounded-full bg-white/15 w-full" />
      <div className="h-1.5 rounded-full bg-accent/40 w-2/5" />
      <div className="h-1.5 rounded-full bg-white/15 w-3/4" />
    </div>
  );
}

export function ProjectsSection() {
  const ref = useMultiReveal();

  return (
    <section
      ref={ref}
      className="section-pad bg-bg"
      aria-labelledby="projects-heading"
    >
      <div className="container-fluid">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-14">
          <div>
            <SectionLabel className="reveal">Our Work</SectionLabel>
            <h2
              id="projects-heading"
              className="reveal delay-100 fluid-h2 font-syne font-bold tracking-tight leading-tight"
            >
              Projects that<br className="hidden xs:block" /> set benchmarks.
            </h2>
          </div>
          <div className="reveal delay-200 shrink-0">
            <BtnGhost href="/portfolio" icon>View All Projects</BtnGhost>
          </div>
        </div>

        {/* Grid — 1 col mobile, 2 col tablet+, first card spans 2 on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
          {PROJECTS.map((p, i) => (
            <div
              key={p.id}
              className={`reveal delay-${(i % 3) * 100} group card-hover bg-bg-surface border border-border rounded-card-lg overflow-hidden cursor-pointer ${
                i === 0 ? 'sm:col-span-2' : ''
              }`}
              tabIndex={0}
              role="article"
              aria-label={p.title}
            >
              {/* Thumbnail */}
              <div
                className={`relative ${i === 0 ? 'h-[180px] sm:h-[240px]' : 'h-[160px] sm:h-[200px]'} bg-gradient-to-br ${p.gradient} overflow-hidden flex items-center justify-center`}
              >
                <div className="group-hover:scale-105 transition-transform duration-500">
                  <MockScreen />
                </div>

                {/* Stats chips */}
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 flex flex-wrap gap-1.5">
                  {p.stats.map((s) => (
                    <span
                      key={s}
                      className="bg-black/40 backdrop-blur-sm border border-white/10 text-[0.68rem] sm:text-[0.72rem] text-white/80 px-2 py-0.5 rounded-pill"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="p-4 sm:p-5 lg:p-6 flex items-start justify-between gap-3">
                <div>
                  <Tag className="mb-1.5 block">{p.tag}</Tag>
                  <h3 className="font-syne text-[0.92rem] sm:text-[1rem] font-semibold leading-snug mb-1.5">{p.title}</h3>
                  <p className="text-[0.78rem] sm:text-[0.82rem] text-text-2 leading-relaxed">{p.desc}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-text-3 group-hover:text-accent shrink-0 mt-1 transition-colors" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
