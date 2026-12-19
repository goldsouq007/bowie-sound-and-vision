import { useMemo, useState } from 'react';
import { PageHero } from '@/components/PageSections';
import {
  interviews,
  interviewThemes,
  interviewFormats,
  interviewDecades,
  interviewYears,
} from '@/data/interviews';
import { eraById } from '@/data/eras';
import { ExternalLink, Play, Calendar, MapPin, Tag, Info } from 'lucide-react';
import { useRouter } from '@/components/Router';

const formatLabel: Record<string, string> = {
  tv: 'Television',
  radio: 'Radio',
  print: 'Print',
  documentary: 'Documentary',
  online: 'Online',
};

const decadeOf = (year: number) => `${Math.floor(year / 10) * 10}s`;

export function InterviewsPage() {
  const { navigate } = useRouter();
  const [yearFilter, setYearFilter] = useState<'all' | number>('all');
  const [decadeFilter, setDecadeFilter] = useState<string>('All');
  const [formatFilter, setFormatFilter] = useState<string>('all');
  const [eraFilter, setEraFilter] = useState<string>('all');
  const [themeFilter, setThemeFilter] = useState<string>('all');

  const erasList = useMemo(() => {
    const ids = [...new Set(interviews.map((i) => i.eraId))];
    return ids.map((id) => eraById(id)).filter(Boolean);
  }, []);

  const visible = useMemo(() => {
    return interviews
      .filter((i) => (yearFilter === 'all' ? true : i.year === yearFilter))
      .filter((i) => (decadeFilter === 'All' ? true : decadeOf(i.year) === decadeFilter))
      .filter((i) => (formatFilter === 'all' ? true : i.format === formatFilter))
      .filter((i) => (eraFilter === 'all' ? true : i.eraId === eraFilter))
      .filter((i) => (themeFilter === 'all' ? true : i.themes.includes(themeFilter)))
      .sort((a, b) => a.year - b.year);
  }, [yearFilter, decadeFilter, formatFilter, eraFilter, themeFilter]);

  // Group chronologically by year; years with no entries simply do not appear.
  const byYear = useMemo(() => {
    const map = new Map<number, typeof visible>();
    for (const i of visible) {
      const list = map.get(i.year) ?? [];
      list.push(i);
      map.set(i.year, list);
    }
    return [...map.entries()];
  }, [visible]);

  const activeFilters =
    (yearFilter !== 'all' ? 1 : 0) +
    (decadeFilter !== 'All' ? 1 : 0) +
    (formatFilter !== 'all' ? 1 : 0) +
    (eraFilter !== 'all' ? 1 : 0) +
    (themeFilter !== 'all' ? 1 : 0);

  const chip = (activeState: boolean) =>
    `px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider border transition-all ${
      activeState
        ? 'bg-amber-500 text-[#1a1206] border-transparent font-medium'
        : 'border-white/15 text-stone-300 hover:border-white/40'
    }`;

  return (
    <div>
      <PageHero
        kicker="In his own words"
        title="Bowie in His Own Words"
        subtitle="An interview archive spanning 1964 to 2016, organised chronologically. Each entry summarises a documented conversation — no transcripts are reproduced here, and no entries are invented: where a year has no verified interview, it is simply absent."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        {/* Filters */}
        <div className="glass-card rounded-2xl p-6 mb-12 space-y-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-2.5">Decade</p>
            <div className="flex flex-wrap gap-2">
              {interviewDecades.map((d) => (
                <button key={d} onClick={() => { setDecadeFilter(d); setYearFilter('all'); }} className={chip(decadeFilter === d)}>
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-2.5">Year</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setYearFilter('all')} className={chip(yearFilter === 'all')}>All years</button>
              {interviewYears.map((y) => (
                <button key={y} onClick={() => { setYearFilter(y); setDecadeFilter('All'); }} className={chip(yearFilter === y)}>
                  {y}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-2.5">Format</p>
            <div className="flex flex-wrap gap-2">
              {interviewFormats.map((f) => (
                <button key={f.id} onClick={() => setFormatFilter(f.id)} className={chip(formatFilter === f.id)}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-2.5">Era</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setEraFilter('all')} className={chip(eraFilter === 'all')}>All eras</button>
              {erasList.map((e) => (
                <button key={e!.id} onClick={() => setEraFilter(e!.id)} className={chip(eraFilter === e!.id)}>
                  {e!.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-2.5">Subject</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setThemeFilter('all')} className={chip(themeFilter === 'all')}>All subjects</button>
              {interviewThemes.map((t) => (
                <button key={t} onClick={() => setThemeFilter(t)} className={chip(themeFilter === t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          {activeFilters > 0 && (
            <button
              onClick={() => {
                setYearFilter('all');
                setDecadeFilter('All');
                setFormatFilter('all');
                setEraFilter('all');
                setThemeFilter('all');
              }}
              className="text-xs text-amber-500 hover:text-amber-400 transition-colors"
            >
              Clear {activeFilters} filter{activeFilters > 1 ? 's' : ''}
            </button>
          )}
        </div>

        {/* Results */}
        {byYear.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-stone-500">
            No documented interviews match these filters. The archive only lists verified entries —
            try widening the search.
          </div>
        ) : (
          byYear.map(([year, items]) => (
            <section key={year} className="mb-14">
              <div className="flex items-baseline gap-4 mb-6">
                <h2 className="display-title text-3xl sm:text-4xl text-stone-200/90 tabular-nums">{year}</h2>
                <span className="font-mono text-[11px] tracking-[0.25em] text-stone-600 uppercase">
                  {items.length} documented {items.length === 1 ? 'entry' : 'entries'}
                </span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              <div className="space-y-4">
                {items.map((i) => {
                  const era = eraById(i.eraId);
                  return (
                    <article
                      key={i.id}
                      className="glass-card rounded-2xl p-6 sm:p-8 anim-fade-up"
                      style={{ borderColor: era?.theme.border }}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-amber-500/10 text-amber-500 border border-amber-500/20">
                          {formatLabel[i.format]}
                        </span>
                        {i.themes.map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest border border-white/15 text-stone-400">
                            {t}
                          </span>
                        ))}
                      </div>

                      <h3 className="display-title text-2xl text-stone-100">{i.title}</h3>
                      <p className="mt-2 text-sm text-stone-400">
                        {i.interviewer} · {i.outlet}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-stone-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" /> {i.dateLabel}
                        </span>
                        {i.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" /> {i.location}
                          </span>
                        )}
                        {era && (
                          <button
                            onClick={() => navigate('/eras')}
                            className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
                          >
                            <Tag className="h-3.5 w-3.5" /> {era.name} ({era.years})
                          </button>
                        )}
                      </div>

                      <p className="mt-5 text-[15px] text-stone-300 leading-relaxed">{i.summary}</p>

                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        {i.sourceUrl && (
                          <a
                            href={i.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs text-stone-400 hover:text-amber-400 transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" /> Source: {i.sourceLabel}
                          </a>
                        )}
                        {i.youtubeId && (
                          <a
                            href={`https://www.youtube.com/watch?v=${i.youtubeId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs text-amber-500 hover:text-amber-400 border border-amber-500/30 rounded-full px-4 py-2 transition-colors"
                          >
                            <Play className="h-3.5 w-3.5" /> Watch the interview
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))
        )}

        <p className="mt-8 flex items-start gap-2 text-xs text-stone-600 leading-relaxed max-w-3xl">
          <Info className="h-4 w-4 shrink-0 mt-0.5" />
          This archive lists and summarises documented interviews; it does not reproduce transcripts,
          which remain with their publishers. Entries link to publisher archives or broadcaster pages
          where available. The structure is designed to grow: new years and entries can be added to
          the data file as the archive expands.
        </p>
      </div>
    </div>
  );
}
