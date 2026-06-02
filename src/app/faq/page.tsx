import type { Metadata } from 'next';
import { FAQPageContent } from '@/app/_pageContents';
import { FAQSection } from '@/components/sections/HomeSections';
import { CTABanner } from '@/components/sections/HomeSections';

export const metadata: Metadata = {
  title: 'FAQ — Frequently Asked Questions',
  description: 'Answers to the most common questions about working with NEXUS Digital Agency — pricing, timelines, process, support, and more.',
};

export default function FAQPage() {
  return (
    <>
      <FAQPageContent />
      <FAQSection />
      <CTABanner />
    </>
  );
}
