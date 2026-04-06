'use client';

import { useState } from 'react';
import { Upload, Trash2, Eye, EyeOff, Plus } from 'lucide-react';

const INITIAL = [
  { id: 1, title: 'High Skin Fade', category: 'Fades', barber: 'Marcus', published: true, color: '#8B6914' },
  { id: 2, title: 'Full Beard Design', category: 'Beard', barber: 'Darnell', published: true, color: '#4a6741' },
  { id: 3, title: 'Ash Blonde Color', category: 'Color', barber: 'Sofia', published: true, color: '#7a6a8a' },
  { id: 4, title: 'Classic Taper', category: 'Classic', barber: 'Tommy', published: false, color: '#4a6882' },
  { id: 5, title: 'Drop Fade', category: 'Fades', barber: 'Darnell', published: true, color: '#6b4a2e' },
  { id: 6, title: 'Beard + Fade Combo', category: 'Beard', barber: 'Marcus', published: true, color: '#2e5c4a' },
];

export default function DashboardGalleryPage() {
  const [photos, setPhotos] = useState(INITIAL);

  const toggle = (id: number) => setPhotos(ps => ps.map(p => p.id === id ? { ...p, published: !p.published } : p));
  const remove = (id: number) => setPhotos(ps => ps.filter(p => p.id !== id));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Gallery Manager</h1>
          <p className="text-sm text-[var(--fg-muted)]">{photos.filter(p => p.published).length} published · {photos.filter(p => !p.published).length} drafts</p>
        </div>
        <button className="btn-gold px-4 py-2 rounded text-sm flex items-center gap-1.5">
          <Upload className="w-4 h-4" /> Upload Photo
        </button>
      </div>

      {/* Upload area */}
      <div className="border-2 border-dashed border-[var(--border)] rounded-xl p-8 text-center hover:border-[#C4A265] transition-colors cursor-pointer">
        <Plus className="w-8 h-8 text-[var(--fg-muted)] mx-auto mb-2" />
        <p className="text-sm text-[var(--fg-muted)]">Drag & drop photos or <span className="text-[#C4A265] underline">browse</span></p>
        <p className="text-xs text-[var(--fg-muted)] mt-1">JPG, PNG up to 10MB — demo mode only</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map(photo => (
          <div key={photo.id} className="relative group rounded-lg overflow-hidden aspect-square">
            <div className="w-full h-full flex items-center justify-center text-[#F5F0E8] text-sm font-bold"
              style={{ backgroundColor: photo.color, fontFamily: 'var(--font-playfair)' }}>
              {photo.title}
            </div>
            {!photo.published && (
              <div className="absolute top-2 left-2">
                <span className="text-xs bg-black/60 text-[#F5F0E8] px-2 py-0.5 rounded-full"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                  Draft
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
              <button
                onClick={() => toggle(photo.id)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                title={photo.published ? 'Unpublish' : 'Publish'}
              >
                {photo.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <button
                onClick={() => remove(photo.id)}
                className="p-2 rounded-full bg-white/10 hover:bg-red-500/80 text-white transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 translate-y-full group-hover:translate-y-0 transition-transform">
              <p className="text-xs text-white font-medium">{photo.title}</p>
              <p className="text-xs text-white/70">{photo.category} · {photo.barber}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
