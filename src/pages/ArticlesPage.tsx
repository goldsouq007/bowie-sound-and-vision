import { useState } from 'react';
import { PageHero } from '@/components/PageSections';
import { articles } from '@/data/articles';
import { ArrowLeft, Clock } from 'lucide-react';
import { useRouter } from '@/components/Router';

export function ArticlesPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const article = articles.find((a) => a.id === openId);

  if (article) {
    return (
      <div className="pt-28 sm:pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <button
            onClick={() => setOpenId(null)}
            className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-amber-400 transition-colors mb-10"
          >
            <ArrowLeft className="h-4 w-4" /> All articles
          </button>

          <article className="anim-fade-up">
            <p className="kicker mb-4">{article.category} · {article.date}</p>
            <h1 className="display-title text-4xl sm:text-5xl text-stone-100 leading-tight text-balance">{article.title}</h1>
            <p className="mt-4 flex items-center gap-2 text-xs text-stone-500">
              <Clock className="h-3.5 w-3.5" /> {article.readMinutes} min read
            </p>
            <p className="mt-8 font-display italic text-xl text-stone-300 leading-relaxed border-l-2 border-amber-500/40 pl-6">
              {article.excerpt}
            </p>
            <div className="mt-10 space-y-6">
              {article.body.map((p, i) => (
                <p key={i} className="text-[15px] sm:text-base text-stone-300 leading-[1.8]">
                  {p}
                </p>
              ))}
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        kicker="Reading room"
        title="Historical Articles"
        subtitle="Long-form essays and context pieces: how the reinventions worked, what happened in Berlin, and how to hear Blackstar as a goodbye."
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-24 grid md:grid-cols-2 gap-6">
        {articles.map((a, i) => (
          <button
            key={a.id}
            onClick={() => setOpenId(a.id)}
            className="group text-left glass-card rounded-2xl p-8 hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-500 anim-fade-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20">
                {a.category}
              </span>
              <span className="flex items-center gap-1.5 text-[11px] text-stone-500">
                <Clock className="h-3 w-3" /> {a.readMinutes} min
              </span>
            </div>
            <h2 className="display-title text-2xl text-stone-100 group-hover:text-amber-400 transition-colors leading-snug">
              {a.title}
            </h2>
            <p className="mt-2 font-mono text-[11px] tracking-widest text-stone-600">{a.date}</p>
            <p className="mt-4 text-sm text-stone-400 leading-relaxed">{a.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-amber-500">
              Read <ArrowLeft className="h-3.5 w-3.5 rotate-180 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
