import type { Metadata } from 'next';
import { Eyebrow, SectionLabel, BtnPrimary, BtnGhost } from '@/components/ui/primitives';
import { TEAM, STATS } from '@/lib/data';
import { CTABanner } from '@/components/sections/HomeSections';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Founded in 2015, NEXUS has grown from a 3-person startup to a 45-member team delivering premium digital products for brands across 15+ countries.',
};

const VALUES = [
  { icon: '🎯', title: 'Results-Obsessed', desc: 'Every decision is tied to measurable outcomes. If it doesn\'t move the needle, we don\'t do it.' },
  { icon: '🔬', title: 'Precision Engineering', desc: 'We obsess over performance, accessibility, and code quality. 95+ Lighthouse is our floor, not our ceiling.' },
  { icon: '🤝', title: 'True Partnership', desc: 'We work as an extension of your team — not a vendor. Your goals become our goals.' },
  { icon: '🌱', title: 'Continuous Growth', desc: 'Technology evolves fast. We invest 20% of our time learning, experimenting, and staying ahead.' },
];

const MILESTONES = [
  { year: '2015', title: 'Founded', desc: 'Started in a 3-person studio in Pimpri-Chinchwad with a focus on WordPress development.' },
  { year: '2017', title: 'First 50 Clients', desc: 'Expanded into SEO and digital marketing. Crossed 50 active clients across Maharashtra.' },
  { year: '2019', title: 'Mobile & SaaS', desc: 'Launched mobile app development practice. Built our first SaaS product for an EdTech startup.' },
  { year: '2021', title: 'International Reach', desc: 'First international clients from UAE and UK. Team grew to 25 members.' },
  { year: '2023', title: '45-Member Studio', desc: 'Full design system practice, dedicated performance engineering, and AI/automation practice.' },
  { year: '2025', title: 'Today', desc: '320+ projects, 98% retention, clients across 15+ countries. Growing every month.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-16 sm:pb-20 px-4 sm:px-6 bg-bg text-center relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(200,240,100,0.05) 0%, transparent 60%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-3xl mx-auto">
          <Eyebrow className="justify-center">Our Story</Eyebrow>
          <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-5 sm:mb-6">
            We are <span className="text-accent">NEXUS</span> &mdash;<br className="hidden sm:block" />
            a studio that builds futures.
          </h1>
          <p className="text-[0.95rem] sm:text-[1.05rem] text-text-2 leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10">
            Founded in Pimpri-Chinchwad in 2015, NEXUS has grown from a 3-person startup to a 45-member team delivering premium digital products for brands across 15+ countries. We believe great digital work is equal parts craft, strategy, and obsession.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <BtnPrimary href="/contact">Work With Us</BtnPrimary>
            <BtnGhost href="/portfolio" icon>See Our Work</BtnGhost>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 sm:py-14 bg-bg-2 border-y border-border">
        <div className="container-fluid">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <dt className="font-syne text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-[-0.04em] text-text">{s.num}</dt>
                <dd className="text-[0.78rem] sm:text-[0.82rem] text-text-3 mt-1.5 leading-snug">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-bg">
        <div className="container-fluid">
          <SectionLabel>Our Values</SectionLabel>
          <h2 className="fluid-h2 font-syne font-bold tracking-tight leading-tight mb-10 sm:mb-14 max-w-lg">
            Principles we build everything on.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {VALUES.map((v) => (
              <div key={v.title} className="p-5 sm:p-6 lg:p-8 bg-bg-surface border border-border rounded-card-lg hover:border-border-2 transition-colors group">
                <div className="text-2xl sm:text-3xl mb-4" aria-hidden="true">{v.icon}</div>
                <h3 className="font-syne text-[0.95rem] sm:text-[1rem] font-semibold mb-2">{v.title}</h3>
                <p className="text-[0.82rem] sm:text-[0.85rem] text-text-2 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad bg-bg-2">
        <div className="container-fluid">
          <SectionLabel>Our Journey</SectionLabel>
          <h2 className="fluid-h2 font-syne font-bold tracking-tight leading-tight mb-10 sm:mb-14 max-w-lg">
            10 years of building.
          </h2>
          <div className="relative max-w-3xl">
            {/* vertical line */}
            <div className="absolute left-[19px] sm:left-[23px] top-0 bottom-0 w-px bg-border-2" aria-hidden="true" />
            <ol className="space-y-6 sm:space-y-8">
              {MILESTONES.map((m, i) => (
                <li key={m.year} className="relative pl-10 sm:pl-14">
                  <div
                    className={`absolute left-0 top-0.5 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-syne text-[0.68rem] font-bold border ${
                      i === MILESTONES.length - 1
                        ? 'bg-accent border-accent text-bg'
                        : 'bg-bg-surface border-border-2 text-text-2'
                    }`}
                  >
                    {m.year.slice(2)}
                  </div>
                  <div className="text-[0.72rem] font-medium text-accent tracking-wider uppercase mb-1">{m.year}</div>
                  <h3 className="font-syne text-[0.92rem] sm:text-[0.95rem] font-semibold mb-1">{m.title}</h3>
                  <p className="text-[0.8rem] sm:text-[0.83rem] text-text-2 leading-relaxed">{m.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad bg-bg">
        <div className="container-fluid">
          <SectionLabel>The Team</SectionLabel>
          <h2 className="fluid-h2 font-syne font-bold tracking-tight leading-tight mb-3 sm:mb-4">
            People behind the work.
          </h2>
          <p className="text-[0.92rem] text-text-2 max-w-lg mb-10 sm:mb-14 leading-relaxed">
            Our cross-disciplinary team brings together strategists, designers, engineers, and marketers united by a shared obsession with quality.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {TEAM.map((member) => (
              <article
                key={member.name}
                className="p-4 sm:p-5 lg:p-6 bg-bg-surface border border-border rounded-card-lg text-center hover:border-border-2 hover:-translate-y-1 transition-all duration-200"
              >
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-accent/8 border border-accent/20 flex items-center justify-center font-syne text-base sm:text-lg font-bold text-accent mx-auto mb-3 sm:mb-4"
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <h3 className="font-syne text-[0.85rem] sm:text-[0.92rem] font-semibold leading-tight">{member.name}</h3>
                <p className="text-[0.72rem] sm:text-[0.75rem] text-text-3 mt-1 mb-2 sm:mb-3">{member.role}</p>
                <p className="text-[0.72rem] sm:text-[0.75rem] text-text-2 leading-snug hidden sm:block">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
