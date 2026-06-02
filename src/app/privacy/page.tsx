import type { Metadata } from 'next';
import { PrivacyPageContent } from '@/app/_pageContents';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'NEXUS Digital Agency Privacy Policy — how we collect, use, and protect your personal information.',
};

export default function PrivacyPage() {
  return <PrivacyPageContent />;
}
