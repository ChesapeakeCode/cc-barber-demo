'use client';

import { useState } from 'react';
import { BARBERS, SERVICES } from '@/lib/data';
import { Calendar, Clock, User, CheckCircle } from 'lucide-react';

const TIMES = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM'];
const BUSY = ['10:30 AM', '11:30 AM', '2:00 PM', '4:00 PM'];

export default function BookPage() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({ barber: '', service: '', date: '', time: '' });
  const [booked, setBooked] = useState(false);

  const allServices = SERVICES.flatMap(cat => cat.items.map(item => ({ ...item, category: cat.category })));

  const handleBook = () => {
    if (selections.barber && selections.service && selections.date && selections.time) {
      setBooked(true);
    }
  };

  if (booked) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center px-4 bg-[var(--bg)]">
        <div className="card p-10 text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>Booking Confirmed!</h2>
          <p className="text-[var(--fg-muted)] text-sm mb-4">This is a demo — no real booking was made.</p>
          <div className="bg-[var(--bg)] rounded-lg p-4 text-left space-y-2 text-sm mb-6">
            <div className="flex justify-between"><span className="text-[var(--fg-muted)]">Barber</span><span className="font-medium">{BARBERS.find(b => b.id === selections.barber)?.name}</span></div>
            <div className="flex justify-between"><span className="text-[var(--fg-muted)]">Service</span><span className="font-medium">{selections.service}</span></div>
            <div className="flex justify-between"><span className="text-[var(--fg-muted)]">Date</span><span className="font-medium">{selections.date}</span></div>
            <div className="flex justify-between"><span className="text-[var(--fg-muted)]">Time</span><span className="font-medium">{selections.time}</span></div>
          </div>
          <button onClick={() => { setBooked(false); setStep(1); setSelections({ barber: '', service: '', date: '', time: '' }); }}
            className="btn-gold px-6 py-2.5 rounded text-sm font-semibold">
            Book Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 bg-[var(--bg)]">
      <section className="py-12 px-4 bg-[#2C2C2C] text-[#F5F0E8] text-center">
        <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Reserve Your Spot</p>
        <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>Book Online</h1>
        <p className="text-[#a09080] text-sm">Takes 60 seconds. No account needed.</p>
      </section>

      {/* Steps indicator */}
      <div className="border-b border-[var(--border)] bg-[var(--bg-card)]">
        <div className="max-w-3xl mx-auto px-4 flex">
          {['Barber', 'Service', 'Date & Time', 'Confirm'].map((label, i) => (
            <button
              key={label}
              onClick={() => i + 1 < step && setStep(i + 1)}
              className={`flex-1 py-4 text-xs font-semibold text-center border-b-2 transition-colors ${
                step === i + 1 ? 'border-[#C4A265] text-[#C4A265]'
                  : step > i + 1 ? 'border-[#C4A265]/40 text-[var(--fg-muted)]'
                  : 'border-transparent text-[var(--fg-muted)]'
              }`}
              style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
            >
              {i + 1}. {label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Step 1 - Barber */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Choose Your Barber</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BARBERS.map((barber) => (
                <button
                  key={barber.id}
                  onClick={() => { setSelections(s => ({ ...s, barber: barber.id })); setStep(2); }}
                  className={`card p-5 text-left flex items-start gap-4 transition-all hover:border-[#C4A265]/60 ${selections.barber === barber.id ? 'border-[#C4A265]' : ''}`}
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold shrink-0"
                    style={{ backgroundColor: `${barber.color}20`, color: barber.color, fontFamily: 'var(--font-playfair)' }}>
                    {barber.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-bold">{barber.name}</p>
                    <p className="text-xs text-[var(--fg-muted)]">{barber.title}</p>
                    <p className="text-xs text-[#C4A265] mt-1">Next: {barber.nextSlot}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 - Service */}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Choose a Service</h2>
            {SERVICES.map(cat => (
              <div key={cat.category} className="mb-6">
                <p className="text-xs uppercase tracking-widest text-[var(--fg-muted)] mb-3" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{cat.category}</p>
                <div className="space-y-2">
                  {cat.items.map(item => (
                    <button
                      key={item.name}
                      onClick={() => { setSelections(s => ({ ...s, service: item.name })); setStep(3); }}
                      className={`card w-full p-4 flex items-center justify-between text-left transition-all hover:border-[#C4A265]/60 ${selections.service === item.name ? 'border-[#C4A265]' : ''}`}
                    >
                      <div>
                        <p className="font-semibold text-sm">{item.name}</p>
                        <p className="text-xs text-[var(--fg-muted)] flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" /> {item.duration} min
                        </p>
                      </div>
                      <span className="text-lg font-bold text-[#C4A265]">${item.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 3 - Date & Time */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Pick Date & Time</h2>
            <div className="mb-6">
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-2">Date</label>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={selections.date}
                onChange={e => setSelections(s => ({ ...s, date: e.target.value }))}
                className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-2">Time</label>
              <div className="grid grid-cols-4 gap-2">
                {TIMES.map(time => (
                  <button
                    key={time}
                    disabled={BUSY.includes(time)}
                    onClick={() => setSelections(s => ({ ...s, time }))}
                    className={`py-2 rounded text-xs transition-all ${
                      BUSY.includes(time) ? 'opacity-30 cursor-not-allowed bg-[var(--border)]'
                        : selections.time === time ? 'bg-[#C4A265] text-[#1c1814] font-bold'
                        : 'border border-[var(--border)] hover:border-[#C4A265] hover:text-[#C4A265]'
                    }`}
                    style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => selections.date && selections.time && setStep(4)}
              disabled={!selections.date || !selections.time}
              className="btn-gold w-full py-3 rounded font-semibold text-sm mt-8 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 4 - Confirm */}
        {step === 4 && (
          <div>
            <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Confirm Booking</h2>
            <div className="card p-6 mb-6 space-y-3">
              {[
                ['Barber', BARBERS.find(b => b.id === selections.barber)?.name],
                ['Service', selections.service],
                ['Date', selections.date],
                ['Time', selections.time],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-[var(--fg-muted)]">{label}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>
            <div className="space-y-3 mb-6">
              <input type="text" placeholder="Your name" className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]" />
              <input type="tel" placeholder="Phone number" className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]" />
              <input type="email" placeholder="Email (optional)" className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265]" />
            </div>
            <button onClick={handleBook} className="btn-gold w-full py-3.5 rounded font-semibold">
              Confirm Booking
            </button>
            <p className="text-xs text-center text-[var(--fg-muted)] mt-3">Demo mode — no real booking will be made</p>
          </div>
        )}
      </div>
    </div>
  );
}
