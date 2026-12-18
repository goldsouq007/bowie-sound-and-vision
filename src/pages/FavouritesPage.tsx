import { useState } from 'react';
import { PageHero, SectionTitle } from '@/components/PageSections';
import { favouriteAlbums, favouriteSongs } from '@/data/favourites';
import { Album, Music4, Plus } from 'lucide-react';

export function FavouritesPage() {
  const [albumsChecked, setAlbumsChecked] = useState<Set<string>>(new Set());
  const [songsChecked, setSongsChecked] = useState<Set<string>>(new Set());

  const toggle = (
    setter: React.Dispatch<React.SetStateAction<Set<string>>>,
    value: string,
    checked: Set<string>
  ) => {
    const next = new Set(checked);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    setter(next);
  };

  return (
    <div>
      <PageHero
        kicker="The essentials shelf"
        title="Favourite Albums &amp; Songs"
        subtitle="The archive’s own shortlist, curated for a listener starting from zero — or for the fan arguing about the ranking. Tick items off as you make your way through."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-24 grid lg:grid-cols-2 gap-16">
        <section>
          <SectionTitle kicker="Long players" title="Albums to live inside" />
          <div className="space-y-3">
            {favouriteAlbums.map((f) => {
              const done = albumsChecked.has(f.title);
              return (
                <button
                  key={f.title}
                  onClick={() => toggle(setAlbumsChecked, f.title, albumsChecked)}
                  className={`w-full text-left glass-card rounded-xl p-5 flex items-start gap-4 transition-all hover:bg-white/[0.07] ${
                    done ? 'opacity-60' : ''
                  }`}
                >
                  <div
                    className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                      done ? 'bg-amber-500 border-amber-500' : 'border-white/20'
                    }`}
                  >
                    {done ? (
                      <span className="text-[#1a1206] text-sm">✓</span>
                    ) : (
                      <Album className="h-4 w-4 text-stone-400" strokeWidth={1.5} />
                    )}
                  </div>
                  <div>
                    <p className={`text-stone-100 ${done ? 'line-through' : ''}`}>
                      {f.title}
                      {f.year && <span className="ml-2 font-mono text-xs text-stone-500">{f.year}</span>}
                    </p>
                    <p className="mt-1 text-sm text-stone-400 leading-relaxed">{f.note}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <SectionTitle kicker="Songs" title="Tracks that explain everything" />
          <div className="space-y-3">
            {favouriteSongs.map((f) => {
              const done = songsChecked.has(f.title);
              return (
                <button
                  key={f.title}
                  onClick={() => toggle(setSongsChecked, f.title, songsChecked)}
                  className={`w-full text-left glass-card rounded-xl p-5 flex items-start gap-4 transition-all hover:bg-white/[0.07] ${
                    done ? 'opacity-60' : ''
                  }`}
                >
                  <div
                    className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                      done ? 'bg-amber-500 border-amber-500' : 'border-white/20'
                    }`}
                  >
                    {done ? (
                      <span className="text-[#1a1206] text-sm">✓</span>
                    ) : (
                      <Music4 className="h-4 w-4 text-stone-400" strokeWidth={1.5} />
                    )}
                  </div>
                  <div>
                    <p className={`text-stone-100 ${done ? 'line-through' : ''}`}>{f.title}</p>
                    <p className="mt-1 text-sm text-stone-400 leading-relaxed">{f.note}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 glass-card rounded-xl p-5 flex items-center gap-4 text-sm text-stone-400">
            <Plus className="h-4 w-4 text-amber-500" strokeWidth={1.5} />
            {albumsChecked.size + songsChecked.size === 0
              ? 'Nothing ticked yet — the shelf is patient.'
              : `${albumsChecked.size} albums and ${songsChecked.size} songs explored. The rest of the catalogue is waiting.`}
          </div>
        </section>
      </div>
    </div>
  );
}
