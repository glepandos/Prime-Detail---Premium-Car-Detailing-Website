'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '#hero', label: 'Главная' },
  { href: '#services', label: 'Услуги' },
  { href: '#process', label: 'Процесс' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#booking', label: 'Записаться' },
  { href: '#contact', label: 'Связаться' },
];

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setIsMobileMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [isMobileMenuOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent'
      }`}
      style={{ backdropFilter: 'blur(10px)' }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#hero"
          className="flex items-center gap-3 text-white font-light tracking-widest text-xl"
          aria-label="Prime Detail — главная"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-emerald-400"
          >
            <defs>
              <linearGradient id="logoGradient" x1="0" y1="0" x2="32" y2="32">
                <stop offset="0%" stopColor="#00D4AA" />
                <stop offset="100%" stopColor="#0066FF" />
              </linearGradient>
            </defs>
            <path
              d="M16 2 L28 10 V22 L16 30 L4 22 V10 Z"
              stroke="url(#logoGradient)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M16 8 L16 24 M8 16 L24 16"
              stroke="url(#logoGradient)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="16" cy="16" r="4" fill="url(#logoGradient)" />
          </svg>
          <span>Prime Detail</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
              className="text-white/70 hover:text-white font-light tracking-wide text-sm transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-emerald-400 after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Link
            href="#booking"
            onClick={() => setIsMobileMenuOpen(false)}
            className="px-6 py-2.5 bg-emerald-400 text-black font-medium text-sm tracking-wide rounded-full hover:bg-emerald-300 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-400/25"
          >
            Обсудить уход
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-white hover:text-emerald-400 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Открыть меню"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isMobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-black/95 backdrop-blur-md border-t border-white/10 animate-slideDown"
          style={{ animation: 'slideDown 0.3s ease-out' }}
        >
          <div className="px-6 py-4 space-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/70 hover:text-emerald-400 font-light tracking-wide text-lg py-2 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#booking"
            onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center px-6 py-3 mt-4 bg-emerald-400 text-black font-medium tracking-wide rounded-full hover:bg-emerald-300 transition-all"
            >
              Обсудить уход
            </Link>
          </div>
        </div>
      )}

      </nav>
  );
};