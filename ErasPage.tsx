import { useState } from 'react';
import { Music2 } from 'lucide-react';
import { eras } from '@/data/eras';
import { albums } from '@/data/discography';

export function ErasPage() {
  const [active, setActive] = useState('ziggy');

  return (
    <div>
      <section className="relative pt-32 pb-12 sm:pt-40 noise-overlay">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="kicker mb-4 anim-fade-up">The gallery of selves</p>
          <h1 className="display-title text-4xl sm:text-6xl lg:text-7xl text-stone-100 leading-[1.05] anim-fade-up" style={{ animationDelay: '80ms' }}>
            Eras <span className="text-amber-500 italic">&amp;</span> Personas
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-stone-400 anim-fade-up" style={{ animationDelay: '160ms' }}>
            Bowie treated identity as a medium. Each era below is rendered in the palette and mood
            of its moment — select one and the room changes with it.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {eras.map((e) => {
            const isActive = e.id === active;
            return (
              <button
                key={e.id}
                onClick={() => setActive(e.id)}
                className="relative rounded-xl overflow-hidden text-left group border transition-all duration-500 hover:-translate-y-1"
                style={{
                  borderColor: isActive ? e.theme.accent : 'rgba(255,255,255,0.1)',
                  boxShadow: isActive ? `0 0 40px ${e.theme.glow}` : 'none',
                }}
              >
                <img src={e.imageUrl} alt={e.name} className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-mono text-[10px] tracking-[0.2em]" style={{ color: e.theme.accent }}>
                    {e.years}
                  </p>
                  <p className="text-sm text-stone-100 mt-1 leading-tight">{e.name}</p>
                </div>
              </button>
            );
          })}
        </div>

        {eras.map((e) =>
          e.id === active ? (
            <section
              key={e.id}
              className="mt-12 rounded-3xl overflow-hidden anim-fade-up border"
              style={{ background: e.theme.gradient, borderColor: e.theme.border }}
            >
              <div className="grid lg:grid-cols-2">
                <div className="relative min-h-[320px]">
                  <img src={e.imageUrl} alt={e.name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to right, transparent 40%, ${e.theme.bg})` }} />
                </div>
                <div className="p-8 sm:p-12" style={{ background: e.theme.bg }}>
                  {e.persona && (
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] mb-3" style={{ color: e.theme.accent }}>
                      Persona: {e.persona}
                    </p>
                  )}
                  <h2 className="display-title text-3xl sm:text-4xl" style={{ color: e.theme.text }}>
                    {e.name}
                  </h2>
                  <p className="mt-1 font-mono text-xs tracking-[0.25em]" style={{ color: e.theme.accent }}>
                    {e.years}
                  </p>
                  <p className="mt-4 font-display italic text-xl" style={{ color: e.theme.accent }}>
                    “{e.tagline}”
                  </p>
                  <p className="mt-5 leading-relaxed" style={{ color: e.theme.muted }}>
                    {e.description}
                  </p>

                  <div className="mt-8 grid sm:grid-cols-2 gap-6">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] mb-3" style={{ color: e.theme.accent }}>
                        Key albums
                      </p>
                      <ul className="space-y-1.5">
                        {e.albumHighlights.map((a) => (
                          <li key={a} className="text-sm" style={{ color: e.theme.text }}>
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] mb-3" style={{ color: e.theme.accent }}>
                        Signature songs
                      </p>
                      <ul className="space-y-1.5">
                        {e.signatureSongs.map((s) => (
                          <li key={s} className="text-sm flex items-center gap-2" style={{ color: e.theme.text }}>
                            <Music2 className="h-3 w-3" style={{ color: e.theme.accent }} />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {albums.filter((a) => a.eraId === e.id).length > 0 && (
                    <div className="mt-8 border-t pt-6" style={{ borderColor: e.theme.border }}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] mb-3" style={{ color: e.theme.accent }}>
                        In the discography
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {albums
                          .filter((a) => a.eraId === e.id)
                          .map((a) => (
                            <span
                              key={a.id}
                              className="px-3 py-1.5 rounded-full text-xs border"
                              style={{ borderColor: e.theme.border, color: e.theme.text }}
                            >
                              {a.title} · {a.year}
                            </span>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          ) : null
        )}
      </div>
    </div>
  );
}
