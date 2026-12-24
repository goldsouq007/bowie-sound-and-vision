import { ArrowLeft, ArrowRight, ExternalLink, PenLine, AlertTriangle } from 'lucide-react';
import { storyPeriods, type StoryMedia } from '@/data/myStory';
import { writings } from '@/data/myStory';
import { useRouter } from '@/components/Router';
import { PERSONAL_STORY_URL } from '@/components/Router';

function MediaChip({ media }: { media: StoryMedia }) {
  const { navigate } = useRouter();

  if (media.youtubeId) {
    return (
      <a
        href={`https://www.youtube.com/watch?v=${media.youtubeId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-stone-200 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
      >
        <ExternalLink className="h-3.5 w-3.5" /> {media.label}
      </a>
    );
  }
  if (media.to) {
    return (
      <button
        onClick={() => navigate(media.to!)}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-stone-200 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
      >
        <ArrowRight className="h-3.5 w-3.5" /> {media.label}
      </button>
    );
  }
  if (media.memoirSite) {
    return (
      <a
        href={PERSONAL_STORY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 px-4 py-2 text-sm text-amber-400 hover:bg-amber-500/10 transition-colors"
      >
        <ExternalLink className="h-3.5 w-3.5" /> {media.label}
      </a>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 px-4 py-2 text-sm text-stone-500"
      title="Label retained from the original draft — verified link pending"
    >
      {media.label}
    </span>
  );
}

function FlagNote({ text }: { text: string }) {
  return (
    <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.05] px-5 py-3.5 flex items-start gap-3">
      <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" strokeWidth={1.5} />
      <p className="text-[13px] text-amber-200/80 leading-relaxed">{text}</p>
    </div>
  );
}

export function MyStoryPage() {
  const { navigate } = useRouter();

  return (
    <div className="pb-24">
      <section className="relative pt-28 sm:pt-32 pb-12 noise-overlay bg-gradient-to-b from-[#171208] via-[#0f0d09] to-transparent">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-amber-500 mb-4 anim-fade-up">
            The personal archive · 1981–2026
          </p>
          <h1 className="display-title text-4xl sm:text-6xl text-stone-100 leading-tight anim-fade-up" style={{ animationDelay: '80ms' }}>
            My Story Through Bowie
          </h1>
          <p className="mt-5 text-stone-300 leading-[1.8] anim-fade-up" style={{ animationDelay: '160ms' }}>
            An autobiography with Bowie as the musical, emotional and philosophical thread. Compiled chronologically from the author’s own writings, in the author’s own
            words — from “Under Pressure” in 1981 to ten years without him.
          </p>
          <a
            href={PERSONAL_STORY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex anim-fade-up items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-medium text-[#1a1206] hover:bg-amber-400 transition-colors"
            style={{ animationDelay: '240ms' }}
          >
            <PenLine className="h-4 w-4" /> Open the private illustrated edition
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {/* Writings shortcut */}
        <button
          onClick={() => navigate('/writings')}
          className="group w-full glass-card rounded-2xl p-6 flex items-center justify-between gap-4 text-left hover:bg-white/[0.07] transition-colors"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-600 mb-1.5">The longer pieces</p>
            <h2 className="display-title text-xl text-stone-100">My Writings</h2>
            <p className="mt-1 text-sm text-stone-400">
              {writings.length} articles with their original writing dates — from the 2018 memoir to the 2026 follow-ups.
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-amber-500 shrink-0 transition-transform group-hover:translate-x-1" />
        </button>

        {/* Chronological narrative */}
        <div className="mt-14 space-y-16">
          {storyPeriods.map((period, pi) => (
            <section key={period.id} className="relative">
              {/* Spine marker */}
              <div className="flex items-baseline gap-4 mb-5">
                <span className="font-mono text-sm tracking-[0.2em] text-amber-500 tabular-nums">{period.years}</span>
                <span aria-hidden className="hidden sm:block h-px flex-1 bg-gradient-to-r from-amber-500/40 to-transparent" />
              </div>
              <h2 className="display-title text-3xl text-stone-100">{period.title}</h2>
              {period.sourceNote && (
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-600">{period.sourceNote}</p>
              )}

              <div className="mt-5 space-y-5">
                {period.paragraphs.map((p, i) => (
                  <p key={i} className="text-[16px] sm:text-[17px] text-stone-300 leading-[1.85]">
                    {p}
                  </p>
                ))}
              </div>

              {period.media.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {period.media.map((m, i) => (
                    <MediaChip key={i} media={m} />
                  ))}
                </div>
              )}

              {period.flags && period.flags.length > 0 && (
                <div className="mt-6 space-y-2.5">
                  {period.flags.map((f, i) => (
                    <FlagNote key={i} text={f} />
                  ))}
                </div>
              )}

              {pi < storyPeriods.length - 1 && <div aria-hidden className="mt-14 h-px bg-white/5" />}
            </section>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <button
            onClick={() => navigate('/life')}
            className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Browse the year-by-year archive
          </button>
          <p className="mt-6 text-xs text-stone-600 leading-relaxed">
            This page reproduces the author’s writings as supplied. Passages under editorial verification are marked. The brother’s reflection remains unpublished
            pending permission, and private correspondence is not hosted on this public site.
          </p>
        </div>
      </div>
    </div>
  );
}
