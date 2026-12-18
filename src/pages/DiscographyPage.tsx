import { useMemo, useState } from 'react';
import { PageHero, SectionTitle } from '@/components/PageSections';
import { albums, singles } from '@/data/discography';
import { eraById } from '@/data/eras';
import { Music, X } from 'lucide-react';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'studio', label: 'Studio' },
  { id: 'live', label: 'Live' },
  { id: 'compilation', label: 'Compilations' },
] as const;

export function DiscographyPage() {
  const [filter, setFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      albums
        .filter((a) => (filter === 'all' ? true : filter === 'compilation' ? a.type === 'compilation' : a.type === filter))
        .sort((a, b) => a.year - b.year),
    [filter]
  );

  const selected = albums.find((a) => a.id === selectedId);
  const selectedEra = selected ? eraById(selected.eraId) : undefined;
  const selectedSingles = selected
    ? singles.filter((s) => s.album === selected.title)
    : [];

  return (
    <div>
      <PageHero
        kicker="The records"
        title="Discography"
        subtitle="Twenty-six studio albums across five decades, plus the live documents and the singles that carried him up the charts. Select an album for its story and track listing."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((a) => {
            const era = eraById(a.eraId);
            return (
              <button
                key={a.id}
                onClick={() => setSelectedId(a.id)}
                className="group text-left glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs tracking-widest" style={{ color: era?.theme.accent ?? '#d4af6a' }}>
                      {a.year} · {a.label}
                    </p>
                    <h3 className="display-title text-xl text-stone-100 mt-2 leading-snug group-hover:text-amber-400 transition-colors">
                      {a.title}
                    </h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-stone-500">
                      {a.type} · {a.tracks.length} tracks listed
                    </p>
                  </div>
                  <div
                    className="shrink-0 w-10 h-10 rounded-full border flex items-center justify-center"
                    style={{ borderColor: era?.theme.border ?? 'rgba(255,255,255,0.15)' }}
                  >
                    <Music className="h-4 w-4" style={{ color: era?.theme.accent ?? '#d4af6a' }} strokeWidth={1.5} />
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
            );
          })}
        </div>

        {/* Singles */}
        <div className="mt-24">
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
                {selected.year} · {selected.type} · {selected.label}
              </p>
              <h2 className="display-title text-3xl sm:text-4xl mt-3" style={{ color: selectedEra?.theme.text ?? '#f5f0e6' }}>
                {selected.title}
              </h2>
              <p className="mt-4 leading-relaxed" style={{ color: selectedEra?.theme.muted ?? '#a89a86' }}>
                {selected.description}
              </p>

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
