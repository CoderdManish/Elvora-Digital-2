import type { Metadata } from 'next';
import { BlogPageContent } from '@/app/_pageContents';

export const metadata: Metadata = {
  title: 'Blog — Digital Agency Insights',
  description: 'Practical insights on web development, SEO, digital marketing, ecommerce, and running a digital business from the NEXUS team.',
};

export default function BlogPage() {
  return <BlogPageContent />;
}
