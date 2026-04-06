'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Menu, X, Scissors, Sun, Moon } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/barbers', label: 'Barbers' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const isDash = pathname?.startsWith('/dashboard');

  return (
    <nav className={`fixed left-0 right-0 z-50 mt-7 transition-all duration-300 ${
      scrolled ? 'bg-[var(--bg)] shadow-md border-b border-[var(--border)]' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Scissors className="w-5 h-5 text-[#C4A265]" />
            <span className="text-lg font-bold tracking-wide" style={{ fontFamily: 'var(--font-playfair)' }}>
              The Sharp Edge
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-sm transition-colors hover:text-[#C4A265] ${
                  pathname === href ? 'text-[#C4A265] font-semibold' : 'text-[var(--fg-muted)]'
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/book"
              className="btn-gold px-4 py-2 rounded text-sm"
            >
              Book Now
            </Link>
            <Link
              href="/dashboard"
              className="text-sm text-[var(--fg-muted)] hover:text-[#C4A265] border border-[var(--border)] rounded px-3 py-1.5 transition-colors"
            >
              Owner Login
            </Link>
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-1.5 rounded hover:bg-[var(--border)] transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-2">
            {mounted && (
              <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-1.5">
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
            <button onClick={() => setOpen(!open)} className="p-1.5">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[var(--bg)] border-t border-[var(--border)] px-4 pb-4">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`block py-2.5 text-sm border-b border-[var(--border)] last:border-0 ${
                pathname === href ? 'text-[#C4A265] font-semibold' : 'text-[var(--fg-muted)]'
              }`}
            >
              {label}
            </Link>
          ))}
          <Link href="/book" onClick={() => setOpen(false)} className="btn-gold block text-center mt-3 py-2.5 rounded text-sm">
            Book Now
          </Link>
          <Link href="/dashboard" onClick={() => setOpen(false)} className="block text-center mt-2 py-2 text-sm text-[var(--fg-muted)]">
            Owner Login
          </Link>
        </div>
      )}
    </nav>
  );
}
