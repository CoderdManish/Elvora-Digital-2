import { CLIENT_LOGOS } from '@/lib/data';

const ITEMS = [
  'Web Development', 'Shopify', 'Mobile Apps', 'WordPress', 'Digital Marketing',
  'Google Ads', 'SEO', 'UI/UX Design', 'Ecommerce', 'Social Media', 'WhatsApp Marketing',
  'LinkedIn Ads', 'React / Next.js', 'Flutter', 'Magento',
];

function MarqueeRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden">
      <div
        className={`flex gap-6 sm:gap-10 items-center w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'} hover:[animation-play-state:paused]`}
        aria-hidden="true"
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-4 sm:gap-6">
            <span className="font-syne text-[0.72rem] sm:text-[0.82rem] font-semibold text-text-3 tracking-[0.1em] uppercase whitespace-nowrap hover:text-text-2 transition-colors cursor-default">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-border-2 shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function MarqueeSection() {
  return (
    <section
      className="py-5 sm:py-6 border-y border-border bg-bg-2 overflow-hidden"
      aria-label="Services and technologies marquee"
    >
      <div className="space-y-3 sm:space-y-4">
        <MarqueeRow items={ITEMS} />
        <MarqueeRow items={[...CLIENT_LOGOS, ...ITEMS.slice(0, 8)]} reverse />
      </div>
    </section>
  );
}
