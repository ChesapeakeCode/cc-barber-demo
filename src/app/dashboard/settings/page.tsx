'use client';

import { useState } from 'react';
import { Save, Bell, Clock, DollarSign, Globe, Shield } from 'lucide-react';

export default function SettingsPage() {
  const [shopName, setShopName] = useState('The Sharp Edge Barbershop');
  const [phone, setPhone] = useState('(301) 555-0142');
  const [email, setEmail] = useState('hello@sharpedgebarber.com');
  const [address, setAddress] = useState('123 Market St, Frederick, MD 21701');
  const [bookingBuffer, setBookingBuffer] = useState('15');
  const [maxAdvance, setMaxAdvance] = useState('30');
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifySMS, setNotifySMS] = useState(true);
  const [reminderHours, setReminderHours] = useState('24');
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <div onClick={() => onChange(!value)} className={`w-10 h-5.5 rounded-full relative transition-colors cursor-pointer ${value ? 'bg-[#C4A265]' : 'bg-[var(--border)]'}`} style={{ height: '22px' }}>
      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${value ? 'translate-x-5' : 'translate-x-0.5'}`} />
    </div>
  );

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Settings</h1>
        <p className="text-sm text-[var(--fg-muted)]">Manage your shop configuration.</p>
      </div>

      {saved && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3 text-sm text-green-700 dark:text-green-400 flex items-center gap-2">
          <Save className="w-4 h-4" /> Settings saved successfully! (Demo — not persisted)
        </div>
      )}

      {/* Business Info */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="w-4 h-4 text-[#C4A265]" />
          <h2 className="font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Business Info</h2>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Shop Name', value: shopName, setter: setShopName },
            { label: 'Phone', value: phone, setter: setPhone },
            { label: 'Email', value: email, setter: setEmail },
            { label: 'Address', value: address, setter: setAddress },
          ].map(({ label, value, setter }) => (
            <div key={label}>
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-1">{label}</label>
              <input
                value={value}
                onChange={e => setter(e.target.value)}
                className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Hours */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-[#C4A265]" />
          <h2 className="font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Business Hours</h2>
        </div>
        <div className="space-y-2">
          {[
            { day: 'Monday–Friday', open: '9:00 AM', close: '7:00 PM' },
            { day: 'Saturday', open: '8:00 AM', close: '6:00 PM' },
            { day: 'Sunday', open: '10:00 AM', close: '4:00 PM' },
          ].map(({ day, open, close }) => (
            <div key={day} className="flex items-center gap-3">
              <span className="text-sm w-36 shrink-0">{day}</span>
              <input defaultValue={open} className="flex-1 px-2 py-1.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }} />
              <span className="text-[var(--fg-muted)]">–</span>
              <input defaultValue={close} className="flex-1 px-2 py-1.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }} />
            </div>
          ))}
        </div>
      </div>

      {/* Booking */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign className="w-4 h-4 text-[#C4A265]" />
          <h2 className="font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Booking Settings</h2>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-1">Buffer Between Appointments (minutes)</label>
            <input type="number" value={bookingBuffer} onChange={e => setBookingBuffer(e.target.value)}
              className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]" />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-1">Max Advance Booking (days)</label>
            <input type="number" value={maxAdvance} onChange={e => setMaxAdvance(e.target.value)}
              className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]" />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-4 h-4 text-[#C4A265]" />
          <h2 className="font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Notifications</h2>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Email confirmations', sub: 'Send booking confirmation emails', value: notifyEmail, setter: setNotifyEmail },
            { label: 'SMS reminders', sub: 'Send appointment reminders via text', value: notifySMS, setter: setNotifySMS },
          ].map(({ label, sub, value, setter }) => (
            <div key={label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-[var(--fg-muted)]">{sub}</p>
              </div>
              <Toggle value={value} onChange={setter} />
            </div>
          ))}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-1">Reminder Hours Before Appointment</label>
            <select value={reminderHours} onChange={e => setReminderHours(e.target.value)}
              className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]">
              <option value="1">1 hour</option>
              <option value="2">2 hours</option>
              <option value="24">24 hours</option>
              <option value="48">48 hours</option>
            </select>
          </div>
        </div>
      </div>

      <button onClick={save} className="btn-gold px-6 py-3 rounded font-semibold flex items-center gap-2">
        <Save className="w-4 h-4" /> Save Settings
      </button>
    </div>
  );
}
