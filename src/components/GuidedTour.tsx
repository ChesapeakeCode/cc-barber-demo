'use client';

import { useState, useEffect } from 'react';
import { X, ChevronRight, ChevronLeft, Map } from 'lucide-react';
import { usePathname } from 'next/navigation';

const PUBLIC_STEPS = [
  {
    title: 'Welcome to The Sharp Edge!',
    description: 'This is a live demo built by Chesapeake Code. Explore the public site — then visit the Owner Dashboard to see the management tools.',
    target: null,
  },
  {
    title: 'Navigation',
    description: 'The navbar links to all 8 public pages: Home, Services, Barbers, Gallery, About, Reviews, Contact, and Book Online.',
    target: null,
  },
  {
    title: 'Book Online',
    description: 'The 4-step booking flow lets clients select a barber, service, date/time, and confirm — all without an account.',
    target: null,
  },
  {
    title: 'Light / Dark Mode',
    description: 'Toggle between light and dark mode using the moon/sun icon in the navbar. The entire site responds instantly.',
    target: null,
  },
  {
    title: 'Owner Dashboard',
    description: 'Click "Owner Login" in the nav to explore the full owner portal: queue management, bookings, CRM, loyalty, analytics, and more.',
    target: null,
  },
];

const DASHBOARD_STEPS = [
  {
    title: 'Owner Dashboard',
    description: 'This is your command center. At a glance: today\'s revenue, bookings, queue size, and barber status.',
    target: null,
  },
  {
    title: 'Walk-In Queue',
    description: 'Manage walk-in clients in real time — add, reorder, or mark complete. Queue updates instantly.',
    target: null,
  },
  {
    title: 'Bookings',
    description: 'View, confirm, or cancel all online bookings. Filter by status and search by client name.',
    target: null,
  },
  {
    title: 'CRM',
    description: 'Full client database with lifetime value, visit count, loyalty tier, and contact info. Click any client to see their profile.',
    target: null,
  },
  {
    title: 'Loyalty Program',
    description: 'Bronze → Silver → Gold → Platinum tiers. Each tier unlocks better perks. Track every client\'s progress.',
    target: null,
  },
  {
    title: 'Analytics',
    description: 'Revenue trends, barber performance, and service mix — everything you need to grow the business.',
    target: null,
  },
];

export function GuidedTour() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const pathname = usePathname();

  const isDash = pathname?.startsWith('/dashboard');
  const steps = isDash ? DASHBOARD_STEPS : PUBLIC_STEPS;

  useEffect(() => {
    const key = isDash ? 'tour-dash' : 'tour-public';
    const seen = sessionStorage.getItem(key);
    if (!seen && !dismissed) {
      const timer = setTimeout(() => setOpen(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [isDash, dismissed]);

  const close = () => {
    setOpen(false);
    const key = isDash ? 'tour-dash' : 'tour-public';
    sessionStorage.setItem(key, '1');
    setDismissed(true);
  };

  const next = () => {
    if (step < steps.length - 1) setStep(s => s + 1);
    else close();
  };

  const prev = () => setStep(s => Math.max(0, s - 1));

  return (
    <>
      {/* Floating trigger */}
      <button
        onClick={() => { setStep(0); setOpen(true); }}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-1.5 bg-[#2C2C2C] text-[#C4A265] px-3 py-2 rounded-full shadow-lg text-xs font-semibold hover:bg-[#3d3d3d] transition-colors"
        style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
      >
        <Map className="w-3.5 h-3.5" />
        Tour
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-[9998] flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={close} />
          <div className="relative bg-[var(--bg-card)] border border-[var(--border)] rounded-xl shadow-2xl w-full max-w-sm p-6 z-10">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-1">
                {steps.map((_, i) => (
                  <div key={i} className={`h-1 rounded-full transition-all ${i === step ? 'w-6 bg-[#C4A265]' : 'w-2 bg-[var(--border)]'}`} />
                ))}
              </div>
              <button onClick={close} className="p-1 rounded hover:bg-[var(--border)] transition-colors">
                <X className="w-4 h-4 text-[var(--fg-muted)]" />
              </button>
            </div>

            {/* Content */}
            <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
              {steps[step].title}
            </h3>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-6">
              {steps[step].description}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between">
              <button
                onClick={prev}
                disabled={step === 0}
                className="flex items-center gap-1 text-sm text-[var(--fg-muted)] disabled:opacity-30 hover:text-[var(--fg)] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <span className="text-xs text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                {step + 1} / {steps.length}
              </span>
              <button onClick={next} className="btn-gold px-4 py-2 rounded text-sm flex items-center gap-1">
                {step === steps.length - 1 ? 'Done' : 'Next'}
                {step < steps.length - 1 && <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
