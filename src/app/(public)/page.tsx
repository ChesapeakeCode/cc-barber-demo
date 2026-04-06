import Link from 'next/link';
import { Scissors, Star, Clock, MapPin, ChevronRight, Award, Users, Calendar } from 'lucide-react';
import { REVIEWS, BARBERS, SERVICES } from '@/lib/data';

export default function HomePage() {
  const topReviews = REVIEWS.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#2C2C2C]">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #C4A265 0, #C4A265 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2C2C2C]/80 via-transparent to-[#2C2C2C]/90" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[#C4A265] text-xs uppercase tracking-widest mb-6 border border-[#C4A265]/30 rounded-full px-4 py-1.5"
            style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
            <Scissors className="w-3 h-3" />
            Est. 2007 · Frederick, MD
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-[#F5F0E8] mb-4 leading-tight"
            style={{ fontFamily: 'var(--font-playfair)' }}>
            The Sharp Edge
            <span className="block text-[#C4A265]">Barbershop</span>
          </h1>
          <p className="text-lg md:text-xl text-[#a09080] mb-8 max-w-2xl mx-auto leading-relaxed">
            Premium cuts. Classic shaves. Modern styling. Where every detail matters and every client leaves sharp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="btn-gold px-8 py-3.5 rounded text-base font-semibold">
              Book Your Appointment
            </Link>
            <Link href="/services" className="px-8 py-3.5 rounded border border-[#C4A265]/50 text-[#C4A265] hover:bg-[#C4A265]/10 transition-colors text-base font-medium">
              View Services
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              { value: '18+', label: 'Years Open' },
              { value: '4.9★', label: 'Google Rating' },
              { value: '4 Barbers', label: 'Expert Staff' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-bold text-[#C4A265]" style={{ fontFamily: 'var(--font-playfair)' }}>{value}</p>
                <p className="text-xs text-[#6b6560] mt-0.5" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#6b6560]">
          <span className="text-xs tracking-widest" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#6b6560] to-transparent" />
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 px-4 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-2" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Why We're Different</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>The Sharp Edge Experience</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'Master Craftsmen', desc: 'Every barber on our team has 5+ years of specialized training. No rookies, no compromises.' },
              { icon: Clock, title: 'Respect Your Time', desc: 'Online booking, live queue updates, and on-time appointments. No more waiting 2 hours for a 30-minute cut.' },
              { icon: Users, title: 'Built for Community', desc: 'From kids to seniors, first-timers to regulars — everyone gets the same premium treatment.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6 hover:border-[#C4A265]/40 transition-colors">
                <div className="w-10 h-10 rounded-full bg-[#C4A265]/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#C4A265]" />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>{title}</h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-20 px-4 bg-[#2C2C2C] text-[#F5F0E8]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-2" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>What We Offer</p>
              <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Popular Services</h2>
            </div>
            <Link href="/services" className="flex items-center gap-1 text-[#C4A265] text-sm hover:gap-2 transition-all">
              View all services <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SERVICES[0].items.slice(0, 4).map((svc) => (
              <div key={svc.name} className="bg-[#3d3d3d] rounded-lg p-5 hover:bg-[#4a4a4a] transition-colors">
                <p className="text-xs text-[#C4A265] mb-1" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{svc.duration} min</p>
                <h3 className="font-bold text-[#F5F0E8] mb-1" style={{ fontFamily: 'var(--font-playfair)' }}>{svc.name}</h3>
                <p className="text-xs text-[#a09080] mb-3">{svc.description}</p>
                <p className="text-xl font-bold text-[#C4A265]">${svc.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Barbers preview */}
      <section className="py-20 px-4 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-2" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Meet the Team</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Our Barbers</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {BARBERS.map((barber) => (
              <div key={barber.id} className="card overflow-hidden group">
                <div className="h-40 flex items-center justify-center text-4xl font-bold"
                  style={{ backgroundColor: `${barber.color}20`, color: barber.color, fontFamily: 'var(--font-playfair)' }}>
                  {barber.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm mb-0.5" style={{ fontFamily: 'var(--font-playfair)' }}>{barber.name}</h3>
                  <p className="text-xs text-[var(--fg-muted)] mb-2">{barber.title}</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#C4A265] fill-[#C4A265]" />
                    <span className="text-xs font-semibold">{barber.rating}</span>
                    <span className="text-xs text-[var(--fg-muted)]">({barber.reviewCount})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/barbers" className="btn-gold px-6 py-2.5 rounded text-sm inline-block">
              Meet the Full Team
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 px-4 bg-[var(--bg-card)] border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-2" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Client Love</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>What They're Saying</h2>
            <div className="flex items-center justify-center gap-1 mt-3">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 text-[#C4A265] fill-[#C4A265]" />)}
              <span className="ml-2 text-sm font-semibold">4.9</span>
              <span className="text-sm text-[var(--fg-muted)] ml-1">· 676 reviews</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topReviews.map((review) => (
              <div key={review.id} className="card p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i <= review.rating ? 'text-[#C4A265] fill-[#C4A265]' : 'text-[var(--border)]'}`} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)] mb-4">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">{review.author}</p>
                    <p className="text-xs text-[var(--fg-muted)]">{review.service}</p>
                  </div>
                  <span className="text-xs text-[#C4A265] bg-[#C4A265]/10 px-2 py-0.5 rounded-full"
                    style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                    {review.platform}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/reviews" className="text-[#C4A265] text-sm hover:underline">
              Read all reviews →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-[#C4A265]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1c1814] mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
            Ready to Look Sharp?
          </h2>
          <p className="text-[#3d2e1a] mb-8 text-lg">
            Book your appointment in 60 seconds. Walk-ins always welcome.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="bg-[#1c1814] text-[#F5F0E8] px-8 py-3.5 rounded font-semibold hover:bg-[#2C2C2C] transition-colors text-base">
              Book Online
            </Link>
            <a href="tel:3015550142" className="border-2 border-[#1c1814] text-[#1c1814] px-8 py-3.5 rounded font-semibold hover:bg-[#1c1814]/10 transition-colors text-base flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
