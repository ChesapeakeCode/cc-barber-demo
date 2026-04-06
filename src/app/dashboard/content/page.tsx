'use client';

import { useState } from 'react';
import { FileText, Edit3, Check, X } from 'lucide-react';

const CONTENT_BLOCKS = [
  {
    id: 'hero-tagline',
    label: 'Hero Tagline',
    section: 'Homepage',
    value: 'Premium cuts. Classic shaves. Modern styling.',
  },
  {
    id: 'hero-subtext',
    label: 'Hero Subtext',
    section: 'Homepage',
    value: 'Where every detail matters and every client leaves sharp.',
  },
  {
    id: 'about-short',
    label: 'About (Short)',
    section: 'Homepage',
    value: 'Premium cuts, classic shaves, and modern styling in the heart of Frederick, MD. Walk-ins welcome — appointments preferred.',
  },
  {
    id: 'hours-note',
    label: 'Hours Note',
    section: 'Contact',
    value: 'Holiday hours may vary. Check our Instagram for updates.',
  },
  {
    id: 'booking-note',
    label: 'Booking Note',
    section: 'Booking',
    value: 'Walk-ins welcome! Online bookings get priority placement.',
  },
  {
    id: 'footer-tagline',
    label: 'Footer Tagline',
    section: 'Footer',
    value: '© 2025 The Sharp Edge Barbershop. All rights reserved.',
  },
];

const ANNOUNCEMENTS = [
  { id: 1, text: '🎉 Spring Promo: Double loyalty points on color services through April 30!', active: true },
  { id: 2, text: '📅 New barber joining the team in May — stay tuned!', active: false },
];

export default function ContentPage() {
  const [blocks, setBlocks] = useState(CONTENT_BLOCKS);
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [announcements, setAnnouncements] = useState(ANNOUNCEMENTS);

  const startEdit = (id: string, current: string) => {
    setEditing(id);
    setEditValue(current);
  };

  const saveEdit = (id: string) => {
    setBlocks(bs => bs.map(b => b.id === id ? { ...b, value: editValue } : b));
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Content Manager</h1>
        <p className="text-sm text-[var(--fg-muted)]">Edit website copy and manage announcements.</p>
      </div>

      {/* Announcements */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Site Announcements</h2>
          <button className="btn-gold px-3 py-1.5 rounded text-xs">+ New</button>
        </div>
        <div className="space-y-3">
          {announcements.map(ann => (
            <div key={ann.id} className="flex items-center gap-3 p-3 bg-[var(--bg)] rounded-lg border border-[var(--border)]">
              <div className="flex-1">
                <p className="text-sm">{ann.text}</p>
              </div>
              <label className="flex items-center gap-2 cursor-pointer shrink-0">
                <div
                  onClick={() => setAnnouncements(as => as.map(a => a.id === ann.id ? { ...a, active: !a.active } : a))}
                  className={`w-10 h-5.5 rounded-full relative transition-colors ${ann.active ? 'bg-[#C4A265]' : 'bg-[var(--border)]'}`}
                  style={{ height: '22px' }}
                >
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${ann.active ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </div>
                <span className="text-xs text-[var(--fg-muted)]">{ann.active ? 'Live' : 'Off'}</span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Content blocks */}
      <div className="card p-5">
        <h2 className="font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Website Copy</h2>
        <div className="space-y-3">
          {['Homepage', 'Contact', 'Booking', 'Footer'].map(section => {
            const sectionBlocks = blocks.filter(b => b.section === section);
            return (
              <div key={section}>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C4A265] mb-2 mt-4 first:mt-0"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                  {section}
                </p>
                <div className="space-y-2">
                  {sectionBlocks.map(block => (
                    <div key={block.id} className="p-3 bg-[var(--bg)] rounded-lg border border-[var(--border)]">
                      <div className="flex items-center justify-between mb-1.5">
                        <p className="text-xs font-semibold text-[var(--fg-muted)]">{block.label}</p>
                        {editing !== block.id && (
                          <button onClick={() => startEdit(block.id, block.value)} className="flex items-center gap-1 text-xs text-[#C4A265] hover:underline">
                            <Edit3 className="w-3 h-3" /> Edit
                          </button>
                        )}
                      </div>
                      {editing === block.id ? (
                        <div>
                          <textarea
                            value={editValue}
                            onChange={e => setEditValue(e.target.value)}
                            rows={2}
                            className="w-full px-2 py-1.5 rounded border border-[#C4A265] bg-[var(--bg-card)] text-sm focus:outline-none resize-none"
                          />
                          <div className="flex gap-2 mt-1.5">
                            <button onClick={() => saveEdit(block.id)} className="flex items-center gap-1 text-xs btn-gold px-2 py-1 rounded">
                              <Check className="w-3 h-3" /> Save
                            </button>
                            <button onClick={() => setEditing(null)} className="flex items-center gap-1 text-xs border border-[var(--border)] px-2 py-1 rounded">
                              <X className="w-3 h-3" /> Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-[var(--fg-muted)]">{block.value}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
