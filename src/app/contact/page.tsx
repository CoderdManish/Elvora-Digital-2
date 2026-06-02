'use client';
import { useState } from 'react';
import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { Eyebrow, BtnPrimary, SectionLabel } from '@/components/ui/primitives';

const SERVICES_LIST = [
  'Web Development', 'Website Redesigning', 'Ecommerce Development',
  'Mobile App Development', 'Software Development', 'SEO',
  'Digital Marketing', 'Google Ads', 'Social Media Marketing',
  'WhatsApp Marketing', 'LinkedIn Marketing', 'Google My Business',
  'CMS Development', 'Shopify Development', 'WordPress Development',
  'Domain & Hosting', 'Other',
];

const BUDGETS = [
  'Under ₹25,000', '₹25,000 – ₹75,000', '₹75,000 – ₹2,00,000',
  '₹2,00,000 – ₹5,00,000', '₹5,00,000+',
];

const CONTACT_ITEMS = [
  { icon: Mail, label: 'Email', value: 'hello@nexusdigital.in', href: 'mailto:hello@nexusdigital.in' },
  { icon: Phone, label: 'Phone / WhatsApp', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: MapPin, label: 'Studio', value: 'Pimpri-Chinchwad, Pune, Maharashtra 411018', href: 'https://maps.google.com' },
  { icon: Clock, label: 'Working Hours', value: 'Mon – Sat, 9:00 AM – 7:00 PM IST', href: '#' },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <>
      <section className="pt-[calc(60px+4rem)] sm:pt-[calc(72px+5rem)] pb-16 sm:pb-24 px-4 sm:px-6 bg-bg">
        <div className="container-fluid">
          {/* Header */}
          <div className="mb-10 sm:mb-14">
            <Eyebrow>Let&rsquo;s Talk</Eyebrow>
            <h1 className="fluid-h1 font-syne font-extrabold tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5 max-w-2xl">
              Start your digital journey with us.
            </h1>
            <p className="text-[0.95rem] text-text-2 max-w-lg leading-relaxed">
              We typically respond within 4 business hours. For urgent inquiries, WhatsApp us directly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] xl:grid-cols-[1fr_520px] gap-10 xl:gap-16 items-start">

            {/* Left — Contact info */}
            <div>
              <ul className="space-y-4 sm:space-y-5 mb-10 sm:mb-12">
                {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-start gap-4 group"
                      aria-label={`${label}: ${value}`}
                    >
                      <div className="w-10 h-10 sm:w-11 sm:h-11 bg-accent/8 border border-accent/15 rounded-[10px] flex items-center justify-center shrink-0 group-hover:bg-accent/15 transition-colors">
                        <Icon className="w-4.5 h-4.5 text-accent" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-[0.7rem] text-text-3 uppercase tracking-[0.08em] mb-0.5">{label}</div>
                        <div className="text-[0.88rem] sm:text-[0.92rem] text-text group-hover:text-accent transition-colors leading-snug">{value}</div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>

              {/* Why choose us mini */}
              <div className="p-5 sm:p-6 bg-bg-surface border border-border rounded-card-lg">
                <SectionLabel>Why NEXUS</SectionLabel>
                <ul className="space-y-3">
                  {[
                    '95+ Lighthouse performance on every project',
                    '98% client retention rate since 2015',
                    'Dedicated project manager for every engagement',
                    'Free 30-day post-launch support included',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.82rem] sm:text-[0.85rem] text-text-2">
                      <span className="text-accent shrink-0 mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right — Form */}
            <div className="bg-bg-surface border border-border rounded-card-lg p-5 sm:p-7 lg:p-8">
              {sent ? (
                <div className="py-10 sm:py-14 text-center">
                  <CheckCircle2 className="w-12 h-12 sm:w-14 sm:h-14 text-accent mx-auto mb-5" aria-hidden="true" />
                  <h2 className="font-syne text-xl sm:text-2xl font-bold mb-3">Enquiry Sent!</h2>
                  <p className="text-[0.85rem] text-text-2 max-w-sm mx-auto">
                    Thank you! We&rsquo;ll review your project details and get back within 4 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Project enquiry form">
                  <h2 className="font-syne text-[1rem] sm:text-[1.05rem] font-semibold mb-5 sm:mb-6">
                    Project Enquiry Form
                  </h2>

                  {/* Name row */}
                  <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                    {['First Name', 'Last Name'].map((label) => (
                      <div key={label}>
                        <label className="block text-[0.72rem] text-text-3 uppercase tracking-[0.06em] mb-1.5">{label}</label>
                        <input
                          type="text"
                          required
                          placeholder={label === 'First Name' ? 'Arjun' : 'Sharma'}
                          className="w-full bg-bg-2 border border-border-2 rounded-lg px-3 py-2.5 text-[0.85rem] text-text placeholder-text-3 outline-none focus:border-accent/40 transition-colors"
                          aria-label={label}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Email & Phone */}
                  {[
                    { label: 'Email Address', type: 'email', placeholder: 'arjun@company.com' },
                    { label: 'Phone / WhatsApp', type: 'tel', placeholder: '+91 98765 43210' },
                  ].map((field) => (
                    <div key={field.label} className="mb-3 sm:mb-4">
                      <label className="block text-[0.72rem] text-text-3 uppercase tracking-[0.06em] mb-1.5">{field.label}</label>
                      <input
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        className="w-full bg-bg-2 border border-border-2 rounded-lg px-3 py-2.5 text-[0.85rem] text-text placeholder-text-3 outline-none focus:border-accent/40 transition-colors"
                        aria-label={field.label}
                      />
                    </div>
                  ))}

                  {/* Service + Budget */}
                  <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div>
                      <label className="block text-[0.72rem] text-text-3 uppercase tracking-[0.06em] mb-1.5">Service Required</label>
                      <select
                        className="w-full bg-bg-2 border border-border-2 rounded-lg px-3 py-2.5 text-[0.85rem] text-text outline-none focus:border-accent/40 transition-colors appearance-none"
                        aria-label="Service required"
                      >
                        <option value="">Select a service</option>
                        {SERVICES_LIST.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[0.72rem] text-text-3 uppercase tracking-[0.06em] mb-1.5">Budget Range</label>
                      <select
                        className="w-full bg-bg-2 border border-border-2 rounded-lg px-3 py-2.5 text-[0.85rem] text-text outline-none focus:border-accent/40 transition-colors appearance-none"
                        aria-label="Budget range"
                      >
                        <option value="">Select budget</option>
                        {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-5 sm:mb-6">
                    <label className="block text-[0.72rem] text-text-3 uppercase tracking-[0.06em] mb-1.5">Project Details</label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your project, goals, and timeline..."
                      className="w-full bg-bg-2 border border-border-2 rounded-lg px-3 py-2.5 text-[0.85rem] text-text placeholder-text-3 outline-none focus:border-accent/40 transition-colors resize-y min-h-[90px]"
                      aria-label="Project details"
                    />
                  </div>

                  <BtnPrimary
                    type="submit"
                    className="w-full justify-center"
                    disabled={loading}
                  >
                    {loading ? 'Sending...' : 'Send Enquiry'}
                    {!loading && <Send className="w-3.5 h-3.5" aria-hidden="true" />}
                  </BtnPrimary>
                  <p className="text-[0.7rem] text-text-3 text-center mt-3">
                    We respect your privacy. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
