import { PageHero, SectionTitle } from '@/components/PageSections';
import { memories } from '@/data/memories';
import { Quote } from 'lucide-react';

export function MemoriesPage() {
  return (
    <div>
      <PageHero
        kicker="In their words"
        title="Personal Memories"
        subtitle="Moments remembered by the people who were in the room — the schoolfriend, the producer, the wife, the band. Quoted and contextualised from published interviews."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <SectionTitle kicker="Testimony" title="Scenes from a life" />

        <div className="grid md:grid-cols-2 gap-6">
          {memories.map((m) => (
            <article key={m.id} className="glass-card rounded-2xl p-8 flex flex-col anim-fade-up hover:bg-white/[0.06] transition-colors">
              <Quote className="h-6 w-6 text-amber-600 mb-5" strokeWidth={1.5} />
              <h2 className="display-title text-2xl text-stone-100">{m.title}</h2>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                {m.dateLabel} · {m.source}
              </p>
              <blockquote className="mt-5 font-display italic text-lg text-stone-200 leading-relaxed border-l-2 border-amber-500/40 pl-5">
                “{m.quote}”
              </blockquote>
              <p className="mt-5 text-sm text-stone-400 leading-relaxed">{m.context}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
