import Link from 'next/link';
import { Clock, CheckCircle } from 'lucide-react';
import { SERVICES } from '@/lib/data';

export const metadata = { title: 'Services | The Sharp Edge Barbershop' };

export default function ServicesPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-16 px-4 bg-[#2C2C2C] text-[#F5F0E8] text-center">
        <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>What We Offer</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Our Services</h1>
        <p className="text-[#a09080] max-w-xl mx-auto">Every service is performed with precision and care. All prices listed are starting prices — ask your barber for a custom quote.</p>
      </section>

      {/* Services */}
      <section className="py-16 px-4 bg-[var(--bg)]">
        <div className="max-w-5xl mx-auto space-y-14">
          {SERVICES.map((cat) => (
            <div key={cat.category}>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>{cat.category}</h2>
                <div className="flex-1 h-px bg-[var(--border)]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.items.map((item) => (
                  <div key={item.name} className="card p-5 hover:border-[#C4A265]/40 transition-colors group">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-base" style={{ fontFamily: 'var(--font-playfair)' }}>{item.name}</h3>
                      <span className="text-xl font-bold text-[#C4A265] shrink-0 ml-2">${item.price}</span>
                    </div>
                    <p className="text-sm text-[var(--fg-muted)] mb-3 leading-relaxed">{item.description}</p>
                    <div className="flex items-center gap-1 text-xs text-[var(--fg-muted)]"
                      style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                      <Clock className="w-3 h-3" />
                      {item.duration} min
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Perks */}
      <section className="py-14 px-4 bg-[var(--bg-card)] border-t border-[var(--border)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>Every Visit Includes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {[
              'Hot towel neck treatment',
              'Neck shave & lineup',
              'Professional finish spray',
              'Style consultation',
              'Complimentary beverage',
              'Loyalty points earned',
            ].map((perk) => (
              <div key={perk} className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-[#C4A265] shrink-0" />
                {perk}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="py-12 px-4 text-center bg-[var(--bg)]">
        <Link href="/book" className="btn-gold px-8 py-3.5 rounded text-base font-semibold inline-block">
          Book a Service
        </Link>
      </div>
    </div>
  );
}
