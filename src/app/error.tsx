'use client';
import { useEffect } from 'react';
import { BtnPrimary, BtnGhost } from '@/components/ui/primitives';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-bg">
      <div className="text-center max-w-lg">
        <div className="text-4xl mb-4" aria-hidden="true">⚠️</div>
        <h1 className="font-syne text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          Something went wrong
        </h1>
        <p className="text-[0.88rem] sm:text-[0.92rem] text-text-2 leading-relaxed mb-8">
          An unexpected error occurred. Please try again or contact us if the problem persists.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <BtnPrimary onClick={reset}>Try Again</BtnPrimary>
          <BtnGhost href="/" icon>Go Home</BtnGhost>
        </div>
      </div>
    </div>
  );
}
