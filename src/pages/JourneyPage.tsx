import { useState } from 'react';
import { PageHero } from '@/components/PageSections';
import { journey } from '@/data/journey';
import { ChevronDown, Quote } from 'lucide-react';

export function JourneyPage() {
  const [openId, setOpenId] = useState<string | null>('discovering');

  return (
    <div>
      <PageHero
        kicker="The personal archive"
        title="My Bowie Journey"
        subtitle="A fan’s chronology told in chapters — from a borrowed cassette in 1985 to the morning of Blackstar. Expand any chapter to read it."
      />

      <div className="mx-auto max-w-3xl px-5 sm:px-8 pb-24">
        <div className="glass-card rounded-2xl p-6 sm:p-8 mb-12 flex gap-4">
          <Quote className="h-6 w-6 text-amber-600 shrink-0" strokeWidth={1.5} />
          <p className="font-display italic text-lg text-stone-300 leading-relaxed">{journey.intro}</p>
        </div>

        <div className="relative">
          <div aria-hidden className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-amber-500/40 via-white/10 to-transparent" />
          <div className="space-y-3">
            {journey.chapters.map((c) => {
              const open = openId === c.id;
              return (
                <div key={c.id} className="relative pl-14">
                  <button
                    onClick={() => setOpenId(open ? null : c.id)}
                    aria-expanded={open}
                    className="absolute left-0 top-4 w-12 h-12 rounded-full border flex items-center justify-center transition-all"
                    style={{
                      borderColor: open ? 'rgba(212,175,106,0.6)' : 'rgba(255,255,255,0.15)',
                      background: open ? 'rgba(212,175,106,0.12)' : '#0b0a08',
                    }}
                  >
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${open ? 'rotate-180 text-amber-400' : 'text-stone-400'}`}
                    />
                  </button>

                  <div
                    className="rounded-2xl border overflow-hidden transition-colors"
                    style={{
                      borderColor: open ? 'rgba(212,175,106,0.35)' : 'rgba(255,255,255,0.1)',
                      background: open ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
                    }}
                  >
                    <button
                      onClick={() => setOpenId(open ? null : c.id)}
                      className="w-full text-left px-6 py-5"
                      aria-expanded={open}
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-600">{c.period}</p>
                      <h2 className="display-title text-xl sm:text-2xl text-stone-100 mt-1">{c.title}</h2>
                      {!open && <p className="mt-1.5 text-sm text-stone-500 leading-relaxed">{c.summary}</p>}
                    </button>

                    {open && (
                      <div className="px-6 pb-6 anim-fade-in space-y-4">
                        {c.paragraphs.map((p, i) => (
                          <p key={i} className="text-[15px] text-stone-300 leading-[1.8]">
                            {p}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
