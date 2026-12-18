import { useState } from 'react';
import { PageHero, SectionTitle } from '@/components/PageSections';
import { media } from '@/data/media';
import { Play, Youtube } from 'lucide-react';

export function MediaPage() {
  const [activeId, setActiveId] = useState<string | null>('space-oddity');
  const active = media.find((m) => m.id === activeId);

  return (
    <div>
      <PageHero
        kicker="Screening room"
        title="Watch &amp; Listen"
        subtitle="Official music and videos streamed directly from Bowie’s verified YouTube channel. Nothing is hosted or re-uploaded here — playback happens on YouTube’s own player."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        {active ? (
          <div key={active.id} className="anim-fade-up mb-14">
            <div className="relative w-full rounded-2xl overflow-hidden border border-white/10 bg-black" style={{ aspectRatio: '16/9' }}>
              <iframe
                src={`https://www.youtube.com/embed/${active.youtubeId}?rel=0`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="display-title text-2xl text-stone-100">{active.title}</h2>
                <p className="text-sm text-stone-500 mt-1">{active.sub} · {active.year}</p>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${active.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-stone-400 hover:text-amber-400 transition-colors border border-white/15 rounded-full px-4 py-2"
              >
                <Youtube className="h-4 w-4" /> Open on YouTube
              </a>
            </div>
          </div>
        ) : (
          <div className="mb-14 glass-card rounded-2xl p-12 text-center text-stone-500">
            Select a film below to start playback.
          </div>
        )}

        <SectionTitle kicker="The reel" title="Choose your screening" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {media.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveId(m.id)}
              className={`group text-left rounded-xl overflow-hidden border transition-all duration-500 hover:-translate-y-1 ${
                m.id === activeId ? 'border-amber-500/60' : 'border-white/10 hover:border-white/25'
              }`}
            >
              <div className="relative bg-black" style={{ aspectRatio: '16/9' }}>
                <img
                  src={`https://i.ytimg.com/vi/${m.youtubeId}/hqdefault.jpg`}
                  alt={m.title}
                  className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`rounded-full p-3 transition-all ${m.id === activeId ? 'bg-amber-500' : 'bg-black/60 group-hover:bg-amber-500'}`}>
                    <Play className="h-4 w-4 text-white" fill="currentColor" />
                  </span>
                </div>
              </div>
              <div className="p-4 bg-white/[0.03]">
                <p className="text-sm text-stone-100 truncate">{m.title}</p>
                <p className="text-[11px] text-stone-500 mt-0.5 truncate">{m.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
