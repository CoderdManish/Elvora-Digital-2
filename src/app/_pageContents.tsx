import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, SectionLabel, BtnPrimary, BtnGhost, Tag } from '@/components/ui/primitives';
import { PROJECTS, BLOG_POSTS, FAQ_ITEMS, PROCESS_STEPS, TEAM, CLIENT_LOGOS } from '@/lib/data';
import { CTABanner } from '@/components/sections/HomeSections';

// ─── Portfolio ────────────────────────────────────────────────────────────────
export const portfolioMetadata: Metadata = {
  title: 'Portfolio',
  description: 'Case studies and project showcases from NEXUS Digital Agency.',
};

export function PortfolioPageContent() {
  const extended = [
    ...PROJECTS,
    { id: 5, tag: 'EdTech · Flutter', title: 'LearnPath — Online Learning App', desc: 'Cross-platform Flutter app with video streaming, quiz engine, and progress tracking for 25k+ students.', gradient: 'from-[#1a1a3a] to-[#0a0a1e]', stats: ['25k Users', '4.6★ App Store', 'Flutter'] },
    { id: 6, tag: 'Real Estate · Next.js', title: 'PropNest — Property Portal', desc: 'SEO-driven real estate portal with map search, 3D virtual tours, and AI-powered property recommendations.', gradient: 'from-[#2a2a1a] to-[#14140a]', stats: ['8k Listings', '92 Lighthouse', 'Mapbox'] },
  ];

  return (
    <>
      <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-12 sm:pb-16 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <Eyebrow>Our Work</Eyebrow>
          <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5">
            Projects that set benchmarks.
          </h1>
          <p className="text-[0.95rem] sm:text-[1.05rem] text-text-2 max-w-xl leading-relaxed">
            A selection of our best work across web, mobile, and digital marketing.
          </p>
        </div>
      </section>
      <section className="pb-20 sm:pb-28 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
            {extended.map((p, i) => (
              <article
                key={p.id}
                className={`group card-hover bg-bg-surface border border-border rounded-card-lg overflow-hidden ${i === 0 ? 'sm:col-span-2' : ''}`}
              >
                <div className={`relative ${i === 0 ? 'h-[180px] sm:h-[260px]' : 'h-[160px] sm:h-[200px]'} bg-gradient-to-br ${p.gradient} flex items-center justify-center overflow-hidden`}>
                  <div className="group-hover:scale-105 transition-transform duration-500">
                    <div className="w-[140px] sm:w-[160px] h-[88px] sm:h-[100px] bg-white/5 border border-white/10 rounded-lg p-2.5 flex flex-col gap-1.5">
                      <div className="h-1.5 rounded-full bg-accent/60 w-4/5" />
                      <div className="h-1.5 rounded-full bg-white/15 w-3/5" />
                      <div className="h-1.5 rounded-full bg-white/15 w-full" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    {p.stats.map((s) => (
                      <span key={s} className="bg-black/40 backdrop-blur-sm border border-white/10 text-[0.68rem] text-white/80 px-2 py-0.5 rounded-pill">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="p-4 sm:p-5 lg:p-6 flex items-start justify-between gap-3">
                  <div>
                    <Tag className="mb-1.5 block">{p.tag}</Tag>
                    <h2 className="font-syne text-[0.92rem] sm:text-[1rem] font-semibold mb-1.5">{p.title}</h2>
                    <p className="text-[0.78rem] sm:text-[0.82rem] text-text-2 leading-relaxed">{p.desc}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-3 group-hover:text-accent shrink-0 mt-1 transition-colors" aria-hidden="true" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}

// ─── Blog ─────────────────────────────────────────────────────────────────────
export function BlogPageContent() {
  return (
    <>
      <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-12 sm:pb-16 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <Eyebrow>Insights</Eyebrow>
          <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5">From our studio.</h1>
          <p className="text-[0.95rem] text-text-2 max-w-xl leading-relaxed">Practical insights on web development, SEO, digital marketing, and running a digital business.</p>
        </div>
      </section>
      <section className="pb-20 sm:pb-28 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {BLOG_POSTS.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group card-hover bg-bg-surface border border-border rounded-card-lg overflow-hidden focus-visible:ring-2 focus-visible:ring-accent/40">
                <div className={`h-40 sm:h-44 bg-gradient-to-br ${post.gradient}`} aria-hidden="true" />
                <div className="p-4 sm:p-5">
                  <Tag className="mb-1.5 block">{post.category}</Tag>
                  <h2 className="font-syne text-[0.88rem] sm:text-[0.92rem] font-semibold leading-snug mb-2 group-hover:text-accent transition-colors">{post.title}</h2>
                  <p className="text-[0.78rem] sm:text-[0.8rem] text-text-2 leading-relaxed mb-3 line-clamp-2">{post.excerpt}</p>
                  <p className="text-[0.72rem] text-text-3">{post.date} · {post.readTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
export function FAQPageContent() {
  return (
    <>
      <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-4 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <Eyebrow>FAQ</Eyebrow>
          <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5">Frequently asked questions.</h1>
          <p className="text-[0.95rem] text-text-2 max-w-xl leading-relaxed">Everything you need to know about working with NEXUS.</p>
        </div>
      </section>
    </>
  );
}

// ─── Process ──────────────────────────────────────────────────────────────────
export function ProcessPageContent() {
  return (
    <>
      <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-16 sm:pb-20 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <Eyebrow>Our Process</Eyebrow>
          <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5">How we deliver excellence.</h1>
          <p className="text-[0.95rem] text-text-2 max-w-xl leading-relaxed mb-14 sm:mb-20">A systematic, transparent approach that keeps you informed and in control at every stage.</p>
          <ol className="max-w-2xl space-y-6 sm:space-y-8">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.num} className="flex gap-5 sm:gap-7 items-start">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-syne text-[0.82rem] font-bold shrink-0 border ${i === 0 ? 'bg-accent border-accent text-bg' : 'bg-bg-surface border-border-2 text-text-2'}`}>{step.num}</div>
                <div className="pt-1">
                  <h2 className="font-syne text-[0.95rem] sm:text-[1.05rem] font-semibold mb-1.5">{step.title}</h2>
                  <p className="text-[0.82rem] sm:text-[0.85rem] text-text-2 leading-relaxed">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CTABanner />
    </>
  );
}

// ─── Careers ──────────────────────────────────────────────────────────────────
export function CareersPageContent() {
  const openings = [
    { role: 'Senior Next.js Developer', type: 'Full-time · Remote', dept: 'Engineering' },
    { role: 'React Native / Flutter Developer', type: 'Full-time · Pune', dept: 'Mobile' },
    { role: 'UI/UX Designer', type: 'Full-time · Pune / Remote', dept: 'Design' },
    { role: 'SEO Strategist', type: 'Full-time · Pune', dept: 'Marketing' },
    { role: 'Google Ads Manager', type: 'Full-time · Remote', dept: 'Marketing' },
  ];
  return (
    <>
      <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-16 sm:pb-20 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <Eyebrow>Careers</Eyebrow>
          <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5">Join the team.</h1>
          <p className="text-[0.95rem] text-text-2 max-w-xl leading-relaxed mb-12 sm:mb-16">We&rsquo;re a 45-person team of designers, engineers, and marketers building the future of digital for brands worldwide.</p>
          <h2 className="font-syne text-xl sm:text-2xl font-bold mb-5 sm:mb-7">Open Positions</h2>
          <div className="space-y-3 sm:space-y-4 max-w-3xl">
            {openings.map((o) => (
              <div key={o.role} className="flex flex-col xs:flex-row xs:items-center justify-between gap-3 p-4 sm:p-5 bg-bg-surface border border-border rounded-card-lg hover:border-border-2 transition-colors group cursor-pointer">
                <div>
                  <h3 className="font-syne text-[0.92rem] sm:text-[0.95rem] font-semibold mb-0.5 group-hover:text-accent transition-colors">{o.role}</h3>
                  <p className="text-[0.75rem] text-text-3">{o.type} · {o.dept}</p>
                </div>
                <BtnGhost href={`/contact?role=${encodeURIComponent(o.role)}`} className="shrink-0 text-sm px-4 py-2" icon>Apply Now</BtnGhost>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[0.85rem] text-text-3">Don&rsquo;t see your role? Send your portfolio to <a href="mailto:careers@nexusdigital.in" className="text-accent hover:underline">careers@nexusdigital.in</a></p>
        </div>
      </section>
    </>
  );
}

// ─── Clients ─────────────────────────────────────────────────────────────────
export function ClientsPageContent() {
  return (
    <>
      <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-16 sm:pb-20 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          <Eyebrow>Our Clients</Eyebrow>
          <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5">Trusted by 200+ brands.</h1>
          <p className="text-[0.95rem] text-text-2 max-w-xl leading-relaxed mb-12 sm:mb-16">From early-stage startups to established enterprises across 15+ countries.</p>
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {CLIENT_LOGOS.map((c) => (
              <div key={c} className="flex items-center justify-center p-4 sm:p-5 bg-bg-surface border border-border rounded-card hover:border-border-2 transition-colors text-center">
                <span className="font-syne text-[0.8rem] sm:text-[0.85rem] font-semibold text-text-2">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}

// ─── Terms ────────────────────────────────────────────────────────────────────
export function TermsPageContent() {
  const sections = [
    { title: '1. Acceptance of Terms', content: 'By accessing or using NEXUS Digital Agency services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.' },
    { title: '2. Services', content: 'NEXUS provides digital agency services including web development, mobile app development, digital marketing, and related services. Specific service terms are outlined in individual project agreements or statements of work.' },
    { title: '3. Payment Terms', content: 'Payment terms are specified in individual project agreements. Standard terms require a 50% advance before project commencement. Remaining payments are due upon project completion or as per the agreed milestone schedule.' },
    { title: '4. Intellectual Property', content: 'Upon receipt of final payment, the client receives full ownership of custom code and designs created for their project. NEXUS retains the right to display work in our portfolio unless otherwise agreed in writing.' },
    { title: '5. Confidentiality', content: 'Both parties agree to maintain confidentiality of proprietary information shared during the engagement. This obligation survives termination of the project agreement.' },
    { title: '6. Limitation of Liability', content: 'NEXUS\'s liability is limited to the amount paid for the specific service giving rise to the claim. We are not liable for indirect, incidental, or consequential damages.' },
    { title: '7. Governing Law', content: 'These terms are governed by the laws of Maharashtra, India. Any disputes shall be resolved in the courts of Pune, Maharashtra.' },
  ];
  return (
    <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-20 px-4 sm:px-6 bg-bg">
      <div className="container-fluid max-w-3xl">
        <h1 className="fluid-h2 font-syne font-extrabold tracking-tight mb-2">Terms of Use</h1>
        <p className="text-[0.82rem] text-text-3 mb-10 sm:mb-14">Last updated: January 1, 2025</p>
        <div className="space-y-8 sm:space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-syne text-[0.95rem] sm:text-[1rem] font-semibold mb-3">{s.title}</h2>
              <p className="text-[0.83rem] sm:text-[0.85rem] text-text-2 leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Privacy ──────────────────────────────────────────────────────────────────
export function PrivacyPageContent() {
  const sections = [
    { title: 'Information We Collect', content: 'We collect information you provide directly (name, email, phone, project details), usage data (pages visited, time spent), and technical data (IP address, browser type) through cookies and analytics tools.' },
    { title: 'How We Use Your Information', content: 'We use collected information to respond to enquiries, deliver services, send project updates, improve our services, and send marketing communications (with your consent).' },
    { title: 'Data Sharing', content: 'We do not sell your personal data. We may share data with trusted service providers (hosting, analytics, payment processing) who are bound by confidentiality agreements.' },
    { title: 'Cookies', content: 'We use essential cookies for site functionality and analytics cookies (Google Analytics 4) to understand usage. You can control cookie preferences in your browser settings.' },
    { title: 'Your Rights', content: 'Under applicable law, you have the right to access, correct, delete, or export your personal data. Contact us at privacy@nexusdigital.in to exercise these rights.' },
    { title: 'Data Security', content: 'We implement industry-standard security measures including SSL encryption, access controls, and regular security audits to protect your personal information.' },
    { title: 'Contact', content: 'For privacy-related questions, contact our Data Protection Officer at privacy@nexusdigital.in or write to: NEXUS Digital Agency, Pimpri-Chinchwad, Pune 411018, India.' },
  ];
  return (
    <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-20 px-4 sm:px-6 bg-bg">
      <div className="container-fluid max-w-3xl">
        <h1 className="fluid-h2 font-syne font-extrabold tracking-tight mb-2">Privacy Policy</h1>
        <p className="text-[0.82rem] text-text-3 mb-10 sm:mb-14">Last updated: January 1, 2025</p>
        <div className="space-y-8 sm:space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-syne text-[0.95rem] sm:text-[1rem] font-semibold mb-3">{s.title}</h2>
              <p className="text-[0.83rem] sm:text-[0.85rem] text-text-2 leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
