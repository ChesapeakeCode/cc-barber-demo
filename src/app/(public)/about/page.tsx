import Link from 'next/link';
import { Scissors, Award, Heart, Users } from 'lucide-react';

export const metadata = { title: 'About | The Sharp Edge Barbershop' };

export default function AboutPage() {
  return (
    <div className="pt-16">
      <section className="py-20 px-4 bg-[#2C2C2C] text-[#F5F0E8]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-4" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Est. 2007</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
            Our Story
          </h1>
          <p className="text-[#a09080] text-lg leading-relaxed max-w-3xl">
            The Sharp Edge was born in 2007 when Marcus Webb set down his New York scissors and decided Frederick, MD deserved a real barbershop — one that combined old-school craftsmanship with a modern, welcoming space.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Where It Started</h2>
              <p className="text-[var(--fg-muted)] leading-relaxed mb-4">
                Marcus grew up watching his grandfather cut hair in Baltimore — a small shop where people came not just for cuts but for connection. When Marcus finished his master barber certification in New York, he knew he wanted to recreate that sense of community in Frederick.
              </p>
              <p className="text-[var(--fg-muted)] leading-relaxed">
                The Sharp Edge opened with one chair, a used barber pole, and a lot of determination. Eighteen years later, we have four talented barbers, a loyal community of thousands, and the same north star: make every client feel sharp when they leave.
              </p>
            </div>
            <div className="bg-[#2C2C2C] rounded-xl p-8 text-[#F5F0E8]">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '18', label: 'Years in Business' },
                  { value: '4', label: 'Expert Barbers' },
                  { value: '12K+', label: 'Happy Clients' },
                  { value: '4.9★', label: 'Google Rating' },
                ].map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <p className="text-3xl font-bold text-[#C4A265] mb-1" style={{ fontFamily: 'var(--font-playfair)' }}>{value}</p>
                    <p className="text-xs text-[#6b6560]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="gold-divider" />

          <div>
            <h2 className="text-3xl font-bold mb-8 text-center" style={{ fontFamily: 'var(--font-playfair)' }}>Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Scissors, title: 'Craft First', desc: 'We never stop learning. Every barber trains continuously to stay ahead of trends and techniques.' },
                { icon: Heart, title: 'Community Rooted', desc: 'We support local schools, sponsor youth leagues, and give back to the Frederick community that built us.' },
                { icon: Users, title: 'Everyone Welcome', desc: 'Kids, seniors, first-timers, regulars — every client gets the same premium treatment regardless of background.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#C4A265]/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-[#C4A265]" />
                  </div>
                  <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>{title}</h3>
                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="gold-divider" />

          <div className="bg-[#C4A265]/10 border border-[#C4A265]/30 rounded-xl p-8">
            <div className="flex items-start gap-4">
              <Award className="w-8 h-8 text-[#C4A265] shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>Awards & Recognition</h3>
                <ul className="space-y-2 text-sm text-[var(--fg-muted)]">
                  <li>🏆 Frederick Best of 2024 — Best Barbershop</li>
                  <li>🏆 Maryland Barbering Association — Excellence Award 2023</li>
                  <li>🏆 Frederick Magazine — Top 5 Grooming Destination 2022–2024</li>
                  <li>🏆 Yelp — Elite Business 2021–2024</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="py-12 px-4 text-center bg-[var(--bg-card)] border-t border-[var(--border)]">
        <p className="text-[var(--fg-muted)] mb-4">Come see for yourself what 18 years of craft looks like.</p>
        <Link href="/book" className="btn-gold px-8 py-3 rounded text-sm font-semibold inline-block">Book Your Visit</Link>
      </div>
    </div>
  );
}
