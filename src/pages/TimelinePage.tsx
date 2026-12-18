import { useMemo, useState } from 'react';
import { PageHero } from '@/components/PageSections';
import { timeline } from '@/data/timeline';
import { eraById } from '@/data/eras';
import { Music, Film, MapPin, Sparkles, User, ChevronLeft, ChevronRight } from 'lucide-react';

const categories = [
  { id: 'all', label: 'Everything' },
  { id: 'life', label: 'Life' },
  { id: 'music', label: 'Music' },
  { id: 'film', label: 'Film' },
  { id: 'tour', label: 'Tours' },
  { id: 'milestone', label: 'Milestones' },
] as const;

const icons: Record<string, typeof Music> = {
  life: User,
  music: Music,
  film: Film,
  tour: MapPin,
  milestone: Sparkles,
};

export function TimelinePage() {
  const [filter, setFilter] = useState<string>('all');
  const [selected, setSelected] = useState(1969);

  const events = useMemo(
    () => (filter === 'all' ? timeline : timeline.filter((e) => e.category === filter)),
    [filter]
  );

  const years = useMemo(() => [...new Set(events.map((e) => e.year))].sort((a, b) => a - b), [events]);
  const activeYear = years.includes(selected) ? selected : years[Math.floor(years.length / 2)] ?? selected;
  const yearEvents = events.filter((e) => e.year === activeYear);

  return (
    <div>
      <PageHero
        kicker="1947 – 2016"
        title="The Career Timeline"
        subtitle="From a Brixton delivery ward to a posthumous number one. Pick a year, or filter the story by what kind of history it made."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider border transition-all ${
                filter === c.id
                  ? 'bg-amber-500 text-[#1a1206] border-transparent font-medium'
                  : 'border-white/15 text-stone-300 hover:border-white/40'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Year rail */}
        <div className="relative mb-14">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const idx = years.indexOf(activeYear);
                if (idx > 0) setSelected(years[idx - 1]);
              }}
              className="p-2 rounded-full border border-white/15 text-stone-300 hover:border-amber-500/50 hover:text-amber-400 transition-all"
              aria-label="Previous year"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex-1 overflow-x-auto pb-2 scrollbar-none">
              <div className="flex gap-1.5 min-w-max px-1">
                {years.map((y) => (
                  <button
                    key={y}
                    onClick={() => setSelected(y)}
                    className={`px-3 py-2 rounded-lg text-xs font-mono transition-all ${
                      y === activeYear
                        ? 'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/50'
                        : 'text-stone-500 hover:text-stone-200 hover:bg-white/5'
                    }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                const idx = years.indexOf(activeYear);
                if (idx < years.length - 1) setSelected(years[idx + 1]);
              }}
              className="p-2 rounded-full border border-white/15 text-stone-300 hover:border-amber-500/50 hover:text-amber-400 transition-all"
              aria-label="Next year"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
        </div>

        {/* Selected year events */}
        <div className="mb-16">
          <h2 className="display-title text-6xl sm:text-7xl text-stone-200/90 mb-10 tabular-nums">{activeYear}</h2>
          <div className="space-y-4">
            {yearEvents.map((e, i) => {
              const Icon = icons[e.category] ?? Sparkles;
              const era = e.eraId ? eraById(e.eraId) : undefined;
              return (
                <article
                  key={`${e.year}-${i}`}
                  className="glass-card rounded-2xl p-6 sm:p-8 anim-fade-up flex flex-col sm:flex-row gap-6"
                  style={era ? { borderColor: era.theme.border, background: era.theme.accentSoft } : {}}
                >
                  <div
                    className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center border"
                    style={{
                      borderColor: era?.theme.border ?? 'rgba(255,255,255,0.15)',
                      background: era?.theme.accentSoft ?? 'rgba(255,255,255,0.05)',
                    }}
                  >
                    <Icon className="h-5 w-5" style={{ color: era?.theme.accent ?? '#d4af6a' }} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone-500 mb-2">{e.date}</p>
                    <h3 className="display-title text-xl sm:text-2xl text-stone-100">{e.title}</h3>
                    <p className="mt-3 text-stone-400 leading-relaxed">{e.description}</p>
                    {era && (
                      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: era.theme.accent }}>
                        {era.name} · {era.years}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Full vertical timeline */}
        <div className="relative">
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-amber-500/50 via-white/10 to-transparent" />
          <div className="space-y-8">
            {events.map((e, i) => {
              const Icon = icons[e.category] ?? Sparkles;
              const era = e.eraId ? eraById(e.eraId) : undefined;
              return (
                <div key={`${e.year}-all-${i}`} className="relative pl-10 sm:pl-12">
                  <div
                    className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 flex items-center justify-center"
                    style={{
                      borderColor: era?.theme.accent ?? '#d4af6a',
                      background: '#0b0a08',
                    }}
                  />
                  <button
                    onClick={() => setSelected(e.year)}
                    className="group text-left w-full"
                  >
                    <p className="font-mono text-xs text-amber-600 tracking-widest">
                      {e.date} · {e.year}
                    </p>
                    <h3 className="display-title text-lg text-stone-100 mt-1 group-hover:text-amber-400 transition-colors">
                      {e.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-stone-500 leading-relaxed max-w-3xl">{e.description}</p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
