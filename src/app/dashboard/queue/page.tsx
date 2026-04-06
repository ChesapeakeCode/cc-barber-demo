'use client';

import { useState } from 'react';
import { Clock, UserPlus, CheckCircle, ChevronUp, ChevronDown, X } from 'lucide-react';
import { WALK_IN_QUEUE, BARBERS } from '@/lib/data';

export default function QueuePage() {
  const [queue, setQueue] = useState(WALK_IN_QUEUE);
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newService, setNewService] = useState('Classic Cut');

  const move = (id: string, dir: -1 | 1) => {
    setQueue(q => {
      const idx = q.findIndex(i => i.id === id);
      const newIdx = idx + dir;
      if (newIdx < 0 || newIdx >= q.length) return q;
      const arr = [...q];
      [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
      return arr.map((item, i) => ({ ...item, position: i + 1 }));
    });
  };

  const remove = (id: string) => setQueue(q => q.filter(i => i.id !== id).map((item, i) => ({ ...item, position: i + 1 })));

  const addToQueue = () => {
    if (!newName.trim()) return;
    const barber = BARBERS[Math.floor(Math.random() * BARBERS.length)];
    setQueue(q => [...q, {
      id: `wq-${Date.now()}`,
      name: newName,
      service: newService,
      position: q.length + 1,
      estimatedWait: (q.length + 1) * 15,
      barber: barber.id,
      status: 'waiting',
    }]);
    setNewName('');
    setAddOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Walk-In Queue</h1>
          <p className="text-sm text-[var(--fg-muted)]">{queue.length} client{queue.length !== 1 ? 's' : ''} waiting</p>
        </div>
        <button onClick={() => setAddOpen(true)} className="btn-gold px-4 py-2 rounded text-sm flex items-center gap-1.5">
          <UserPlus className="w-4 h-4" /> Add to Queue
        </button>
      </div>

      {/* Add form */}
      {addOpen && (
        <div className="card p-5">
          <h3 className="font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Add Walk-In</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <input
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder="Client name"
              className="px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]"
            />
            <select
              value={newService}
              onChange={e => setNewService(e.target.value)}
              className="px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]"
            >
              {['Classic Cut', 'Skin Fade', 'Beard Trim', 'Cut + Beard', 'Hot Towel Shave', 'Drop Fade'].map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button onClick={addToQueue} className="btn-gold px-4 py-2 rounded text-sm">Add</button>
            <button onClick={() => setAddOpen(false)} className="px-4 py-2 rounded border border-[var(--border)] text-sm hover:bg-[var(--border)] transition-colors">Cancel</button>
          </div>
        </div>
      )}

      {/* Queue */}
      <div className="space-y-3">
        {queue.length === 0 && (
          <div className="card p-12 text-center text-[var(--fg-muted)]">
            <Clock className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p>Queue is empty — walk-ins welcome!</p>
          </div>
        )}
        {queue.map((item, idx) => {
          const barber = BARBERS.find(b => b.id === item.barber);
          return (
            <div key={item.id} className={`card p-4 flex items-center gap-4 ${item.status === 'next' ? 'border-[#C4A265]' : ''}`}>
              <div className="w-10 h-10 rounded-full bg-[#C4A265]/10 flex items-center justify-center text-lg font-bold text-[#C4A265] shrink-0"
                style={{ fontFamily: 'var(--font-playfair)' }}>
                {item.position}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="font-bold text-sm">{item.name}</p>
                  {item.status === 'next' && (
                    <span className="text-xs bg-[#C4A265] text-[#1c1814] px-1.5 py-0.5 rounded font-semibold"
                      style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>NEXT UP</span>
                  )}
                </div>
                <p className="text-xs text-[var(--fg-muted)]">{item.service} · {barber?.name.split(' ')[0]}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-bold text-[#C4A265]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>~{item.estimatedWait}m</p>
                <p className="text-xs text-[var(--fg-muted)]">est. wait</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={() => move(item.id, -1)} disabled={idx === 0} className="p-1 rounded hover:bg-[var(--border)] disabled:opacity-30 transition-colors">
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button onClick={() => move(item.id, 1)} disabled={idx === queue.length - 1} className="p-1 rounded hover:bg-[var(--border)] disabled:opacity-30 transition-colors">
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button onClick={() => remove(item.id)} className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 transition-colors ml-1">
                  <CheckCircle className="w-4 h-4" />
                </button>
                <button onClick={() => remove(item.id)} className="p-1 rounded hover:bg-[var(--border)] transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
