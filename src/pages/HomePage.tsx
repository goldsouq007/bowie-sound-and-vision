import { useState } from 'react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { useRouter } from '@/components/Router';
import { eras } from '@/data/eras';

const stats = [
  { value: '26', label: 'Studio albums' },
  { value: '11', label: 'Major tours' },
  { value: '140m+', label: 'Records sold' },
  { value: '69', label: 'Years of ideas' },
];

const featured = [
  { to: '/timeline', kicker: '1947–2016', title: 'The Career Timeline', desc: 'Forty years of reinvention, year by year.' },
  { to: '/eras', kicker: 'Nine worlds', title: 'Eras & Personas', desc: 'Every identity had its own sound, wardrobe and rules.' },
  { to: '/quiz', kicker: 'Prove it', title: 'Take the Quiz', desc: 'Fifteen questions from Brixton to Blackstar.' },
];

export function HomePage() {
  const { navigate } = useRouter();
  const [activeEra, setActiveEra] = useState(2);

  const era = eras[activeEra];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden noise-overlay">
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center anim-slow-zoom"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1920')",
          }}
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#0b0a08]/60 via-[#0b0a08]/70 to-[#0b0a08]" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(212,175,106,0.12), transparent 70%)' }}
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pb-20 w-full">
          <div className="max-w-3xl">
            <p className="kicker mb-6 anim-fade-up flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
              The Bowie Archive · Est. 1947
            </p>
            <h1 className="display-title text-5xl sm:text-7xl lg:text-8xl leading-[1.02] text-stone-100 anim-fade-up" style={{ animationDelay: '100ms' }}>
              Sound <span className="text-amber-500 italic">&amp;</span> Vision
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-stone-300 leading-relaxed max-w-xl anim-fade-up" style={{ animationDelay: '200ms' }}>
              An interactive museum devoted to the art of David Bowie — the personas, the records,
              the films, and the fifty-year habit of becoming someone new.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 anim-fade-up" style={{ animationDelay: '300ms' }}>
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

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 border border-white/10 anim-fade-up" style={{ animationDelay: '400ms' }}>
            {stats.map((s) => (
              <div key={s.label} className="bg-[#0b0a08]/80 backdrop-blur px-5 py-5">
                <p className="font-display text-3xl text-amber-500">{s.value}</p>
                <p className="mt-1 text-xs text-stone-400 tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive era selector */}
      <section className="relative py-24">
        <div
          className="absolute inset-0 transition-all duration-1000"
          style={{ background: era.theme.gradient }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="kicker mb-3">Choose a door</p>
          <h2 className="display-title text-3xl sm:text-5xl text-stone-100 mb-10 text-balance">
            Nine eras. One man. Pick a year, change the room.
          </h2>

          <div className="flex flex-wrap gap-2 mb-10">
            {eras.map((e, i) => (
              <button
                key={e.id}
                onClick={() => setActiveEra(i)}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all border ${
                  i === activeEra
                    ? 'text-[#0b0a08] font-medium border-transparent'
                    : 'text-stone-300 border-white/15 hover:border-white/40'
                }`}
                style={i === activeEra ? { background: e.theme.accent } : {}}
              >
                {e.years}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <div
              key={era.id}
              className="anim-fade-in rounded-2xl overflow-hidden border"
              style={{ borderColor: era.theme.border }}
            >
              <img src={era.imageUrl} alt={era.name} className="h-72 w-full object-cover" loading="lazy" />
            </div>
            <div key={era.id + '-text'} className="anim-fade-up flex flex-col justify-center">
              <p className="font-mono text-xs tracking-[0.3em] uppercase" style={{ color: era.theme.accent }}>
                {era.years}
              </p>
              <h3 className="display-title text-3xl sm:text-4xl text-stone-100 mt-3">{era.name}</h3>
              <p className="mt-2 font-display italic text-lg" style={{ color: era.theme.accent }}>
                “{era.tagline}”
              </p>
              <p className="mt-4 text-stone-400 leading-relaxed">{era.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {era.signatureSongs.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 rounded-full text-xs border"
                    style={{ borderColor: era.theme.border, color: era.theme.accent }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <button
                onClick={() => navigate('/eras')}
                className="mt-8 self-start inline-flex items-center gap-2 text-sm text-stone-200 border-b border-amber-500/50 pb-1 hover:gap-3 transition-all"
              >
                Explore every persona <ArrowRight className="h-4 w-4 text-amber-500" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured destinations */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((f, i) => (
            <button
              key={f.to}
              onClick={() => navigate(f.to)}
              className="group text-left glass-card rounded-2xl p-8 transition-all duration-500 hover:bg-white/[0.07] hover:-translate-y-1"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <p className="kicker mb-4">{f.kicker}</p>
              <h3 className="display-title text-2xl text-stone-100 group-hover:text-amber-400 transition-colors">{f.title}</h3>
              <p className="mt-3 text-sm text-stone-400 leading-relaxed">{f.desc}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-amber-500 text-sm">
                Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Quote band */}
      <section className="relative py-24 overflow-hidden">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <p className="font-display italic text-2xl sm:text-4xl leading-snug text-stone-200 text-balance anim-fade-in">
            “I re-invented myself so many times, you’d think I’d have found a licence for it somewhere.”
          </p>
          <p className="mt-6 kicker">— David Bowie</p>
        </div>
      </section>
    </div>
  );
}
