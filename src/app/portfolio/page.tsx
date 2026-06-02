import type { Metadata } from 'next';
import { PortfolioPageContent } from '@/app/_pageContents';

export const metadata: Metadata = {
  title: 'Portfolio — Case Studies & Projects',
  description: 'Explore NEXUS Digital Agency\'s portfolio of web development, mobile apps, ecommerce, and digital marketing projects.',
};

export default function PortfolioPage() {
  return <PortfolioPageContent />;
}
