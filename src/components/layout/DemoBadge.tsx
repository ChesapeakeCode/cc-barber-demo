'use client';

export function DemoBadge() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] flex items-center justify-center gap-3 bg-[#C4A265] text-[#1c1814] text-xs font-semibold py-1.5 tracking-widest uppercase"
      style={{ fontFamily: 'var(--font-ibm-plex-mono), monospace' }}>
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1c1814] animate-pulse" />
      DEMO — Chesapeake Code Client Preview
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1c1814] animate-pulse" />
    </div>
  );
}
