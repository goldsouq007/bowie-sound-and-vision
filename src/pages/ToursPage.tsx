import { PageHero, SectionTitle } from '@/components/PageSections';
import { tours } from '@/data/tours';
import { eraById } from '@/data/eras';
import { Globe2, Ticket, Route } from 'lucide-react';

export function ToursPage() {
  return (
    <div>
      <PageHero
        kicker="On the road"
        title="Concert &amp; Tour Archive"
        subtitle="From pubs in Tolworth to stadiums audible across the Berlin Wall. Every major tour, with the shows played and the songs that defined them."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <SectionTitle
          kicker="1972 – 2004"
          title="The major tours"
          note="Bowie toured in bursts: two years of Ziggy, a soul revue, the Isolar runs, the stadium eighties, and a final world tour that ended mid-flight in 2004."
        />

        <div className="space-y-6">
          {tours.map((t) => {
            const era = eraById(t.eraId);
            const accent = era?.theme.accent ?? '#d4af6a';
            return (
              <article
                key={t.id}
                className="rounded-2xl border overflow-hidden anim-fade-up"
                style={{ borderColor: era?.theme.border ?? 'rgba(255,255,255,0.1)', background: era?.theme.accentSoft ?? 'rgba(255,255,255,0.03)' }}
              >
                <div className="p-6 sm:p-10 grid lg:grid-cols-[1fr_auto] gap-8">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em]" style={{ color: accent }}>
                      {t.years} · {era?.name ?? 'Archive'}
                    </p>
                    <h3 className="display-title text-2xl sm:text-3xl mt-2 text-stone-100">{t.name}</h3>
                    <p className="mt-4 text-stone-400 leading-relaxed max-w-3xl">{t.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {t.setlistHighlights.map((s) => (
                        <span key={s} className="px-3 py-1.5 rounded-full text-xs border" style={{ borderColor: era?.theme.border, color: accent }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex lg:flex-col gap-4 lg:w-48">
                    <div className="flex-1 rounded-xl p-4 border" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                      <Ticket className="h-4 w-4 mb-2" style={{ color: accent }} strokeWidth={1.5} />
                      <p className="font-display text-2xl text-stone-100">{t.shows}</p>
                      <p className="text-[11px] text-stone-500 uppercase tracking-wider">Shows</p>
                    </div>
                    <div className="flex-1 rounded-xl p-4 border" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                      <Route className="h-4 w-4 mb-2" style={{ color: accent }} strokeWidth={1.5} />
                      <p className="font-display text-2xl text-stone-100">{t.legs}</p>
                      <p className="text-[11px] text-stone-500 uppercase tracking-wider">Legs</p>
                    </div>
                    <div className="flex-1 rounded-xl p-4 border" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                      <Globe2 className="h-4 w-4 mb-2" style={{ color: accent }} strokeWidth={1.5} />
                      <p className="text-[11px] text-stone-400 leading-snug">{t.regions.join(' · ')}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
