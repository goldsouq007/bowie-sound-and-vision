import { Disc3 } from 'lucide-react';
import { useRouter } from './Router';

export function Footer() {
  const { navigate } = useRouter();
  return (
    <footer className="border-t border-white/10 bg-[#070605] mt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="max-w-sm">
            <div className="flex items-center gap-3 mb-4">
              <Disc3 className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              <span className="font-display text-lg tracking-[0.18em] uppercase text-stone-100">
                Sound <span className="text-amber-500">&amp;</span> Vision
              </span>
            </div>
            <p className="text-sm text-stone-500 leading-relaxed">
              An independent educational tribute documenting the career and artistry of David Bowie
              (1947–2016). Not affiliated with, or endorsed by, the Bowie estate or any rights
              holder. Music and video playback is provided through official YouTube embeds.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
            {[
              ['Explore', [['/', 'Home'], ['/timeline', 'Timeline'], ['/eras', 'Personas'], ['/discography', 'Discography']]],
              ['Archive', [['/tours', 'Tours'], ['/films', 'Films'], ['/interviews', 'Interviews'], ['/articles', 'Articles'], ['/writings', 'My Writings']]],
              ['Personal', [['/journey', 'My Story Through Bowie'], ['/writings', 'My Writings'], ['/favourites', 'Favourites'], ['/media', 'Watch & Listen'], ['/quiz', 'Quiz']]],
            ].map(([heading, items]) => (
              <div key={heading as string} className="mb-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-600 mb-3">{heading as string}</p>
                {(items as [string, string][]).map(([to, label]) => (
                  <button
                    key={to}
                    onClick={() => navigate(to)}
                    className="block py-1 text-stone-400 hover:text-amber-400 transition-colors"
                  >
                    {label}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-3 text-xs text-stone-600">
          <p>Built for fans, by fans. All media embedded under YouTube’s public player terms.</p>
          <p className="font-mono tracking-widest">1947 – ∞</p>
        </div>
      </div>
    </footer>
  );
}
