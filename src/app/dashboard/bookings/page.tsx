'use client';

import { useState } from 'react';
import { CheckCircle, X, Calendar, Search } from 'lucide-react';
import { BOOKINGS, BARBERS } from '@/lib/data';

export default function BookingsPage() {
  const [bookings, setBookings] = useState(BOOKINGS);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = bookings.filter(b => {
    const matchSearch = b.client.toLowerCase().includes(search.toLowerCase()) || b.service.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || b.status === filter;
    return matchSearch && matchFilter;
  });

  const confirm = (id: string) => setBookings(bs => bs.map(b => b.id === id ? { ...b, status: 'confirmed' } : b));
  const cancel = (id: string) => setBookings(bs => bs.filter(b => b.id !== id));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Bookings</h1>
          <p className="text-sm text-[var(--fg-muted)]">{filtered.length} bookings</p>
        </div>
        <button className="btn-gold px-4 py-2 rounded text-sm flex items-center gap-1.5">
          <Calendar className="w-4 h-4" /> New Booking
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--fg-muted)]" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search clients or services..."
            className="w-full pl-9 pr-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'confirmed', 'pending'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded text-sm capitalize transition-colors ${filter === f ? 'bg-[#C4A265] text-[#1c1814] font-semibold' : 'border border-[var(--border)] text-[var(--fg-muted)] hover:border-[#C4A265]'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--fg-muted)]">
                <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Client</th>
                <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold hidden sm:table-cell" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Barber</th>
                <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold">Service</th>
                <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold hidden md:table-cell" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Date/Time</th>
                <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold">Status</th>
                <th className="text-right px-4 py-3 text-xs uppercase tracking-wider font-semibold hidden sm:table-cell" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Amount</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => {
                const barber = BARBERS.find(br => br.id === b.barber);
                return (
                  <tr key={b.id} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg)] transition-colors">
                    <td className="px-4 py-3 font-medium">{b.client}</td>
                    <td className="px-4 py-3 text-[var(--fg-muted)] hidden sm:table-cell">{barber?.name.split(' ')[0]}</td>
                    <td className="px-4 py-3 text-[var(--fg-muted)]">{b.service}</td>
                    <td className="px-4 py-3 text-[var(--fg-muted)] hidden md:table-cell text-xs" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{b.date} {b.time}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${b.status === 'confirmed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}`}
                        style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold hidden sm:table-cell" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>${b.amount}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        {b.status === 'pending' && (
                          <button onClick={() => confirm(b.id)} className="p-1.5 rounded hover:bg-green-100 dark:hover:bg-green-900/30 text-green-600 transition-colors">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button onClick={() => cancel(b.id)} className="p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
