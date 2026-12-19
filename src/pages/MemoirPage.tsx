import { memoirs, type MemoirBlock } from '@/data/brothers';
import { useRouter } from '@/components/Router';
import { ArrowLeft, Lock, Link2 } from 'lucide-react';

function Block({ block }: { block: MemoirBlock }) {
  switch (block.type) {
    case 'heading':
      return <h2 className="display-title text-2xl sm:text-3xl text-stone-100 pt-6">{block.text}</h2>;
    case 'paragraph':
      return <p className="text-[16px] sm:text-[17px] text-stone-300 leading-[1.85]">{block.text}</p>;
    case 'pullquote':
      return (
        <blockquote className="border-l-2 border-amber-500/50 pl-6 font-display italic text-xl sm:text-2xl text-stone-200 leading-snug py-2">
          {block.text}
        </blockquote>
      );
    case 'media': {
      const m = block.media!;
      if (m.kind === 'video' && m.youtubeId) {
        return (
          <figure>
            <div className="relative w-full rounded-2xl overflow-hidden border border-white/10 bg-black" style={{ aspectRatio: '16/9' }}>
              <iframe
                src={`https://www.youtube.com/embed/${m.youtubeId}?rel=0`}
                title={m.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <figcaption className="mt-2 text-xs text-stone-500">{m.title} · <a href={`https://www.youtube.com/watch?v=${m.youtubeId}`} target="_blank" rel="noopener noreferrer" className="underline">Watch on YouTube</a>{m.caption ? ` — ${m.caption}` : ''}</figcaption>
          </figure>
        );
      }
      return (
        <a
          href={m.href ?? '#'}
          target={m.href?.startsWith("#/") ? undefined : "_blank"}
          rel="noopener noreferrer"
          className="glass-card rounded-xl px-5 py-4 flex items-center gap-3 hover:bg-white/[0.07] transition-colors"
        >
          <Link2 className="h-4 w-4 text-amber-500 shrink-0" />
          <span className="text-sm text-stone-300">{m.title}{m.note ? ` — ${m.note}` : ''}</span>
        </a>
      );
    }
    default:
      return null;
  }
}

export function MemoirPage({ memoirId }: { memoirId: string }) {
  const { navigate } = useRouter();
  const memoir = memoirs.find((m) => m.id === memoirId);

  if (!memoir) {
    return (
      <div className="pt-32 pb-24 text-center text-stone-500">
        <p>Memoir not found.</p>
        <button onClick={() => navigate('/journey')} className="mt-4 text-amber-500 underline underline-offset-4">Return to My Bowie Journey</button>
      </div>
    );
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <article className="mx-auto max-w-3xl px-5 sm:px-8">
        <button onClick={() => navigate('/journey')} className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-amber-400 transition-colors mb-10">
          <ArrowLeft className="h-4 w-4" /> My Bowie Journey
        </button>

        <p className="kicker mb-4">{memoir.authorRole}</p>
        <h1 className="display-title text-4xl sm:text-5xl text-stone-100 leading-tight text-balance">{memoir.title}</h1>
        <p className="mt-3 font-display italic text-xl text-amber-400">{memoir.subtitle}</p>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-stone-500">By {memoir.author}</p>

        {!memoir.published && (
          <div className="mt-10 glass-card rounded-2xl p-8 text-center border-amber-500/30">
            <Lock className="h-6 w-6 text-amber-500 mx-auto mb-4" strokeWidth={1.5} />
            <p className="text-stone-300 italic leading-relaxed">{memoir.unpublishedNote}</p>

          </div>
        )}

        {memoir.published && memoir.blocks.length > 0 && (
          <div className="mt-12 space-y-6">
            {memoir.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
        )}



        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-xs text-stone-600 leading-relaxed">
            From the personal archive. Public editions may be lightly edited for spelling, dates and privacy. Personal interpretations are not claims of documented artistic intent. Publication of personal
            material requires the author’s confirmed permission.
          </p>
        </div>
      </article>
    </div>
  );
}
