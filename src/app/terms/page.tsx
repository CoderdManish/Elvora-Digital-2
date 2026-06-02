import type { Metadata } from 'next';
import { TermsPageContent } from '@/app/_pageContents';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of Use for NEXUS Digital Agency services. Please read these terms carefully before engaging our services.',
};

export default function TermsPage() {
  return <TermsPageContent />;
}
