import { useState } from 'react';
import { PageHero } from '@/components/PageSections';
import { films } from '@/data/films';
import { Clapperboard } from 'lucide-react';

export function FilmsPage() {
  const [selectedId, setSelectedId] = useState<string | null>('the-man-who-fell-to-earth');
  const selected = films.find((f) => f.id === selectedId);

  return (
    <div>
      <PageHero
        kicker="The second career"
        title="Film &amp; Screen"
        subtitle="Bowie appeared in more than thirty films and series, from Nicolas Roeg’s alien parable to Lynch’s Twin Peaks. Select a title for the story behind it."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-24 grid lg:grid-cols-[380px_1fr] gap-10">
        <div className="space-y-2">
          {films.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedId(f.id)}
              className={`w-full text-left flex items-center gap-4 rounded-xl px-5 py-4 transition-all border ${
                f.id === selectedId
                  ? 'bg-amber-500/10 border-amber-500/40'
                  : 'border-transparent hover:bg-white/5'
              }`}
            >
              <Clapperboard
                className={`h-4 w-4 shrink-0 ${f.id === selectedId ? 'text-amber-400' : 'text-stone-600'}`}
                strokeWidth={1.5}
              />
              <div className="min-w-0">
                <p className={`text-sm truncate ${f.id === selectedId ? 'text-amber-300' : 'text-stone-200'}`}>{f.title}</p>
                <p className="font-mono text-[11px] text-stone-500">{f.year} · {f.genre}</p>
              </div>
            </button>
          ))}
        </div>

        {selected && (
          <div key={selected.id} className="glass-card rounded-3xl p-8 sm:p-12 h-fit lg:sticky lg:top-24 anim-fade-up">
            <p className="kicker mb-3">{selected.genre} · {selected.year}</p>
            <h2 className="display-title text-3xl sm:text-5xl text-stone-100 leading-tight">{selected.title}</h2>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-600 mb-1">Role</p>
                <p className="text-stone-200">{selected.role}</p>
              </div>
              <div className="rounded-xl border border-white/10 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-600 mb-1">Director</p>
                <p className="text-stone-200">{selected.director}</p>
              </div>
            </div>
            <p className="mt-8 text-stone-300 leading-relaxed text-[15px] sm:text-base">{selected.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
