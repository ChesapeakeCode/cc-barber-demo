'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  LayoutDashboard, Users, Calendar, UserCircle, Award,
  Star, Image, FileText, BarChart2, Settings,
  Scissors, Menu, X, Sun, Moon, LogOut, ChevronRight
} from 'lucide-react';

const NAV = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/queue', icon: Users, label: 'Walk-In Queue' },
  { href: '/dashboard/bookings', icon: Calendar, label: 'Bookings' },
  { href: '/dashboard/crm', icon: UserCircle, label: 'CRM' },
  { href: '/dashboard/loyalty', icon: Award, label: 'Loyalty' },
  { href: '/dashboard/reviews', icon: Star, label: 'Reviews' },
  { href: '/dashboard/gallery', icon: Image, label: 'Gallery' },
  { href: '/dashboard/content', icon: FileText, label: 'Content' },
  { href: '/dashboard/analytics', icon: BarChart2, label: 'Analytics' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg)]">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-60 bg-[#2C2C2C] text-[#F5F0E8] flex flex-col transform transition-transform duration-300 md:translate-x-0 mt-7 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Logo */}
        <div className="p-4 border-b border-[#3d3d3d] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scissors className="w-4 h-4 text-[#C4A265]" />
            <div>
              <p className="text-sm font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Sharp Edge</p>
              <p className="text-xs text-[#6b6560]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Owner Portal</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {NAV.map(({ href, icon: Icon, label }) => {
            const active = href === '/dashboard' ? pathname === '/dashboard' : pathname?.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  active
                    ? 'bg-[#C4A265]/15 text-[#C4A265] border-r-2 border-[#C4A265]'
                    : 'text-[#a09080] hover:bg-[#3d3d3d] hover:text-[#F5F0E8]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
                {active && <ChevronRight className="w-3 h-3 ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-[#3d3d3d] space-y-2">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="flex items-center gap-2 text-xs text-[#6b6560] hover:text-[#F5F0E8] transition-colors w-full"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
          <Link href="/" className="flex items-center gap-2 text-xs text-[#6b6560] hover:text-[#F5F0E8] transition-colors">
            <LogOut className="w-3.5 h-3.5" />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col md:ml-60 mt-7 overflow-hidden">
        {/* Top bar */}
        <header className="h-14 border-b border-[var(--border)] bg-[var(--bg-card)] flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden">
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-xs text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-[#C4A265]/10 text-[#C4A265] px-2 py-0.5 rounded-full border border-[#C4A265]/20"
              style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
              DEMO
            </span>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#C4A265]/20 flex items-center justify-center text-xs font-bold text-[#C4A265]">
                MW
              </div>
              <span className="text-sm font-medium hidden sm:block">Marcus Webb</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
