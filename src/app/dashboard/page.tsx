import Link from 'next/link';
import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, Star, Clock, AlertCircle } from 'lucide-react';
import { ANALYTICS, BOOKINGS, WALK_IN_QUEUE, BARBERS } from '@/lib/data';

function StatCard({ label, value, sub, trend, icon: Icon, color = '#C4A265' }: {
  label: string; value: string; sub: string; trend?: number; icon: React.ElementType; color?: string;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
          <Icon className="w-4.5 h-4.5" style={{ color }} />
        </div>
        {trend !== undefined && (
          <span className={`flex items-center gap-0.5 text-xs font-medium ${trend >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}
            style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
            {trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold mb-0.5" style={{ fontFamily: 'var(--font-playfair)' }}>{value}</p>
      <p className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{label}</p>
      <p className="text-xs text-[var(--fg-muted)] mt-0.5">{sub}</p>
    </div>
  );
}

export default function DashboardHome() {
  const todayBookings = BOOKINGS.filter(b => b.date === '2025-04-05');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Good morning, Marcus</h1>
        <p className="text-sm text-[var(--fg-muted)] mt-0.5">Here's what's happening today at The Sharp Edge.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Revenue Today" value={`$${ANALYTICS.revenue.today.toLocaleString()}`} sub="vs $1,080 yesterday" trend={ANALYTICS.revenue.trend} icon={DollarSign} />
        <StatCard label="Bookings Today" value={String(ANALYTICS.bookings.today)} sub={`${ANALYTICS.bookings.week} this week`} trend={ANALYTICS.bookings.trend} icon={Calendar} />
        <StatCard label="Walk-In Queue" value={String(WALK_IN_QUEUE.length)} sub="~30 min avg wait" icon={Users} color="#6b8fa3" />
        <StatCard label="Avg Rating" value="4.9" sub="676 total reviews" icon={Star} color="#a67c8a" />
      </div>

      {/* Alert */}
      <div className="flex items-center gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
        <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
        <p className="text-sm text-amber-800 dark:text-amber-300">
          <span className="font-semibold">2 bookings pending confirmation</span> — review before 10 AM.
          <Link href="/dashboard/bookings" className="ml-2 underline">View →</Link>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's schedule */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Today's Schedule</h2>
            <Link href="/dashboard/bookings" className="text-xs text-[#C4A265] hover:underline">View all →</Link>
          </div>
          <div className="space-y-2">
            {todayBookings.map((b) => {
              const barber = BARBERS.find(br => br.id === b.barber);
              return (
                <div key={b.id} className="flex items-center gap-3 py-2 border-b border-[var(--border)] last:border-0">
                  <div className="text-xs text-[var(--fg-muted)] w-16 shrink-0" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{b.time}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{b.client}</p>
                    <p className="text-xs text-[var(--fg-muted)] truncate">{b.service} · {barber?.name.split(' ')[0]}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${b.status === 'confirmed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}`}
                    style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                    {b.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Barber status */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Barber Status</h2>
            <span className="text-xs text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Live</span>
          </div>
          <div className="space-y-3">
            {BARBERS.map((barber) => (
              <div key={barber.id} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                  style={{ backgroundColor: `${barber.color}20`, color: barber.color }}>
                  {barber.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{barber.name.split(' ')[0]}</p>
                  <p className="text-xs text-[var(--fg-muted)]">{barber.bookings} total cuts</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${barber.available ? 'bg-green-500' : 'bg-yellow-500'}`} />
                  <span className="text-xs text-[var(--fg-muted)]">{barber.available ? 'Available' : 'With client'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue chart (simple bars) */}
      <div className="card p-5">
        <h2 className="font-bold mb-5" style={{ fontFamily: 'var(--font-playfair)' }}>Monthly Revenue</h2>
        <div className="flex items-end gap-3 h-40">
          {ANALYTICS.monthlyData.map((d, i) => {
            const maxRev = Math.max(...ANALYTICS.monthlyData.map(m => m.revenue));
            const height = (d.revenue / maxRev) * 100;
            const isLast = i === ANALYTICS.monthlyData.length - 1;
            return (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <p className="text-xs font-semibold" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                  ${(d.revenue / 1000).toFixed(0)}k
                </p>
                <div className="w-full rounded-t transition-all" style={{
                  height: `${height}%`,
                  backgroundColor: isLast ? '#C4A265' : '#C4A26540'
                }} />
                <p className="text-xs text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{d.month}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
