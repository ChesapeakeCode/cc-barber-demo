import Link from 'next/link';
import { Star, Scissors, Calendar } from 'lucide-react';
import { BARBERS } from '@/lib/data';

export const metadata = { title: 'Our Barbers | The Sharp Edge Barbershop' };

export default function BarbersPage() {
  return (
    <div className="pt-16">
      <section className="py-16 px-4 bg-[#2C2C2C] text-[#F5F0E8] text-center">
        <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>The Team</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Meet Our Barbers</h1>
        <p className="text-[#a09080] max-w-xl mx-auto">Each barber brings a unique craft and passion. Find your perfect match and book directly.</p>
      </section>

      <section className="py-16 px-4 bg-[var(--bg)]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {BARBERS.map((barber) => (
            <div key={barber.id} className="card overflow-hidden flex flex-col sm:flex-row">
              {/* Avatar */}
              <div className="sm:w-40 h-40 sm:h-auto flex items-center justify-center text-4xl font-bold shrink-0"
                style={{ backgroundColor: `${barber.color}20`, color: barber.color, fontFamily: 'var(--font-playfair)' }}>
                {barber.name.split(' ').map((n: string) => n[0]).join('')}
              </div>
              {/* Info */}
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>{barber.name}</h2>
                    <p className="text-sm text-[var(--fg-muted)]">{barber.title}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${barber.available ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}`}
                    style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                    {barber.available ? '● Available' : '○ With Client'}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-3.5 h-3.5 text-[#C4A265] fill-[#C4A265]" />
                  <span className="text-sm font-semibold">{barber.rating}</span>
                  <span className="text-xs text-[var(--fg-muted)]">({barber.reviewCount} reviews)</span>
                  <span className="text-xs text-[var(--fg-muted)]">· {barber.experience}</span>
                </div>
                <p className="text-sm text-[var(--fg-muted)] mb-3 leading-relaxed line-clamp-2">{barber.bio}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {barber.specialties.map((s: string) => (
                    <span key={s} className="text-xs bg-[#C4A265]/10 text-[#C4A265] px-2 py-0.5 rounded-full">{s}</span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <Link href={`/book?barber=${barber.id}`} className="btn-gold px-4 py-2 rounded text-xs flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Book {barber.name.split(' ')[0]}
                  </Link>
                  <span className="text-xs text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                    Next: {barber.nextSlot}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 text-center bg-[var(--bg-card)] border-t border-[var(--border)]">
        <p className="text-[var(--fg-muted)] text-sm mb-4">Not sure who to book? Call us and we'll match you with the right barber.</p>
        <a href="tel:3015550142" className="text-[#C4A265] font-semibold hover:underline">(301) 555-0142</a>
      </section>
    </div>
  );
}
