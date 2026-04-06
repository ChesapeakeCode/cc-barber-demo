import { TrendingUp, DollarSign, Users, Calendar, Star, Award } from 'lucide-react';
import { ANALYTICS, BARBERS } from '@/lib/data';

export default function AnalyticsPage() {
  const maxRev = Math.max(...ANALYTICS.monthlyData.map(m => m.revenue));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Analytics</h1>
        <p className="text-sm text-[var(--fg-muted)]">Business performance overview.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: 'Monthly Revenue', value: `$${ANALYTICS.revenue.month.toLocaleString()}`, sub: `${ANALYTICS.revenue.trend > 0 ? '+' : ''}${ANALYTICS.revenue.trend}% vs last month`, icon: DollarSign },
          { label: 'Monthly Bookings', value: ANALYTICS.bookings.month, sub: `${ANALYTICS.bookings.trend > 0 ? '+' : ''}${ANALYTICS.bookings.trend}% vs last month`, icon: Calendar },
          { label: 'New Clients', value: ANALYTICS.newClients.month, sub: `${ANALYTICS.newClients.trend > 0 ? '+' : ''}${ANALYTICS.newClients.trend}% vs last month`, icon: Users },
          { label: 'Avg Ticket', value: `$${ANALYTICS.avgTicket}`, sub: 'per service', icon: DollarSign },
          { label: 'Retention Rate', value: `${ANALYTICS.retention}%`, sub: 'clients returning', icon: TrendingUp },
          { label: 'Top Service', value: ANALYTICS.topService, sub: 'most booked', icon: Award },
        ].map(({ label, value, sub, icon: Icon }) => (
          <div key={label} className="card p-5">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#C4A265]/10 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#C4A265]" />
              </div>
              <div>
                <p className="text-xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>{value}</p>
                <p className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{label}</p>
                <p className="text-xs text-[var(--fg-muted)] mt-0.5">{sub}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue chart */}
      <div className="card p-5">
        <h2 className="font-bold mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Revenue Trend — Last 6 Months</h2>
        <div className="flex items-end gap-4 h-48">
          {ANALYTICS.monthlyData.map((d, i) => {
            const height = (d.revenue / maxRev) * 100;
            const isLast = i === ANALYTICS.monthlyData.length - 1;
            return (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <p className="text-xs font-bold text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                  ${(d.revenue / 1000).toFixed(1)}k
                </p>
                <div className="w-full rounded-t-md transition-all relative group"
                  style={{ height: `${height}%`, backgroundColor: isLast ? '#C4A265' : '#C4A26540' }}>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#2C2C2C] text-[#F5F0E8] text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                    style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                    {d.bookings} bookings
                  </div>
                </div>
                <p className="text-xs text-[var(--fg-muted)]">{d.month}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Barber performance */}
      <div className="card p-5">
        <h2 className="font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Barber Performance</h2>
        <div className="space-y-4">
          {BARBERS.map(barber => {
            const maxBookings = Math.max(...BARBERS.map(b => b.bookings));
            const pct = (barber.bookings / maxBookings) * 100;
            const estRevenue = barber.bookings * 48;
            return (
              <div key={barber.id} className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  style={{ backgroundColor: `${barber.color}20`, color: barber.color }}>
                  {barber.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-sm font-semibold">{barber.name}</p>
                    <div className="flex items-center gap-3 text-xs text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 text-[#C4A265] fill-[#C4A265]" />{barber.rating}</span>
                      <span>{barber.bookings} cuts</span>
                      <span>${(estRevenue / 1000).toFixed(0)}k</span>
                    </div>
                  </div>
                  <div className="h-2 bg-[var(--border)] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: barber.color }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Service mix */}
      <div className="card p-5">
        <h2 className="font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Service Mix</h2>
        <div className="space-y-3">
          {[
            { service: 'Skin Fade', pct: 34, count: 116 },
            { service: 'Classic Cut', pct: 22, count: 75 },
            { service: 'Cut + Beard', pct: 18, count: 62 },
            { service: 'Hot Towel Shave', pct: 12, count: 41 },
            { service: 'Color', pct: 8, count: 27 },
            { service: 'Other', pct: 6, count: 21 },
          ].map(({ service, pct, count }) => (
            <div key={service} className="flex items-center gap-3">
              <p className="text-sm w-36 shrink-0">{service}</p>
              <div className="flex-1 h-2.5 bg-[var(--border)] rounded-full overflow-hidden">
                <div className="h-full bg-[#C4A265] rounded-full" style={{ width: `${pct}%` }} />
              </div>
              <div className="text-xs text-[var(--fg-muted)] w-20 text-right" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                {pct}% ({count})
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
