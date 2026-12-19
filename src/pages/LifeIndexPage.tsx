import { useState } from 'react';
import { lifeYears } from '@/data/yearArchive';
import { hasFacts } from '@/data/yearFacts';
import { recollections } from '@/data/brothers';
import { useRouter } from '@/components/Router';
import { ArrowRight, PenLine, Users } from 'lucide-react';

const decadeOf = (y: number) => Math.floor(y / 10) * 10;

function yearStatus(y: number): 'personal' | 'shared' | 'archive' | 'empty' {
  const rec = recollections[y];
  if (rec?.elder?.length || rec?.younger?.length) return 'personal';
  if (rec?.shared?.length) return 'shared';
  return hasFacts(y) ? 'archive' : 'empty';
}

const statusLabel: Record<string, string> = {
  personal: 'Personal entries',
  shared: 'Shared memory',
  archive: 'Archive year',
  empty: 'Awaiting entry',
};

export function LifeIndexPage() {
  const { navigate } = useRouter();
  const [decade, setDecade] = useState<number | 'all'>('all');

  const years = lifeYears();
  const decades = [...new Set(years.map(decadeOf))];
  const visible = decade === 'all' ? years : years.filter((y) => decadeOf(y) === decade);

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="kicker mb-4 anim-fade-up">1981 – ongoing · Two brothers, two perspectives</p>
        <h1 className="display-title text-4xl sm:text-6xl text-stone-100 leading-[1.05] anim-fade-up" style={{ animationDelay: '80ms' }}>
          The Bowie Years
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg text-stone-400 anim-fade-up" style={{ animationDelay: '160ms' }}>
          A year-by-year personal timeline running alongside the historical record. Each year pairs
          two brothers’ individual recollections and their shared experiences with the albums,
          tours, films and events of that year. Years without personal writing yet display verified
          history only.
        </p>

        <div className="mt-10 flex flex-wrap gap-2">
          <button
            onClick={() => setDecade('all')}
            className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider border transition-all ${
              decade === 'all' ? 'bg-amber-500 text-[#1a1206] border-transparent font-medium' : 'border-white/15 text-stone-300 hover:border-white/40'
            }`}
          >
            All years
          </button>
          {decades.map((d) => (
            <button
              key={d}
              onClick={() => setDecade(d)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider border transition-all ${
                decade === d ? 'bg-amber-500 text-[#1a1206] border-transparent font-medium' : 'border-white/15 text-stone-300 hover:border-white/40'
              }`}
            >
              {d}s
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {visible.map((y) => {
            const status = yearStatus(y);
            return (
              <button
                key={y}
                onClick={() => navigate(`/life/${y}`)}
                className={`group relative rounded-xl border p-4 text-left transition-all hover:-translate-y-0.5 ${
                  status === 'personal'
                    ? 'border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/15'
                    : status === 'shared'
                      ? 'border-green-600/40 bg-green-600/[0.07] hover:bg-green-600/[0.12]'
                      : status === 'archive'
                        ? 'border-white/15 bg-white/[0.03] hover:bg-white/[0.07]'
                        : 'border-white/10 bg-transparent hover:bg-white/[0.04]'
                }`}
              >
                <span className="font-mono text-lg tabular-nums text-stone-100">{y}</span>
                <span className="block mt-1 text-[10px] uppercase tracking-widest text-stone-500">{statusLabel[status]}</span>
                <ArrowRight className="absolute right-3 bottom-3 h-3.5 w-3.5 text-stone-600 opacity-0 group-hover:opacity-100 group-hover:text-amber-400 transition-all" />
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-stone-500">
          <span className="inline-flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Personal entries from one or both brothers</span>
          <span className="inline-flex items-center gap-2"><Users className="h-3 w-3" /> Shared memory recorded</span>
          <span className="inline-flex items-center gap-2"><PenLine className="h-3 w-3" /> Awaiting the authors’ writings</span>
        </div>

        <p className="mt-6 text-xs text-stone-600 leading-relaxed max-w-3xl">
          A separate historical timeline covers Bowie’s life and career before 1981 — and the full
          1947–2016 chronology — on the Timeline page.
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
