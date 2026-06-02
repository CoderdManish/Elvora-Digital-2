'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end gap-3 transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      {/* WhatsApp */}
      <a
        href="https://wa.me/919876543210?text=Hi%20NEXUS%2C%20I%27d%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-12 h-12 bg-[#25d366] rounded-full flex items-center justify-center shadow-lg shadow-[#25d366]/30 hover:scale-110 active:scale-95 transition-transform duration-200"
      >
        <MessageCircle className="w-5 h-5 text-white fill-white" />
      </a>

      {/* Consultation CTA */}
      <Link
        href="/contact"
        className="flex items-center gap-2 bg-accent text-bg text-sm font-medium px-4 py-2.5 sm:px-5 sm:py-3 rounded-pill shadow-lg shadow-accent/25 hover:scale-105 active:scale-95 transition-transform duration-200 whitespace-nowrap"
      >
        Free Consultation
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
