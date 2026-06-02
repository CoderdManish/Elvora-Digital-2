import type { Metadata } from 'next';
import { ProcessPageContent } from '@/app/_pageContents';

export const metadata: Metadata = {
  title: 'Our Process — How We Work',
  description: 'A transparent, systematic 6-step process that keeps your project on time, on budget, and exceeding expectations at every stage.',
};

export default function ProcessPage() {
  return <ProcessPageContent />;
}
