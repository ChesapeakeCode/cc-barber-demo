'use client';

import { useState } from 'react';
import { Search, Star, Phone, Mail, Tag } from 'lucide-react';
import { CRM_CLIENTS, LOYALTY_TIERS } from '@/lib/data';

function getTier(points: number) {
  return LOYALTY_TIERS.findLast(t => points >= t.min) || LOYALTY_TIERS[0];
}

export default function CRMPage() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = CRM_CLIENTS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const client = CRM_CLIENTS.find(c => c.id === selected);
  const tier = client ? getTier(client.loyaltyPoints) : null;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Client CRM</h1>
        <p className="text-sm text-[var(--fg-muted)]">{CRM_CLIENTS.length} clients in database</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* List */}
        <div className="lg:col-span-2 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--fg-muted)]" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search clients..."
              className="w-full pl-9 pr-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]"
            />
          </div>
          <div className="space-y-2">
            {filtered.map(c => {
              const t = getTier(c.loyaltyPoints);
              return (
                <button
                  key={c.id}
                  onClick={() => setSelected(c.id === selected ? null : c.id)}
                  className={`card w-full p-4 text-left transition-all hover:border-[#C4A265]/50 ${selected === c.id ? 'border-[#C4A265]' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                      style={{ backgroundColor: `${t.color}20`, color: t.color }}>
                      {c.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="font-bold text-sm">{c.name}</p>
                        <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                          style={{ backgroundColor: `${t.color}20`, color: t.color, fontFamily: 'var(--font-ibm-plex-mono)' }}>
                          {t.name}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--fg-muted)]">{c.visits} visits · ${c.ltv} LTV · Last: {c.lastVisit}</p>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {c.tags.map(tag => (
                          <span key={tag} className="text-xs bg-[#C4A265]/10 text-[#C4A265] px-1.5 py-0.5 rounded-full">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-[#C4A265]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>${c.ltv}</p>
                      <p className="text-xs text-[var(--fg-muted)]">lifetime</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail panel */}
        <div>
          {client && tier ? (
            <div className="card p-5 sticky top-0 space-y-4">
              <div className="text-center pb-4 border-b border-[var(--border)]">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-2"
                  style={{ backgroundColor: `${tier.color}20`, color: tier.color, fontFamily: 'var(--font-playfair)' }}>
                  {client.name.split(' ').map(n => n[0]).join('')}
                </div>
                <p className="font-bold text-lg" style={{ fontFamily: 'var(--font-playfair)' }}>{client.name}</p>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{ backgroundColor: `${tier.color}20`, color: tier.color }}>
                  {tier.name} Member
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-[var(--fg-muted)]">
                  <Phone className="w-3.5 h-3.5 text-[#C4A265]" /> {client.phone}
                </div>
                <div className="flex items-center gap-2 text-[var(--fg-muted)]">
                  <Mail className="w-3.5 h-3.5 text-[#C4A265]" /> {client.email}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Visits', value: client.visits },
                  { label: 'LTV', value: `$${client.ltv}` },
                  { label: 'Points', value: client.loyaltyPoints },
                  { label: 'Last Visit', value: client.lastVisit },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-[var(--bg)] rounded p-2 text-center">
                    <p className="text-sm font-bold" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{value}</p>
                    <p className="text-xs text-[var(--fg-muted)]">{label}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] mb-2">Perks</p>
                <ul className="space-y-1">
                  {tier.perks.map(p => (
                    <li key={p} className="text-xs text-[var(--fg-muted)] flex items-center gap-1.5">
                      <Star className="w-3 h-3 text-[#C4A265] fill-[#C4A265] shrink-0" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-2 pt-2">
                <button className="btn-gold flex-1 py-2 rounded text-xs font-semibold">Book Visit</button>
                <button className="flex-1 py-2 rounded border border-[var(--border)] text-xs hover:bg-[var(--border)] transition-colors">Send SMS</button>
              </div>
            </div>
          ) : (
            <div className="card p-8 text-center text-[var(--fg-muted)]">
              <Tag className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">Select a client to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
