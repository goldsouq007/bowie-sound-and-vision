import { ArrowRight, Play } from 'lucide-react';
import { useRouter } from '@/components/Router';
import { HeroArtwork } from '@/components/HeroArtwork';
import { eraShowcase, type EraShowcase } from '@/data/eraShowcase';

function EraMotif({ motif, color }: { motif: EraShowcase['motif']; color: string }) {
  switch (motif) {
    case 'bolt':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <path d="M27 4 L14 27 L23 27 L18 44 L36 19 L26 19 Z" fill={color} />
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <circle cx="24" cy="20" r="12" fill="none" stroke={color} strokeWidth="2.5" />
          <circle cx="24" cy="38" r="2.5" fill={color} />
        </svg>
      );
    case 'bars':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <rect x="6" y="14" width="36" height="3" fill={color} />
          <rect x="10" y="23" width="28" height="3" fill={color} opacity="0.7" />
          <rect x="14" y="32" width="20" height="3" fill={color} opacity="0.45" />
        </svg>
      );
    case 'wall':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <rect x="6" y="16" width="36" height="18" fill="none" stroke={color} strokeWidth="2" />
          <line x1="6" y1="25" x2="42" y2="25" stroke={color} strokeWidth="1.5" />
          <line x1="20" y1="16" x2="20" y2="25" stroke={color} strokeWidth="1.5" />
          <line x1="30" y1="25" x2="30" y2="34" stroke={color} strokeWidth="1.5" />
        </svg>
      );
    case 'neon':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <path d="M8 36 Q 24 20 40 32" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 40 Q 26 27 38 36" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <path
            d="M24 6 L28.5 18.5 L41 18.5 L31 26.5 L35 39 L24 31 L13 39 L17 26.5 L7 18.5 L19.5 18.5 Z"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="2" fill={color} />
        </svg>
      );
  }
}

