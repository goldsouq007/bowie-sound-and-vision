import { useState } from 'react';
import { lifeYears, hasJourneyYear } from '@/data/yearArchive';
import { hasFacts } from '@/data/yearFacts';
import { useRouter } from '@/components/Router';
import { ArrowRight } from 'lucide-react';

const decadeOf = (y: number) => Math.floor(y / 10) * 10;

export function LifeIndexPage() {
  const { navigate } = useRouter();
  const [decade, setDecade] = useState<number | 'all'>('all');

  const years = lifeYears();
  const decades = [...new Set(years.map(decadeOf))];
  const visible = decade === 'all' ? years : years.filter((y) => decadeOf(y) === decade);

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="kicker mb-4 anim-fade-up">1985 – ongoing</p>
        <h1 className="display-title text-4xl sm:text-6xl text-stone-100 leading-[1.05] anim-fade-up" style={{ animationDelay: '80ms' }}>
          My Life with David Bowie
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg text-stone-400 anim-fade-up" style={{ animationDelay: '160ms' }}>
          A year-by-year personal autobiography running alongside the historical archive. Every year
          from 1985 onward has its own page — personal reflections sit beside the albums, tours,
          interviews and events of that year. Years awaiting the author’s writing are left open.
        </p>

        <div className="mt-10 flex flex-wrap gap-2">
          <button
            onClick={() => setDecade('all')}
            className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider border transition-all ${
              decade === 'all'
                ? 'bg-amber-500 text-[#1a1206] border-transparent font-medium'
                : 'border-white/15 text-stone-300 hover:border-white/40'
            }`}
          >
            All years
          </button>
          {decades.map((d) => (
            <button
              key={d}
              onClick={() => setDecade(d)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider border transition-all ${
                decade === d
                  ? 'bg-amber-500 text-[#1a1206] border-transparent font-medium'
                  : 'border-white/15 text-stone-300 hover:border-white/40'
              }`}
            >
              {d}s
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {visible.map((y) => {
            const hasPersonal = hasJourneyYear(y);
            const hasHistory = hasFacts(y);
            return (
              <button
                key={y}
                onClick={() => navigate(`/life/${y}`)}
                className={`group relative rounded-xl border p-4 text-left transition-all hover:-translate-y-0.5 ${
                  hasPersonal
                    ? 'border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/15'
                    : hasHistory
                      ? 'border-white/15 bg-white/[0.03] hover:bg-white/[0.07]'
                      : 'border-white/10 bg-transparent hover:bg-white/[0.04]'
                }`}
              >
                <span className="font-mono text-lg tabular-nums text-stone-100">{y}</span>
                <span className="block mt-1 text-[10px] uppercase tracking-widest text-stone-500">
                  {hasPersonal ? 'Personal entry' : hasHistory ? 'Archive year' : 'Awaiting entry'}
                </span>
                <ArrowRight
                  className="absolute right-3 bottom-3 h-3.5 w-3.5 text-stone-600 opacity-0 group-hover:opacity-100 group-hover:text-amber-400 transition-all"
                />
              </button>
            );
          })}
        </div>

        <p className="mt-10 text-xs text-stone-600 leading-relaxed max-w-3xl">
          Solid years contain documented history; amber years carry the author’s personal writing.
          Empty years are left visible on purpose — the archive grows forward, and each new year
          automatically receives its page. A separate historical timeline covers 1947–1984 on the
          Timeline page.
        </p>
        <button
          onClick={() => navigate('/timeline')}
          className="mt-4 inline-flex items-center gap-2 text-sm text-amber-500 border-b border-amber-500/40 pb-1 hover:gap-3 transition-all"
        >
          Historical timeline, 1947–2016 <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
