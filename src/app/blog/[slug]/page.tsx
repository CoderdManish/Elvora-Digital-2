import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/data';
import { BtnPrimary, Tag } from '@/components/ui/primitives';

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  // Sample article content
  const paragraphs = [
    `${post.excerpt} In this article, we dive deep into the strategies, tools, and real-world examples that will help your team implement these insights effectively.`,
    `Over the past year, we've applied these principles across more than 40 client projects at NEXUS. The results consistently validated our approach, with average performance improvements exceeding 40% across key metrics.`,
    `The foundation of any successful digital strategy is understanding your audience deeply. Before writing a single line of code or launching a single campaign, invest time in research — competitor audits, user interviews, analytics deep-dives, and keyword research.`,
    `Once you have clarity on your audience and goals, the technical implementation becomes much more straightforward. The frameworks and tools we recommend are chosen specifically because they align performance with developer experience, making it easier to maintain high standards over time.`,
    `Finally, measurement is everything. Set up your analytics infrastructure before launch, define your KPIs clearly, and create a regular review cadence. The teams that see the best results are those that treat optimization as an ongoing practice, not a one-time event.`,
  ];

  return (
    <>
      {/* Back */}
      <div className="pt-[calc(60px+2rem)] sm:pt-[calc(72px+2.5rem)] px-4 sm:px-6">
        <div className="container-fluid max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[0.8rem] text-text-3 hover:text-text-2 transition-colors mb-6 sm:mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Articles
          </Link>
        </div>
      </div>

      {/* Article hero */}
      <article className="pb-16 sm:pb-20 px-4 sm:px-6 bg-bg">
        <div className="container-fluid max-w-3xl">
          {/* Thumb */}
          <div
            className={`w-full h-48 sm:h-64 lg:h-80 rounded-card-lg bg-gradient-to-br ${post.gradient} mb-6 sm:mb-8`}
            aria-hidden="true"
          />

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4 sm:mb-5">
            <Tag>{post.category}</Tag>
            <span className="flex items-center gap-1.5 text-[0.72rem] text-text-3">
              <Calendar className="w-3 h-3" aria-hidden="true" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5 text-[0.72rem] text-text-3">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-syne text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.03em] leading-tight mb-5 sm:mb-6">
            {post.title}
          </h1>

          {/* Author */}
          <div className="flex items-center gap-3 pb-6 sm:pb-8 mb-6 sm:mb-8 border-b border-border">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center font-syne text-[0.78rem] font-bold text-accent">
              NX
            </div>
            <div>
              <div className="text-[0.85rem] font-medium text-text">NEXUS Editorial Team</div>
              <div className="text-[0.72rem] text-text-3">nexusdigital.in</div>
            </div>
          </div>

          {/* Body */}
          <div className="prose-custom space-y-5 sm:space-y-6">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-[0.88rem] sm:text-[0.92rem] text-text-2 leading-[1.8]"
              >
                {p}
              </p>
            ))}

            {/* Callout box */}
            <div className="my-8 p-5 sm:p-6 bg-accent/6 border border-accent/20 rounded-card-lg">
              <p className="text-[0.85rem] sm:text-[0.88rem] text-text font-medium leading-relaxed">
                💡 <strong>Key Takeaway:</strong> The most successful digital transformations combine technical excellence with strategic thinking. Neither alone is sufficient — you need both working in harmony.
              </p>
            </div>

            <p className="text-[0.88rem] sm:text-[0.92rem] text-text-2 leading-[1.8]">
              If you&rsquo;d like to discuss how these strategies could apply to your specific situation, our team is happy to do a free 30-minute strategy call. No pitch — just practical advice.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-10 sm:mt-12 p-6 sm:p-8 bg-bg-surface border border-border rounded-card-lg text-center">
            <h2 className="font-syne text-lg sm:text-xl font-bold mb-2">Ready to apply these strategies?</h2>
            <p className="text-[0.83rem] text-text-2 mb-5">
              Book a free strategy call and we&rsquo;ll show you exactly how to implement these for your business.
            </p>
            <BtnPrimary href="/contact">Book Free Consultation</BtnPrimary>
          </div>
        </div>
      </article>

      {/* Related posts */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-bg-2" aria-label="Related articles">
        <div className="container-fluid max-w-3xl">
          <h2 className="font-syne text-lg sm:text-xl font-bold mb-6 sm:mb-8">More from the studio</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="group card-hover bg-bg-surface border border-border rounded-card-lg overflow-hidden"
              >
                <div
                  className={`h-28 sm:h-32 bg-gradient-to-br ${r.gradient}`}
                  aria-hidden="true"
                />
                <div className="p-3 sm:p-4">
                  <Tag className="mb-1.5 block">{r.category}</Tag>
                  <h3 className="font-syne text-[0.82rem] sm:text-[0.85rem] font-semibold leading-snug group-hover:text-accent transition-colors line-clamp-2">
                    {r.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