function EraGalleryCard({ era, index }: { era: EraShowcase; index: number }) {
  const { navigate } = useRouter();
  return (
    <button
      onClick={() => navigate(era.href)}
      className="group relative overflow-hidden rounded-2xl text-left border transition-all duration-500 hover:-translate-y-1.5 h-full w-full"
      style={{
        background: era.bg,
        borderColor: 'rgba(255,255,255,0.1)',
        animationDelay: `${index * 60}ms`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = era.accent;
        e.currentTarget.style.boxShadow = `0 18px 50px -18px ${era.accent}55`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Era motif, oversized and ghosted in the corner */}
      <div className="absolute -right-5 -bottom-6 opacity-[0.13] group-hover:opacity-25 transition-opacity duration-500 scale-[2.2]">
        <EraMotif motif={era.motif} color={era.accent} />
      </div>

      <div className="relative p-6 flex flex-col h-full min-h-[220px]">
        <p className="font-mono text-[11px] tracking-[0.25em]" style={{ color: era.accent }}>
          {era.years}
        </p>
        <h3 className="display-title text-2xl mt-3 leading-tight" style={{ color: era.text }}>
          {era.name}
        </h3>
        <p className="mt-1 text-xs uppercase tracking-[0.18em]" style={{ color: era.accent, opacity: 0.85 }}>
          {era.persona}
        </p>
        <p className="mt-4 text-sm leading-relaxed" style={{ color: era.text, opacity: 0.75 }}>
          {era.tagline}
        </p>
        <span
          className="mt-auto pt-5 inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase"
          style={{ color: era.accent }}
        >
          Enter the era
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </button>
  );
}

export function HomePage() {
  const { navigate } = useRouter();

  return (
    <div>
      {/* Hero — original Bowie-inspired artwork, no stock crowd */}
      <section className="relative min-h-[80vh] lg:min-h-[84vh] flex items-center overflow-hidden noise-overlay">
        <div aria-hidden className="absolute inset-0 lg:left-[36%] opacity-90 lg:opacity-100">
          <HeroArtwork />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-[#0b0a08]/45 lg:bg-gradient-to-r lg:from-[#0b0a08] lg:via-[#0b0a08]/80 lg:to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b0a08] to-transparent"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-20 w-full">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-amber-500 mb-6 anim-fade-up">
              David Bowie <span className="text-stone-500 mx-1">|</span> 1947–2016
            </p>
            <h1
              className="display-title text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-stone-100 anim-fade-up"
              style={{ animationDelay: '100ms' }}
            >
              Sound <span className="text-amber-500 italic">&amp;</span> Vision
            </h1>
            <p
              className="mt-5 text-base sm:text-lg text-stone-300 leading-relaxed anim-fade-up"
              style={{ animationDelay: '200ms' }}
            >
              An interactive museum devoted to the art of constant reinvention — the personas,
              the records, the films, and fifty years of becoming someone new.
            </p>
            <div
              className="mt-8 flex flex-wrap gap-4 anim-fade-up"
              style={{ animationDelay: '300ms' }}
            >
              <button
                onClick={() => navigate('/timeline')}
                className="group inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-medium text-[#1a1206] transition-all hover:bg-amber-400 hover:gap-3"
              >
                Enter the archive
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => navigate('/media')}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-stone-100 transition-all hover:bg-white/10 hover:border-white/40"
              >
                <Play className="h-4 w-4" />
                Watch &amp; listen
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics strip — verified, conservative figures */}
      <section className="relative border-y border-white/10 bg-[#0e0c09]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {[
              { value: '26', label: 'Studio albums, 1967–2016', note: 'Counting ★ as the final statement' },
              { value: '9', label: 'Distinct eras & personas', note: 'From Davy Jones to Blackstar' },
              { value: '#1', label: 'UK & US chart number ones', note: '"Ashes to Ashes" · "Fame" · "Let\'s Dance"' },
              { value: '1996', label: 'Inducted into the Rock & Roll Hall of Fame', note: 'At the ceremony in New York' },
            ].map((s) => (
              <div key={s.label} className="px-5 sm:px-7 py-7">
                <p className="font-display text-3xl sm:text-4xl text-amber-500">{s.value}</p>
                <p className="mt-2 text-[13px] text-stone-300 leading-snug">{s.label}</p>
                <p className="mt-1 text-[11px] text-stone-500">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* My Life with David Bowie — the personal narrative, front and centre */}
      <section className="relative py-16 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <button
            onClick={() => navigate('/life')}
            className="group relative block w-full text-left rounded-3xl overflow-hidden border border-amber-500/25 bg-gradient-to-br from-[#1a130a] via-[#12100b] to-[#0b0a08] p-8 sm:p-12 transition-all hover:border-amber-500/50"
          >
            <div
              aria-hidden
              className="absolute -right-16 -top-16 w-72 h-72 rounded-full opacity-20 blur-3xl"
              style={{ background: 'radial-gradient(circle, #d4af6a, transparent 70%)' }}
            />
            <div className="relative">
              <p className="kicker mb-3">The personal archive · 1985 – ongoing</p>
              <h2 className="display-title text-3xl sm:text-5xl text-stone-100 leading-tight">
                My Life with David Bowie
              </h2>
              <p className="mt-4 max-w-2xl text-stone-400 leading-relaxed">
                A year-by-year autobiography running alongside the historical record: every year from
                1985 to today has its own page, pairing the author’s memories with the albums,
                tours, interviews and events that shaped them.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm text-amber-500">
                Open the year-by-year index
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Chronological era gallery — the signature section */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <p className="kicker mb-3">Walk the line</p>
              <h2 className="display-title text-3xl sm:text-5xl text-stone-100 leading-tight text-balance">
                Six doors into one career
              </h2>
            </div>
            <button
              onClick={() => navigate('/eras')}
              className="inline-flex items-center gap-2 text-sm text-amber-500 border-b border-amber-500/40 pb-1 hover:gap-3 transition-all"
            >
              All nine eras in the gallery <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Chronological spine */}
          <div className="relative">
            <div
              aria-hidden
              className="hidden lg:block absolute left-0 right-0 top-[26px] h-px bg-gradient-to-r from-amber-500/60 via-amber-500/25 to-transparent"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 lg:pt-0">
              {eraShowcase.map((era, i) => (
                <div key={era.id} className="lg:pt-10">
                  <EraGalleryCard era={era} index={i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote band */}
      <section className="relative py-12 border-t border-white/5">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <p className="font-display italic text-2xl sm:text-3xl leading-snug text-stone-200 text-balance anim-fade-in">
            “I re-invented myself so many times, you’d think I’d have found a licence for it somewhere.”
          </p>
          <p className="mt-5 kicker">— David Bowie</p>
        </div>
      </section>
    </div>
  );
}
