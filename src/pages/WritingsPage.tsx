import { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, AlertTriangle, CalendarDays } from 'lucide-react';
import { writings, type StoryMedia, type Writing } from '@/data/myStory';
import { useRouter } from '@/components/Router';
import { PageHero } from '@/components/PageSections';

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
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 px-4 py-2 text-sm text-stone-500"
      title="Label retained from the original draft — verified link pending"
    >
      {media.label}
    </span>
  );
}

function WritingMeta({ w, className = '' }: { w: Writing; className?: string }) {
  return (
    <p className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-600 ${className}`}>
      <CalendarDays className="h-3.5 w-3.5" /> {w.originalDate}
      {w.source && <span className="text-stone-600 normal-case tracking-normal">· {w.source}</span>}
    </p>
  );
}

export function WritingsPage() {
  const { navigate } = useRouter();
  const [lead, ...rest] = writings;

  return (
    <div className="pb-24">
      <PageHero
        kicker="My Writings"
        title="The longer articles"
        subtitle="Original pieces preserved with their original writing dates, unedited — memoirs, retrospectives and forum writing."
      />

      {/* Featured lead article */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <button
          onClick={() => navigate(`/writings/${lead.id}`)}
          className="group relative block w-full text-left rounded-3xl overflow-hidden border border-amber-500/25 bg-gradient-to-br from-[#1a130a] via-[#12100b] to-[#0b0a08] p-8 sm:p-12 transition-all hover:border-amber-500/50"
        >
          <div
            aria-hidden
            className="absolute -right-16 -top-16 w-72 h-72 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #d4af6a, transparent 70%)' }}
          />
          <div className="relative max-w-2xl">
            <WritingMeta w={lead} className="mb-4" />
            <h2 className="display-title text-3xl sm:text-4xl text-stone-100 leading-tight">{lead.title}</h2>
            {lead.subtitle && <p className="mt-2 font-display italic text-xl text-amber-400">{lead.subtitle}</p>}
            <p className="mt-4 text-stone-400 leading-relaxed line-clamp-3">{lead.paragraphs[0]}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-amber-500">
              Read the article
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </button>
      </div>

      {/* Remaining articles — two-column grid */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8 mt-8 grid sm:grid-cols-2 gap-4">
        {rest.map((w) => (
          <button
            key={w.id}
            onClick={() => navigate(`/writings/${w.id}`)}
            className="group glass-card rounded-2xl p-7 text-left flex flex-col hover:bg-white/[0.07] hover:-translate-y-0.5 transition-all"
          >
            <WritingMeta w={w} />
            <h2 className="display-title text-2xl text-stone-100 mt-2.5">{w.title}</h2>
            {w.subtitle && <p className="mt-1 font-display italic text-base text-amber-400">{w.subtitle}</p>}
            <p className="mt-3 text-sm text-stone-400 leading-relaxed line-clamp-3">{w.paragraphs[0]}</p>
            <span className="mt-auto pt-5 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-500">
              Read the article
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        ))}
      </div>

      <div className="mx-auto max-w-5xl px-5 sm:px-8 mt-12 pt-8 border-t border-white/10">
        <p className="text-xs text-stone-600 leading-relaxed">
          Preserved verbatim from the author’s original forum posts and memoirs, with their original writing dates. Where a passage is under editorial verification, the
          article page carries the note.
        </p>
      </div>
    </div>
  );
}

export function WritingPage({ id }: { id: string }) {
  const { navigate } = useRouter();
  const writing: Writing | undefined = writings.find((w) => w.id === id);
  const [showFlags, setShowFlags] = useState(false);

  if (!writing) {
    return (
      <div className="pt-32 pb-24 text-center text-stone-500">
        <p>Article not found.</p>
        <button onClick={() => navigate('/writings')} className="mt-4 text-amber-500 underline underline-offset-4">
          All writings
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <article className="mx-auto max-w-3xl px-5 sm:px-8">
        <button
          onClick={() => navigate('/writings')}
          className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-amber-400 transition-colors mb-10"
        >
          <ArrowLeft className="h-4 w-4" /> My Writings
        </button>

        <WritingMeta w={writing} />
        <h1 className="display-title text-4xl sm:text-5xl text-stone-100 leading-tight text-balance mt-4">{writing.title}</h1>
        {writing.subtitle && <p className="mt-3 font-display italic text-xl text-amber-400">{writing.subtitle}</p>}

        <div className="mt-10 space-y-6">
          {writing.paragraphs.map((p, i) => (
            <p key={i} className="text-[16px] sm:text-[17px] text-stone-300 leading-[1.85]">
              {p}
            </p>
          ))}
        </div>

        {writing.listing?.map((list, li) => (
          <div key={li} className="mt-10">
            <h2 className="display-title text-2xl text-stone-100 mb-4">{list.heading}</h2>
            <ul className="space-y-2.5">
              {list.items.map((item, i) => (
                <li key={i} className="glass-card rounded-xl px-5 py-3.5 text-sm text-stone-300 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {writing.notes?.map((note, i) => (
          <p key={i} className="mt-8 text-sm text-stone-500 italic leading-relaxed border-l-2 border-white/10 pl-4">
            {note}
          </p>
        ))}

        {writing.media.length > 0 && (
          <div className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone-600 mb-3">Media from the original draft</p>
            <div className="flex flex-wrap gap-2.5">
              {writing.media.map((m, i) => (
                <MediaChip key={i} media={m} />
              ))}
            </div>
          </div>
        )}

        {writing.flags && writing.flags.length > 0 && (
          <div className="mt-10 rounded-2xl border border-amber-500/25 bg-amber-500/[0.04] p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-500 flex items-center gap-2">
              <AlertTriangle className="h-3.5 w-3.5" /> Editorial verification notes
            </p>
            <div className={`mt-3 space-y-2.5 ${showFlags ? '' : 'hidden'}`}>
              {writing.flags.map((f, i) => (
                <p key={i} className="text-[13px] text-amber-200/80 leading-relaxed">
                  {f}
                </p>
              ))}
            </div>
            <button
              onClick={() => setShowFlags(!showFlags)}
              className="mt-4 text-xs font-mono uppercase tracking-widest text-amber-500 hover:text-amber-400 transition-colors underline underline-offset-4"
            >
              {showFlags ? 'Hide notes' : 'Show notes'}
            </button>
          </div>
        )}

        <div className="mt-14 pt-8 border-t border-white/10">
          <p className="text-xs text-stone-600 leading-relaxed">
            Preserved verbatim from the author’s original forum posts and memoirs. Media labels are retained from the original drafts; verified embeds are added only
            where an authorised source exists.
          </p>
        </div>
      </article>
    </div>
  );
}
