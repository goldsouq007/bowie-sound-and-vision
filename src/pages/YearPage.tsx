import { useMemo } from 'react';
import { ExternalLink, Music, Play, Newspaper, Tv, Calendar, ArrowLeft, ArrowRight, Quote, Sparkles, PenLine, Film, Users } from 'lucide-react';
import { legacyNotes, lifeYears, LIFE_START_YEAR } from '@/data/yearArchive';
import { yearFacts, hasFacts, screenCredits } from '@/data/yearFacts';
import { recollections as brotherRecollections } from '@/data/brothers';
import { recollections as storyRecollections, storyPeriodForYear, storyPeriods } from '@/data/myStory';
import { eraForYear, eraById } from '@/data/eras';
import { useRouter } from '@/components/Router';

function StoryLink({ periodId }: { periodId: string }) {
  const { navigate } = useRouter();
  const period = storyPeriods.find((p) => p.id === periodId);
  if (!period) return null;
  return (
    <button
      onClick={() => navigate('/journey')}
      className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-amber-500 hover:text-amber-400 transition-colors"
    >
      From “{period.title}” · read in My Story Through Bowie
      <ArrowRight className="h-3 w-3" />
    </button>
  );
}

function RecollectionSlot({ who, label, storyPeriodId }: { who?: string[]; label: string; storyPeriodId?: string }) {
  const { navigate } = useRouter();
  if (who && who.length > 0) {
    return (
      <div className="glass-card rounded-2xl p-6 sm:p-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-600 mb-3">{label}</p>
        <div className="space-y-3">
          {who.map((p, i) => (
            <p key={i} className="text-[15px] text-stone-300 leading-[1.8]">{p}</p>
          ))}
        </div>
        {storyPeriodId && (
          <StoryLink periodId={storyPeriodId} />
        )}
      </div>
    );
  }
  return (
    <div className="glass-card rounded-2xl p-6 sm:p-7 border-dashed border-white/15">
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone-600 mb-2">{label}</p>
      <p className="text-sm text-stone-500 italic">
        Awaiting the author’s recollection — this section displays verified historical information only until the personal text arrives.
      </p>
    </div>
  );
}

