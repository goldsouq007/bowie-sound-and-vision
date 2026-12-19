import { useState } from 'react';
import { memoirs, type MemoirBlock } from '@/data/brothers';
import { useRouter } from '@/components/Router';
import { ArrowLeft, Play, Lock, AlertTriangle, Link2 } from 'lucide-react';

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
            <figcaption className="mt-2 text-xs text-stone-500">Official embed · {m.title}{m.caption ? ` — ${m.caption}` : ''}</figcaption>
          </figure>
        );
      }
      return (
        <a
          href={m.href ?? '#'}
          target="_blank"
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
  const [reviewMode, setReviewMode] = useState(false);

  if (!memoir) {
    return (
      <div className="pt-32 pb-24 text-center text-stone-500">
        <p>Memoir not found.</p>
        <button onClick={() => navigate('/')} className="mt-4 text-amber-500 underline underline-offset-4">Return home</button>
      </div>
    );
  }

  const publishedBlocks = memoir.published
    ? memoir.blocks
    : memoir.blocks.filter((b) => b.type !== 'flag' || reviewMode);

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <article className="mx-auto max-w-3xl px-5 sm:px-8">
        <button onClick={() => navigate('/')} className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-amber-400 transition-colors mb-10">
          <ArrowLeft className="h-4 w-4" /> Home
        </button>

        <p className="kicker mb-4">{memoir.authorRole}</p>
        <h1 className="display-title text-4xl sm:text-5xl text-stone-100 leading-tight text-balance">{memoir.title}</h1>
        <p className="mt-3 font-display italic text-xl text-amber-400">{memoir.subtitle}</p>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-stone-500">By {memoir.author}</p>

        {!memoir.published && (
          <div className="mt-10 glass-card rounded-2xl p-8 text-center border-amber-500/30">
            <Lock className="h-6 w-6 text-amber-500 mx-auto mb-4" strokeWidth={1.5} />
            <p className="text-stone-300 italic leading-relaxed">{memoir.unpublishedNote}</p>
            {memoir.blocks.length > 0 && (
              <button
                onClick={() => setReviewMode(!reviewMode)}
                className="mt-6 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-500 border border-amber-500/30 rounded-full px-5 py-2.5 hover:bg-amber-500/10 transition-colors"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                {reviewMode ? 'Hide draft (review mode)' : 'Review draft privately'}
              </button>
            )}
          </div>
        )}

        {memoir.published && memoir.blocks.length > 0 && (
          <div className="mt-12 space-y-6">
            {memoir.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
        )}

        {memoir.blocks.some((b) => b.type === 'flag') && reviewMode && (
          <div className="mt-12 rounded-2xl border border-red-500/30 bg-red-500/[0.06] p-6 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-red-400 flex items-center gap-2">
              <AlertTriangle className="h-3.5 w-3.5" /> Editorial review queue
            </p>
            {memoir.blocks
              .filter((b) => b.type === 'flag')
              .map((b, i) => (
                <p key={i} className="text-sm text-red-200/80 leading-relaxed">{b.text}</p>
              ))}
          </div>
        )}

        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-xs text-stone-600 leading-relaxed">
            From the personal archive. Original writings are preserved verbatim from the authors’
            manuscripts; multimedia is embedded from official sources only. Publication of personal
            material requires the author’s confirmed permission.
          </p>
        </div>
      </article>
    </div>
  );
}
