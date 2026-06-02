import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { MarqueeSection } from '@/components/sections/MarqueeSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import {
  TechStackSection,
  TestimonialsSection,
  CTABanner,
  BlogSection,
  FAQSection,
} from '@/components/sections/HomeSections';

export const metadata: Metadata = {
  title: 'NEXUS Digital Agency — Premium Web, Mobile & Marketing Solutions',
  description:
    'Premium digital agency in Pimpri-Chinchwad, Pune. We build high-performance websites, mobile apps, ecommerce stores & digital marketing campaigns that drive growth.',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'NEXUS Digital Agency',
  url: 'https://nexusdigital.in',
  logo: 'https://nexusdigital.in/logo.png',
  description: 'Premium digital agency in Pimpri-Chinchwad, Pune delivering exceptional web, mobile & marketing results.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Pimpri-Chinchwad',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '411018',
    addressCountry: 'IN',
  },
  telephone: '+919876543210',
  email: 'hello@nexusdigital.in',
  openingHours: 'Mo-Sa 09:00-19:00',
  priceRange: '₹₹',
  sameAs: [
    'https://linkedin.com/company/nexusdigital',
    'https://instagram.com/nexusdigital',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '240',
    bestRating: '5',
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <MarqueeSection />
      <ServicesSection />
      <WhyUsSection />
      <ProcessSection />
      <ProjectsSection />
      <TechStackSection />
      <TestimonialsSection />
      <CTABanner />
      <BlogSection />
      <FAQSection limit={6} />
    </>
  );
}
