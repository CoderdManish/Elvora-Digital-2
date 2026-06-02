'use client';
import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const mx = useRef(-100);
  const my = useRef(-100);
  const fx = useRef(-100);
  const fy = useRef(-100);

  useEffect(() => {
    // Only on desktop
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    const onMove = (e: MouseEvent) => {
      mx.current = e.clientX;
      my.current = e.clientY;
      cursor.style.left = e.clientX - 5 + 'px';
      cursor.style.top = e.clientY - 5 + 'px';
    };

    const animate = () => {
      fx.current += (mx.current - fx.current - 18) * 0.12;
      fy.current += (my.current - fy.current - 18) * 0.12;
      follower.style.left = fx.current + 'px';
      follower.style.top = fy.current + 'px';
      requestAnimationFrame(animate);
    };

    const onEnter = () => {
      cursor.style.transform = 'scale(2.5)';
      cursor.style.opacity = '0.5';
      follower.style.transform = 'scale(1.5)';
    };
    const onLeave = () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.opacity = '1';
      follower.style.transform = 'scale(1)';
    };

    document.addEventListener('mousemove', onMove);
    document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    const raf = requestAnimationFrame(animate);
    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-[10px] h-[10px] bg-accent rounded-full pointer-events-none z-[9999] mix-blend-difference transition-transform duration-150 hidden md:block"
        style={{ top: -100, left: -100 }}
        aria-hidden="true"
      />
      <div
        ref={followerRef}
        className="fixed w-9 h-9 border border-accent/30 rounded-full pointer-events-none z-[9998] hidden md:block"
        style={{ top: -100, left: -100, transition: 'transform 0.3s ease' }}
        aria-hidden="true"
      />
    </>
  );
}
