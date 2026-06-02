import Link from 'next/link';
import { BtnPrimary, BtnGhost } from '@/components/ui/primitives';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-bg">
      <div className="text-center max-w-lg">
        <div
          className="font-syne text-[8rem] sm:text-[10rem] font-extrabold tracking-[-0.06em] leading-none text-bg-surface mb-2"
          aria-hidden="true"
        >
          404
        </div>
        <h1 className="font-syne text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          Page not found
        </h1>
        <p className="text-[0.88rem] sm:text-[0.92rem] text-text-2 leading-relaxed mb-8">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
          Let&rsquo;s get you back on track.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <BtnPrimary href="/">Back to Home</BtnPrimary>
          <BtnGhost href="/contact" icon>Contact Us</BtnGhost>
        </div>
      </div>
    </div>
  );
}
