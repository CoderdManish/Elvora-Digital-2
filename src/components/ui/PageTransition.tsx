'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('page-transition');
    void el.offsetWidth; // reflow
    el.classList.add('page-transition');
  }, [pathname]);

  return (
    <div ref={ref} className="page-transition w-full">
      {children}
    </div>
  );
}
