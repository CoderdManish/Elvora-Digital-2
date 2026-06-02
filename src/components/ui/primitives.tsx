import { cn } from '@/lib/utils';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

// ─── Section Label ────────────────────────────────────────────────────────────
export function SectionLabel({
  children,
  className,
  center,
}: {
  children: React.ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 text-[0.72rem] xs:text-[0.75rem] font-medium text-text-3 tracking-[0.12em] uppercase mb-4 sm:mb-5',
        'before:content-[""] before:block before:w-5 sm:before:w-6 before:h-px before:bg-text-3 before:shrink-0',
        center && 'justify-center',
        className
      )}
    >
      {children}
    </div>
  );
}

// ─── Eyebrow Badge ────────────────────────────────────────────────────────────
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 bg-accent/8 border border-accent/20 rounded-pill px-3 sm:px-4 py-1 text-[0.72rem] sm:text-[0.78rem] font-medium text-accent tracking-[0.06em] uppercase mb-5 sm:mb-7',
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot shrink-0" />
      {children}
    </div>
  );
}

// ─── Primary Button ───────────────────────────────────────────────────────────
interface BtnProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  external?: boolean;
}

export function BtnPrimary({
  children,
  href,
  onClick,
  className,
  icon = true,
  type = 'button',
  disabled,
  external,
}: BtnProps) {
  const cls = cn(
    'inline-flex items-center justify-center gap-2 bg-accent text-bg font-medium rounded-pill px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-[0.95rem] transition-all duration-200',
    'hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(200,240,100,0.3)] active:translate-y-0 active:scale-[0.98]',
    'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    'disabled:opacity-50 disabled:pointer-events-none',
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
        {icon && <ArrowRight className="w-4 h-4 shrink-0" />}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {children}
      {icon && <ArrowRight className="w-4 h-4 shrink-0" />}
    </button>
  );
}

// ─── Ghost Button ─────────────────────────────────────────────────────────────
export function BtnGhost({
  children,
  href,
  onClick,
  className,
  icon = false,
  type = 'button',
}: BtnProps) {
  const cls = cn(
    'inline-flex items-center justify-center gap-2 bg-transparent text-text border border-border-2 font-normal rounded-pill px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-[0.95rem] transition-all duration-200',
    'hover:border-border-3 hover:bg-white/4 active:scale-[0.98]',
    'focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    className
  );
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
        {icon && <ArrowRight className="w-4 h-4 shrink-0" />}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
      {icon && <ArrowRight className="w-4 h-4 shrink-0" />}
    </button>
  );
}

// ─── Tag ─────────────────────────────────────────────────────────────────────
export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'text-[0.68rem] sm:text-[0.72rem] font-medium text-accent tracking-[0.08em] uppercase',
        className
      )}
    >
      {children}
    </span>
  );
}
