import type { Metadata } from 'next';
import { CareersPageContent } from '@/app/_pageContents';

export const metadata: Metadata = {
  title: 'Careers — Join NEXUS Digital Agency',
  description: 'We\'re hiring designers, developers, and marketers. Join our 45-person team in Pune and work on premium digital projects for global clients.',
};

export default function CareersPage() {
  return <CareersPageContent />;
}
