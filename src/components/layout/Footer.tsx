import Link from 'next/link';
import { Scissors, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#2C2C2C] text-[#F5F0E8] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <Scissors className="w-5 h-5 text-[#C4A265]" />
              <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>
                The Sharp Edge
              </span>
            </div>
            <p className="text-sm text-[#a09080] leading-relaxed max-w-sm">
              Premium cuts, classic shaves, and modern styling in the heart of Frederick, MD.
              Walk-ins welcome — appointments preferred.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-full bg-[#3d3d3d] hover:bg-[#C4A265] hover:text-[#1c1814] transition-colors text-xs font-bold">
                IG
              </a>
              <a href="#" className="p-2 rounded-full bg-[#3d3d3d] hover:bg-[#C4A265] hover:text-[#1c1814] transition-colors text-xs font-bold">
                FB
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[#C4A265] text-sm font-semibold uppercase tracking-widest mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {[
                ['/', 'Home'],
                ['/services', 'Services'],
                ['/barbers', 'Our Barbers'],
                ['/gallery', 'Gallery'],
                ['/book', 'Book Online'],
                ['/about', 'About Us'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-[#a09080] hover:text-[#C4A265] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#C4A265] text-sm font-semibold uppercase tracking-widest mb-3">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[#a09080]">
                <MapPin className="w-4 h-4 text-[#C4A265] mt-0.5 shrink-0" />
                123 Market St, Frederick, MD 21701
              </li>
              <li className="flex items-center gap-2 text-sm text-[#a09080]">
                <Phone className="w-4 h-4 text-[#C4A265] shrink-0" />
                (301) 555-0142
              </li>
              <li className="flex items-center gap-2 text-sm text-[#a09080]">
                <Mail className="w-4 h-4 text-[#C4A265] shrink-0" />
                hello@sharpedgebarber.com
              </li>
            </ul>
            <div className="mt-4 text-sm text-[#a09080]">
              <p className="font-medium text-[#F5F0E8] mb-1">Hours</p>
              <p>Mon–Fri: 9am – 7pm</p>
              <p>Sat: 8am – 6pm</p>
              <p>Sun: 10am – 4pm</p>
            </div>
          </div>
        </div>

        <div className="gold-divider my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#6b6560]">
            © 2025 The Sharp Edge Barbershop. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#6b6560]">
            <span>Powered by</span>
            <Link href="https://chesapeakecode.com" className="text-[#C4A265] hover:underline font-medium">
              Chesapeake Code
            </Link>
          </div>
          <div className="flex gap-4 text-xs text-[#6b6560]">
            <Link href="/privacy" className="hover:text-[#C4A265] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[#C4A265] transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
