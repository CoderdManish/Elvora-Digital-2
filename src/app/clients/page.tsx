import type { Metadata } from 'next';
import { ClientsPageContent } from '@/app/_pageContents';

export const metadata: Metadata = {
  title: 'Our Clients — 200+ Brands Trust NEXUS',
  description: 'NEXUS works with startups, SMEs, and enterprises across India, UAE, USA, UK, and Australia. See the brands that trust us.',
};

export default function ClientsPage() {
  return <ClientsPageContent />;
}
