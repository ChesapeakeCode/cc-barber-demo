import { Award, Star, Gift } from 'lucide-react';
import { CRM_CLIENTS, LOYALTY_TIERS } from '@/lib/data';

function getTier(points: number) {
  return LOYALTY_TIERS.findLast(t => points >= t.min) || LOYALTY_TIERS[0];
}

export default function LoyaltyPage() {
  const tierCounts = LOYALTY_TIERS.map(tier => ({
    ...tier,
    count: CRM_CLIENTS.filter(c => {
      const t = getTier(c.loyaltyPoints);
      return t.name === tier.name;
    }).length,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Loyalty Program</h1>
        <p className="text-sm text-[var(--fg-muted)]">Reward your most loyal clients and drive retention.</p>
      </div>

      {/* Tier breakdown */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {tierCounts.map(tier => (
          <div key={tier.name} className="card p-5 text-center">
            <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
              style={{ backgroundColor: `${tier.color}20` }}>
              <Award className="w-5 h-5" style={{ color: tier.color }} />
            </div>
            <p className="text-2xl font-bold mb-0.5" style={{ fontFamily: 'var(--font-playfair)', color: tier.color }}>{tier.count}</p>
            <p className="text-sm font-semibold">{tier.name}</p>
            <p className="text-xs text-[var(--fg-muted)] mt-0.5" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
              {tier.min === 0 ? '0' : `${tier.min}`}–{tier.max === Infinity ? '∞' : tier.max} pts
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tier details */}
        <div className="card p-5">
          <h2 className="font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Tier Benefits</h2>
          <div className="space-y-4">
            {LOYALTY_TIERS.map(tier => (
              <div key={tier.name} className="border border-[var(--border)] rounded-lg p-4"
                style={{ borderLeftColor: tier.color, borderLeftWidth: 3 }}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-bold" style={{ color: tier.color, fontFamily: 'var(--font-playfair)' }}>{tier.name}</span>
                  <span className="text-xs text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                    {tier.min}–{tier.max === Infinity ? '∞' : tier.max} pts
                  </span>
                </div>
                <ul className="space-y-1">
                  {tier.perks.map(perk => (
                    <li key={perk} className="text-xs text-[var(--fg-muted)] flex items-center gap-1.5">
                      <Star className="w-3 h-3 shrink-0" style={{ color: tier.color }} />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Client leaderboard */}
        <div className="card p-5">
          <h2 className="font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Top Loyalty Members</h2>
          <div className="space-y-3">
            {[...CRM_CLIENTS]
              .sort((a, b) => b.loyaltyPoints - a.loyaltyPoints)
              .map((client, i) => {
                const tier = getTier(client.loyaltyPoints);
                const nextTier = LOYALTY_TIERS[LOYALTY_TIERS.findIndex(t => t.name === tier.name) + 1];
                const progress = nextTier
                  ? ((client.loyaltyPoints - tier.min) / (nextTier.min - tier.min)) * 100
                  : 100;
                return (
                  <div key={client.id} className="flex items-center gap-3">
                    <span className="text-sm font-bold w-5 text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                      {i + 1}
                    </span>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                      style={{ backgroundColor: `${tier.color}20`, color: tier.color }}>
                      {client.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-semibold">{client.name}</p>
                        <span className="text-xs" style={{ color: tier.color, fontFamily: 'var(--font-ibm-plex-mono)' }}>
                          {client.loyaltyPoints} pts
                        </span>
                      </div>
                      <div className="h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all"
                          style={{ width: `${progress}%`, backgroundColor: tier.color }} />
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Promotions */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Active Promotions</h2>
          <button className="btn-gold px-3 py-1.5 rounded text-xs">+ New Promo</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: 'Birthday Month', desc: '10% off for all members in their birthday month', active: true, redemptions: 14 },
            { title: 'Refer a Friend', desc: 'Earn 50 bonus points for every new client referred', active: true, redemptions: 28 },
            { title: 'Spring Special', desc: 'Double points on color services through April 30', active: true, redemptions: 7 },
          ].map(promo => (
            <div key={promo.title} className="bg-[var(--bg)] rounded-lg p-4 border border-[var(--border)]">
              <div className="flex items-start gap-2 mb-2">
                <Gift className="w-4 h-4 text-[#C4A265] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">{promo.title}</p>
                  <p className="text-xs text-[var(--fg-muted)] mt-0.5">{promo.desc}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">Active</span>
                <span className="text-xs text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{promo.redemptions} redeemed</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
