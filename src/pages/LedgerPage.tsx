import { PageHero } from '@/components/PageSections';
import { BookOpen, Scale, Sparkles, Users, Music, Compass, Brain } from 'lucide-react';

// The Bowie Ledger — philosophical, spiritual and ethical reflections.
// Each entry keeps a strict separation between personal interpretation
// (this column) and documented historical fact (linked pages).
// Reflections await the brothers’ writings; themes are scaffolded here.

const themes = [
  { id: 'mortality', label: 'Mortality and ageing', icon: Scale },
  { id: 'identity', label: 'Identity and reinvention', icon: Brain },
  { id: 'brotherhood', label: 'Brotherhood and shared experiences', icon: Users },
  { id: 'endurance', label: 'Music, endurance and aspiration', icon: Music },
  { id: 'faith', label: 'Faith and moral accountability', icon: Sparkles },
  { id: 'influence', label: 'Artistic influence and responsibility', icon: Compass },
  { id: 'genius', label: 'Genius and human complexity', icon: BookOpen },
];

// Placeholder entries awaiting authentic writings. Text below is scaffolding,
// not published content.
const entries: Record<string, { author?: string; published: boolean; text?: string[] }> = {
  mortality: { published: false },
  identity: { published: false },
  brotherhood: { published: false },
  endurance: { published: false },
  faith: { published: false },
  influence: { published: false },
  genius: { published: false },
};

export function LedgerPage() {
  return (
    <div>
      <PageHero
        kicker="The Bowie Ledger"
        title="Reflections &amp; Beliefs"
        subtitle="A philosophical companion to the personal archive: what Bowie’s life and work raise about mortality, identity, faith, brotherhood and the responsibilities of genius. Personal interpretation is always kept distinct from documented fact."
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8 pb-24 space-y-4">
        {themes.map(({ id, label, icon: Icon }) => {
          const entry = entries[id];
          return (
            <section key={id} className="glass-card rounded-2xl p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-full border border-amber-500/30 bg-amber-500/10 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
                </span>
                <h2 className="display-title text-xl sm:text-2xl text-stone-100">{label}</h2>
              </div>
              {entry?.published && entry.text ? (
                <div className="space-y-4">
                  {entry.text.map((p, i) => (
                    <p key={i} className="text-[15px] text-stone-300 leading-[1.8]">{p}</p>
                  ))}
                  {entry.author && <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone-500">— {entry.author}</p>}
                </div>
              ) : (
                <p className="text-sm text-stone-500 italic">
                  Awaiting the brothers’ reflections on this theme. Entries will appear here only
                  once written and approved — nothing is composed on their behalf.
                </p>
              )}
            </section>
          );
        })}

        <p className="pt-4 text-xs text-stone-600 leading-relaxed">
          The Ledger separates interpretation from evidence: whenever a reflection touches on the
          historical record — an album, an interview, a dated event — it links to the archive page
          where that fact is documented and sourced. Opinions live here; facts live in the archive.
        </p>
      </div>
    </div>
  );
}
