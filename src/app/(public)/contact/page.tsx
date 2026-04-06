import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata = { title: 'Contact | The Sharp Edge Barbershop' };

export default function ContactPage() {
  return (
    <div className="pt-16">
      <section className="py-16 px-4 bg-[#2C2C2C] text-[#F5F0E8] text-center">
        <p className="text-[#C4A265] text-xs uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>Get In Touch</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Contact Us</h1>
        <p className="text-[#a09080] max-w-xl mx-auto">We're here Monday through Sunday. Call, email, or just stop by.</p>
      </section>

      <section className="py-16 px-4 bg-[var(--bg)]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-5" style={{ fontFamily: 'var(--font-playfair)' }}>Find Us</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#C4A265]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#C4A265]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Address</p>
                    <p className="text-sm text-[var(--fg-muted)]">123 Market Street<br />Frederick, MD 21701</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#C4A265]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#C4A265]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Phone</p>
                    <a href="tel:3015550142" className="text-sm text-[#C4A265] hover:underline">(301) 555-0142</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#C4A265]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#C4A265]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Email</p>
                    <a href="mailto:hello@sharpedgebarber.com" className="text-sm text-[#C4A265] hover:underline">hello@sharpedgebarber.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#C4A265]/10 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#C4A265]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Hours</p>
                    <div className="text-sm text-[var(--fg-muted)] space-y-0.5 mt-1">
                      {[
                        ['Monday–Friday', '9:00 AM – 7:00 PM'],
                        ['Saturday', '8:00 AM – 6:00 PM'],
                        ['Sunday', '10:00 AM – 4:00 PM'],
                      ].map(([day, hours]) => (
                        <div key={day} className="flex justify-between gap-6">
                          <span>{day}</span>
                          <span className="font-medium" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-5" style={{ fontFamily: 'var(--font-playfair)' }}>Send Us a Message</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-1">First Name</label>
                  <input type="text" placeholder="John" className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265] transition-colors" />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-1">Last Name</label>
                  <input type="text" placeholder="Smith" className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265] transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-1">Email</label>
                <input type="email" placeholder="john@email.com" className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265] transition-colors" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-1">Subject</label>
                <select className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265] transition-colors">
                  <option>General Inquiry</option>
                  <option>Booking Question</option>
                  <option>Group/Event</option>
                  <option>Feedback</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)] block mb-1">Message</label>
                <textarea rows={4} placeholder="How can we help you?" className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)] text-sm focus:outline-none focus:border-[#C4A265] transition-colors resize-none" />
              </div>
              <button type="button" className="btn-gold w-full py-3 rounded font-semibold text-sm">
                Send Message
              </button>
              <p className="text-xs text-center text-[var(--fg-muted)]">
                This is a demo — no messages will be sent.
              </p>
            </form>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="max-w-5xl mx-auto mt-10">
          <div className="h-48 rounded-xl bg-[#2C2C2C] flex items-center justify-center text-[#a09080]">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-[#C4A265] mx-auto mb-2" />
              <p className="text-sm">123 Market St, Frederick, MD 21701</p>
              <a href="#" className="text-xs text-[#C4A265] hover:underline mt-1 inline-block">View on Google Maps →</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
