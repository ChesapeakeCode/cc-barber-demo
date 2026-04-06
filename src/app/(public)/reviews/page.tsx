import { Star } from 'lucide-react';
import { REVIEWS, BARBERS } from '@/lib/data';

export const metadata = { title: 'Reviews | The Sharp Edge Barbershop' };

export default function ReviewsPage() {
  return (
    <div className="pt-16">
      <section className="py-16 px-4 bg-[#2C2C2C] text-[#F5F0E8] text-center">
        <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Client Feedback</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Reviews</h1>
        <div className="flex items-center justify-center gap-1 mb-2">
          {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 text-[#C4A265] fill-[#C4A265]" />)}
        </div>
        <p className="text-2xl font-bold text-[#C4A265]" style={{ fontFamily: 'var(--font-playfair)' }}>4.9 out of 5</p>
        <p className="text-[#a09080] mt-1">Based on 676 verified reviews across Google, Yelp, and Facebook</p>
      </section>

      {/* Rating breakdown */}
      <section className="py-10 px-4 bg-[var(--bg-card)] border-b border-[var(--border)]">
        <div className="max-w-lg mx-auto space-y-2">
          {[
            { stars: 5, count: 591, pct: 87 },
            { stars: 4, count: 68, pct: 10 },
            { stars: 3, count: 14, pct: 2 },
            { stars: 2, count: 2, pct: 0 },
            { stars: 1, count: 1, pct: 0 },
          ].map(({ stars, count, pct }) => (
            <div key={stars} className="flex items-center gap-3">
              <span className="text-sm w-8 text-right" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{stars}★</span>
              <div className="flex-1 h-2.5 bg-[var(--border)] rounded-full overflow-hidden">
                <div className="h-full bg-[#C4A265] rounded-full" style={{ width: `${pct}%` }} />
              </div>
              <span className="text-xs text-[var(--fg-muted)] w-8" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{count}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-14 px-4 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto space-y-6">
          {REVIEWS.map((review) => {
            const barber = BARBERS.find(b => b.id === review.barber);
            return (
              <div key={review.id} className="card p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold">{review.author}</p>
                    <p className="text-xs text-[var(--fg-muted)]">
                      with {barber?.name} · {review.service}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-0.5">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i <= review.rating ? 'text-[#C4A265] fill-[#C4A265]' : 'text-[var(--border)]'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-[#C4A265] bg-[#C4A265]/10 px-2 py-0.5 rounded-full"
                      style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                      {review.platform}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">"{review.text}"</p>
                <p className="text-xs text-[var(--fg-muted)] mt-3" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                  {review.verified ? '✓ Verified Visit · ' : ''}{review.date}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <p className="text-sm text-[var(--fg-muted)] mb-3">Had a great experience? Leave us a review!</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {['Google', 'Yelp', 'Facebook'].map((platform) => (
              <a key={platform} href="#" className="px-4 py-2 border border-[var(--border)] rounded text-sm hover:border-[#C4A265] hover:text-[#C4A265] transition-colors">
                Review on {platform}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