export function YearPage({ year }: { year: number }) {
  const { navigate } = useRouter();
  const facts = useMemo(() => yearFacts(year), [year]);
  const legacy = legacyNotes[year];
  const brotherRec = brotherRecollections[year];
  const storyRec = storyRecollections[year];
  const rec = {
    elder: [...(storyRec ?? []), ...(brotherRec?.elder ?? [])],
    younger: brotherRec?.younger,
    shared: brotherRec?.shared,
  };
  const storyPeriod = storyPeriodForYear(year);
  const era = eraForYear(year);
  const isLegacyYear = year > 2016;
  const screen = screenCredits(year);

  const years = lifeYears();
  const idx = years.indexOf(year);
  const prevYear = idx > 0 ? years[idx - 1] : undefined;
  const nextYear = idx >= 0 && idx < years.length - 1 ? years[idx + 1] : undefined;

  const go = (y: number) => navigate(`/life/${y}`);

  return (
    <div className="pb-24">
      <section className="relative pt-28 sm:pt-32 pb-10 noise-overlay overflow-hidden" style={{ background: era.theme.gradient }}>
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] mb-4 anim-fade-up" style={{ color: era.theme.accent }}>
            The Bowie Years · Two Brothers, Two Perspectives
          </p>
          <h1 className="display-title text-6xl sm:text-8xl text-stone-100 leading-none anim-fade-up tabular-nums" style={{ animationDelay: '80ms' }}>
            {year}
          </h1>
          <p className="mt-4 font-display italic text-xl" style={{ color: era.theme.accent }}>
            {era.name} · {era.years}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {prevYear && (
              <button onClick={() => go(prevYear)} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-stone-200 hover:bg-white/10 transition-colors">
                <ArrowLeft className="h-4 w-4" /> {prevYear}
              </button>
            )}
            {nextYear && (
              <button onClick={() => go(nextYear)} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-stone-200 hover:bg-white/10 transition-colors">
                {nextYear} <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <button onClick={() => navigate('/life')} className="text-xs text-stone-400 hover:text-amber-400 transition-colors underline underline-offset-4">
              Chronological index
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 sm:px-8 mt-12 space-y-14">
        {/* Personal recollections — two tracks plus shared */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <PenLine className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
            <h2 className="display-title text-2xl text-stone-100">Recollections</h2>
          </div>
          <RecollectionSlot who={rec.elder} label="My recollection" storyPeriodId={storyPeriod?.id} />
          <RecollectionSlot who={rec?.younger} label="My brother’s recollection" />
          {(rec?.shared?.length ?? 0) > 0 ? (
            <div className="rounded-2xl p-6 sm:p-7 border" style={{ borderColor: era.theme.border, background: era.theme.accentSoft }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] mb-3 flex items-center gap-2" style={{ color: era.theme.accent }}>
                <Users className="h-3.5 w-3.5" /> Shared experience
              </p>
              <div className="space-y-3">
                {rec!.shared!.map((p, i) => (
                  <p key={i} className="text-[15px] leading-[1.8]" style={{ color: era.theme.text }}>{p}</p>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl p-6 border border-dashed" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone-600 mb-2">Shared experience</p>
              <p className="text-sm text-stone-500 italic">No shared memory recorded for this year yet.</p>
            </div>
          )}
        </section>

        {/* Post-2016 legacy */}
        {isLegacyYear && legacy && legacy.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-5">
              <Sparkles className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              <h2 className="display-title text-2xl text-stone-100">The continuing legacy</h2>
            </div>
            <div className="glass-card rounded-2xl p-8 space-y-3">
              {legacy.map((l, i) => (
                <p key={i} className="text-[15px] text-stone-300 leading-relaxed">{l}</p>
              ))}
            </div>
          </section>
        )}

        {/* Career events */}
        {facts.events.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-5">
              <Calendar className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              <h2 className="display-title text-2xl text-stone-100">Significant career events</h2>
            </div>
            <div className="space-y-3">
              {facts.events.map((e, i) => {
                const eEra = e.eraId ? eraById(e.eraId) : undefined;
                return (
                  <div key={i} className="glass-card rounded-xl p-5" style={{ borderColor: eEra?.theme.border, background: eEra?.theme.accentSoft }}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-1.5">{e.date}</p>
                    <h3 className="text-stone-100">{e.title}</h3>
                    <p className="mt-2 text-sm text-stone-400 leading-relaxed">{e.description}</p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Albums */}
        {facts.albums.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-5">
              <Music className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              <h2 className="display-title text-2xl text-stone-100">Albums released this year</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {facts.albums.map((a) => {
                const aEra = eraById(a.eraId);
                return (
                  <button
                    key={a.id}
                    onClick={() => navigate('/discography')}
                    className="glass-card rounded-2xl p-6 text-left hover:bg-white/[0.07] hover:-translate-y-1 transition-all"
                  >
                    <p className="font-mono text-[11px] tracking-widest" style={{ color: aEra?.theme.accent }}>{a.month ?? a.year}</p>
                    <h3 className="display-title text-xl text-stone-100 mt-2">{a.title}</h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-stone-500">{a.label}</p>
                    <p className="mt-3 text-sm text-stone-400 leading-relaxed line-clamp-2">{a.description}</p>
                    {(a.chartUK || a.chartUS) && (
                      <p className="mt-3 font-mono text-[11px] text-stone-500">
                        {a.chartUK && `UK ${a.chartUK}`}
                        {a.chartUK && a.chartUS && ' · '}
                        {a.chartUS && `US ${a.chartUS}`}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Singles */}
        {facts.singles.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-5">
              <Music className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              <h2 className="display-title text-2xl text-stone-100">Singles released this year</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {facts.singles.map((s, i) => (
                <span key={`${s.title}-${i}`} className="px-4 py-2 rounded-full text-sm glass-card" title={s.note}>
                  {s.title}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Music videos */}
        {facts.videos.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-5">
              <Play className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              <h2 className="display-title text-2xl text-stone-100">Music videos</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {facts.videos.map((v) => (
                <a
                  key={v.id}
                  href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-stone-200 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
                >
                  <Play className="h-4 w-4" /> {v.title}
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Tours */}
        {facts.tours.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-5">
              <Calendar className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              <h2 className="display-title text-2xl text-stone-100">On tour</h2>
            </div>
            <div className="space-y-3">
              {facts.tours.map((t) => (
                <button key={t.id} onClick={() => navigate('/tours')} className="w-full glass-card rounded-xl p-5 text-left hover:bg-white/[0.07] transition-colors">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-600">{t.years}</p>
                  <h3 className="display-title text-lg text-stone-100 mt-1">{t.name}</h3>
                  <p className="mt-1.5 text-sm text-stone-400 line-clamp-2">{t.description}</p>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Film & TV */}
        {screen.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-5">
              <Film className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              <h2 className="display-title text-2xl text-stone-100">Film &amp; television</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {screen.map((s, i) => (
                <button key={i} onClick={() => navigate('/films')} className="px-4 py-2 rounded-full text-sm glass-card hover:bg-white/[0.07] transition-colors">
                  {s}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* TV / radio appearances */}
        {facts.appearances.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-5">
              <Tv className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              <h2 className="display-title text-2xl text-stone-100">Television &amp; radio</h2>
            </div>
            <ul className="space-y-2">
              {facts.appearances.map((a, i) => (
                <li key={i} className="glass-card rounded-xl px-5 py-3.5 text-sm text-stone-300">{a}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Interviews */}
        {facts.interviews.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-5">
              <Newspaper className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              <h2 className="display-title text-2xl text-stone-100">Interviews &amp; press</h2>
            </div>
            <div className="space-y-3">
              {facts.interviews.map((iv) => (
                <button key={iv.id} onClick={() => navigate('/interviews')} className="w-full glass-card rounded-xl p-5 text-left hover:bg-white/[0.07] transition-colors">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">{iv.outlet} · {formatLabel(iv.format)}</p>
                  <h3 className="text-stone-100 mt-1">{iv.title}</h3>
                  <p className="mt-1.5 text-sm text-stone-400 line-clamp-2">{iv.summary}</p>
                  {iv.sourceUrl && (
                    <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-amber-500">
                      <ExternalLink className="h-3 w-3" /> Source
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Quiet years */}
        {!hasFacts(year) && !legacy && (
          <div className="glass-card rounded-2xl p-10 text-center text-stone-500">
            <p>
              {year} was a quiet year in the documented archive — no albums, singles, tours or
              interviews are listed here yet. As the historical record grows, this page will fill in.
            </p>
          </div>
        )}

        {/* Bottom nav */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          {prevYear ? (
            <button onClick={() => go(prevYear)} className="inline-flex items-center gap-2 text-sm text-stone-300 hover:text-amber-400 transition-colors">
              <ArrowLeft className="h-4 w-4" /> {prevYear}
            </button>
          ) : (
            <span />
          )}
          <button onClick={() => navigate('/life')} className="text-xs text-stone-500 hover:text-amber-400 transition-colors underline underline-offset-4">
            All years
          </button>
          {nextYear ? (
            <button onClick={() => go(nextYear)} className="inline-flex items-center gap-2 text-sm text-stone-300 hover:text-amber-400 transition-colors">
              {nextYear} <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <span />
          )}
        </div>
      </div>
    </div>
  );
}

function formatLabel(f: string): string {
  const map: Record<string, string> = { tv: 'Television', radio: 'Radio', print: 'Print', documentary: 'Documentary', online: 'Online' };
  return map[f] ?? f;
}
