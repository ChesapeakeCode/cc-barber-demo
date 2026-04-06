'use client';

import { useState } from 'react';
import { Star, Reply, CheckCircle, Flag } from 'lucide-react';
import { REVIEWS, BARBERS } from '@/lib/data';

export default function DashboardReviewsPage() {
  const [reviews, setReviews] = useState(REVIEWS.map(r => ({ ...r, replied: false })));
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');

  const sendReply = (id: number) => {
    setReviews(rs => rs.map(r => r.id === id ? { ...r, replied: true } : r));
    setReplyingTo(null);
    setReplyText('');
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Reviews</h1>
          <p className="text-sm text-[var(--fg-muted)]">Manage and respond to client feedback</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Avg Rating', value: '4.9★', sub: '676 reviews' },
          { label: 'Replied', value: `${reviews.filter(r => r.replied).length}/${reviews.length}`, sub: 'response rate' },
          { label: 'This Month', value: '42', sub: 'new reviews' },
        ].map(({ label, value, sub }) => (
          <div key={label} className="card p-4 text-center">
            <p className="text-xl font-bold text-[#C4A265]" style={{ fontFamily: 'var(--font-playfair)' }}>{value}</p>
            <p className="text-xs font-semibold mt-0.5" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{label}</p>
            <p className="text-xs text-[var(--fg-muted)]">{sub}</p>
          </div>
        ))}
      </div>

      {/* Reviews */}
      <div className="space-y-4">
        {reviews.map((review) => {
          const barber = BARBERS.find(b => b.id === review.barber);
          return (
            <div key={review.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-bold">{review.author}</p>
                  <p className="text-xs text-[var(--fg-muted)]">{barber?.name} · {review.service} · {review.date}</p>
                </div>
                <div className="flex items-center gap-2">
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

              <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-4">"{review.text}"</p>

              {review.replied && (
                <div className="bg-[#C4A265]/10 border border-[#C4A265]/30 rounded-lg p-3 mb-3">
                  <p className="text-xs font-semibold text-[#C4A265] mb-1">Owner Response</p>
                  <p className="text-xs text-[var(--fg-muted)]">Thank you for the kind words! We love having you at The Sharp Edge. See you next time! — Marcus</p>
                </div>
              )}

              {replyingTo === review.id && (
                <div className="mb-3">
                  <textarea
                    value={replyText}
                    onChange={e => setReplyText(e.target.value)}
                    placeholder="Write your reply..."
                    rows={3}
                    className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265] resize-none"
                  />
                  <div className="flex gap-2 mt-2">
                    <button onClick={() => sendReply(review.id)} className="btn-gold px-3 py-1.5 rounded text-xs">Post Reply</button>
                    <button onClick={() => setReplyingTo(null)} className="px-3 py-1.5 rounded border border-[var(--border)] text-xs">Cancel</button>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                {!review.replied && (
                  <button
                    onClick={() => setReplyingTo(replyingTo === review.id ? null : review.id)}
                    className="flex items-center gap-1 text-xs text-[#C4A265] hover:underline"
                  >
                    <Reply className="w-3.5 h-3.5" /> Reply
                  </button>
                )}
                {review.replied && (
                  <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                    <CheckCircle className="w-3.5 h-3.5" /> Replied
                  </span>
                )}
                <button className="flex items-center gap-1 text-xs text-[var(--fg-muted)] hover:text-red-500 transition-colors">
                  <Flag className="w-3.5 h-3.5" /> Flag
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
