import { useMemo, useState } from 'react';
import { PageHero, SectionTitle } from '@/components/PageSections';
import { albums, singles } from '@/data/discography';
import { eras, eraById } from '@/data/eras';
import { Music, X, Star, Info } from 'lucide-react';

const typeFilters = [
  { id: 'all', label: 'All releases' },
  { id: 'studio', label: 'Studio' },
  { id: 'live', label: 'Live' },
  { id: 'compilation', label: 'Compilations' },
  { id: 'band', label: 'Tin Machine' },
] as const;

const typeLabel: Record<string, string> = {
  studio: 'Studio album',
  live: 'Live album',
  compilation: 'Compilation',
  soundtrack: 'Soundtrack',
};

export function DiscographyPage() {
  const [filter, setFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Chronological order, grouped by era. Tin Machine releases are labelled as band albums.
  const grouped = useMemo(() => {
    return eras
      .map((era) => ({
        era,
        items: albums
          .filter((a) => a.eraId === era.id)
          .filter((a) => {
            if (filter === 'all') return true;
            if (filter === 'band') return a.isBand === true;
            if (filter === 'compilation') return a.type === 'compilation';
            if (filter === 'live') return a.type === 'live';
            return a.type === 'studio' && !a.isBand;
          })
          .sort((a, b) => a.year - b.year),
      }))
      .filter((g) => g.items.length > 0);
  }, [filter]);

  const selected = albums.find((a) => a.id === selectedId);
  const selectedEra = selected ? eraById(selected.eraId) : undefined;
  const selectedSingles = selected ? singles.filter((s) => s.album === selected.title) : [];

  return (
    <div>
      <PageHero
        kicker="The records"
        title="Discography"
        subtitle="Twenty-six studio albums across five decades — presented chronologically within each musical era, with release dates, key collaborators and historical context. Select any album for its story and track listing."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-16">
        <div className="flex flex-wrap gap-2 mb-4">
          {typeFilters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider border transition-all ${
                filter === f.id
                  ? 'bg-amber-500 text-[#1a1206] border-transparent font-medium'
                  : 'border-white/15 text-stone-300 hover:border-white/40'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="flex items-center gap-2 text-xs text-stone-500 mb-12">
          <Info className="h-3.5 w-3.5" />
          Chart positions from the Official Charts Company (UK) and Billboard (US). Release dates follow the label chronologies.
        </p>

        {grouped.map(({ era, items }) => (
          <section key={era.id} className="mb-16">
            <div className="flex items-baseline gap-4 mb-6">
              <h2 className="display-title text-2xl sm:text-3xl" style={{ color: era.theme.accent }}>
                {era.name}
              </h2>
              <span className="font-mono text-xs tracking-[0.25em] text-stone-500">{era.years}</span>
              <div className="flex-1 h-px" style={{ background: era.theme.border }} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {items.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setSelectedId(a.id)}
                  className="group text-left glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.07]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs tracking-widest" style={{ color: era.theme.accent }}>
                        {a.month ?? a.year}
                      </p>
                      <h3 className="display-title text-xl text-stone-100 mt-2 leading-snug group-hover:text-amber-400 transition-colors">
                        {a.title}
                        {a.isBand && (
                          <span className="ml-2 align-middle text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full border" style={{ borderColor: era.theme.border, color: era.theme.accent }}>
                            Band album
                          </span>
                        )}
                      </h3>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-stone-500">
                        {typeLabel[a.type]} · {a.label}
                      </p>
                    </div>
                    <div
                      className="shrink-0 w-10 h-10 rounded-full border flex items-center justify-center"
                      style={{ borderColor: era.theme.border }}
                    >
                      <Music className="h-4 w-4" style={{ color: era.theme.accent }} strokeWidth={1.5} />
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-stone-500 leading-relaxed line-clamp-3">{a.description}</p>
                  {(a.chartUK || a.chartUS) && (
                    <p className="mt-4 font-mono text-[11px] text-stone-400 tracking-wider">
                      {a.chartUK && `UK ${a.chartUK}`}
                      {a.chartUK && a.chartUS && '  ·  '}
                      {a.chartUS && `US ${a.chartUS}`}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </section>
        ))}

        {/* Singles */}
        <div className="mt-20">
          <SectionTitle
            kicker="45 RPM"
            title="The Singles Shelf"
            note="Every A-side that mattered, in order. Titles with a play button open the official YouTube video."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {singles.map((s, i) => (
              <div
                key={`${s.title}-${s.year}-${i}`}
                className="flex items-center gap-4 glass-card rounded-xl px-4 py-3 hover:bg-white/[0.07] transition-colors"
              >
                <span className="font-mono text-[11px] text-stone-600 w-10 tabular-nums">{s.year}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-stone-200 truncate">{s.title}</p>
                  {s.note && <p className="text-[11px] text-stone-500 truncate">{s.note}</p>}
                </div>
                {s.youtubeId && (
                  <a
                    href={`https://www.youtube.com/watch?v=${s.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 p-2 rounded-full text-amber-500 hover:bg-amber-500/10 transition-colors"
                    aria-label={`Play ${s.title}`}
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Album artwork note */}
        <p className="mt-12 text-xs text-stone-600 leading-relaxed max-w-3xl">
          A note on artwork: original album covers are reproduced only where licensing permits. This
          archive deliberately links to official label releases and streams rather than embedding
          copyrighted sleeve artwork, keeping the site entirely free and takedown-safe. Where an
          official embed exists, it is shown on the Watch &amp; Listen page.
        </p>
      </div>

      {/* Album modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8 anim-fade-in"
          style={{ background: 'rgba(5,4,3,0.85)' }}
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl border anim-fade-up"
            style={{
              background: selectedEra?.theme.bg ?? '#151310',
              borderColor: selectedEra?.theme.border ?? 'rgba(255,255,255,0.15)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedId(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-stone-400 hover:text-white hover:bg-white/10 transition-colors z-10"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="p-8 sm:p-10">
              <p className="font-mono text-xs tracking-[0.25em] uppercase" style={{ color: selectedEra?.theme.accent ?? '#d4af6a' }}>
                {selected.month ?? selected.year} · {selected.isBand ? 'Band album (Tin Machine)' : typeLabel[selected.type]} · {selected.label}
              </p>
              <h2 className="display-title text-3xl sm:text-4xl mt-3" style={{ color: selectedEra?.theme.text ?? '#f5f0e6' }}>
                {selected.title}
              </h2>
              <p className="mt-4 leading-relaxed" style={{ color: selectedEra?.theme.muted ?? '#a89a86' }}>
                {selected.description}
              </p>

              {selected.significance && (
                <div
                  className="mt-6 rounded-xl border p-4 flex gap-3"
                  style={{ borderColor: selectedEra?.theme.border ?? 'rgba(255,255,255,0.15)' }}
                >
                  <Star className="h-4 w-4 shrink-0 mt-0.5" style={{ color: selectedEra?.theme.accent ?? '#d4af6a' }} />
                  <p className="text-sm leading-relaxed" style={{ color: selectedEra?.theme.text ?? '#e8e2d5' }}>
                    {selected.significance}
                  </p>
                </div>
              )}

              {selected.collaborators && selected.collaborators.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] mb-3" style={{ color: selectedEra?.theme.accent ?? '#d4af6a' }}>
                    Key collaborators
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selected.collaborators.map((c) => (
                      <span
                        key={c}
                        className="px-3 py-1.5 rounded-full text-xs border"
                        style={{ borderColor: selectedEra?.theme.border ?? 'rgba(255,255,255,0.15)', color: selectedEra?.theme.text ?? '#e8e2d5' }}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] mb-4" style={{ color: selectedEra?.theme.accent ?? '#d4af6a' }}>
                  Track listing
                </p>
                <ol className="space-y-1">
                  {selected.tracks.map((t, i) => (
                    <li
                      key={t}
                      className="flex items-baseline gap-4 py-2 border-b text-sm"
                      style={{ borderColor: selectedEra?.theme.border ?? 'rgba(255,255,255,0.07)', color: selectedEra?.theme.text ?? '#e8e2d5' }}
                    >
                      <span className="font-mono text-[11px] w-6" style={{ color: selectedEra?.theme.accent ?? '#d4af6a' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {t}
                    </li>
                  ))}
                </ol>
              </div>

              {selectedSingles.length > 0 && (
                <div className="mt-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] mb-3" style={{ color: selectedEra?.theme.accent ?? '#d4af6a' }}>
                    Singles from this album
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedSingles.map((s) => (
                      <span
                        key={s.title}
                        className="px-3 py-1.5 rounded-full text-xs border"
                        style={{ borderColor: selectedEra?.theme.border ?? 'rgba(255,255,255,0.15)', color: selectedEra?.theme.text ?? '#e8e2d5' }}
                      >
                        {s.title}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
