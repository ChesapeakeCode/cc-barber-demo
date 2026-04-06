'use client';

import { useState } from 'react';

const CATEGORIES = ['All', 'Fades', 'Beard', 'Color', 'Classic', 'Special'];

const GALLERY_ITEMS = [
  { id: 1, category: 'Fades', title: 'High Skin Fade', barber: 'Marcus Webb', color: '#8B6914' },
  { id: 2, category: 'Beard', title: 'Full Beard Design', barber: 'Darnell Price', color: '#4a6741' },
  { id: 3, category: 'Color', title: 'Ash Blonde Color', barber: 'Sofia Reyes', color: '#7a6a8a' },
  { id: 4, category: 'Classic', title: 'Classic Taper', barber: 'Tommy Chen', color: '#4a6882' },
  { id: 5, category: 'Fades', title: 'Drop Fade', barber: 'Darnell Price', color: '#6b4a2e' },
  { id: 6, category: 'Beard', title: 'Beard + Fade Combo', barber: 'Marcus Webb', color: '#2e5c4a' },
  { id: 7, category: 'Special', title: 'Hair Art Design', barber: 'Darnell Price', color: '#5c2e6b' },
  { id: 8, category: 'Classic', title: 'Scissor Cut', barber: 'Tommy Chen', color: '#3d5c6b' },
  { id: 9, category: 'Color', title: 'Gray Blending', barber: 'Sofia Reyes', color: '#6b5a3d' },
  { id: 10, category: 'Fades', title: 'Burst Fade', barber: 'Marcus Webb', color: '#8B3a14' },
  { id: 11, category: 'Beard', title: 'Goatee Shape', barber: 'Darnell Price', color: '#3d6b4a' },
  { id: 12, category: 'Special', title: 'Two-Block Cut', barber: 'Tommy Chen', color: '#2e3d6b' },
];

export default function GalleryPage() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.category === active);

  return (
    <div className="pt-16">
      <section className="py-16 px-4 bg-[#2C2C2C] text-[#F5F0E8] text-center">
        <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Our Work</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Gallery</h1>
        <p className="text-[#a09080] max-w-xl mx-auto">Real clients. Real results. Browse our portfolio of cuts, shaves, and styles.</p>
      </section>

      <section className="py-12 px-4 bg-[var(--bg)]">
        <div className="max-w-6xl mx-auto">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                  active === cat
                    ? 'bg-[#C4A265] text-[#1c1814] font-semibold'
                    : 'border border-[var(--border)] text-[var(--fg-muted)] hover:border-[#C4A265] hover:text-[#C4A265]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item) => (
              <div key={item.id} className="group relative rounded-lg overflow-hidden aspect-square cursor-pointer">
                <div className="w-full h-full flex items-center justify-center text-[#F5F0E8] text-sm font-medium transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: item.color, fontFamily: 'var(--font-playfair)' }}>
                  <div className="text-center px-2">
                    <p className="font-bold text-base mb-1">{item.title}</p>
                    <p className="text-xs opacity-70">by {item.barber.split(' ')[0]}</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end p-3">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs text-[#F5F0E8] bg-[#C4A265] px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-[var(--fg-muted)] mt-8" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
            Showing {filtered.length} of {GALLERY_ITEMS.length} photos
          </p>
        </div>
      </section>
    </div>
  );
}
