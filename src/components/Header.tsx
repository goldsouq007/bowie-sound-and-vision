import { useEffect, useState } from 'react';
import { Menu, X, Disc3 } from 'lucide-react';
import { useRouter } from './Router';

const links: { to: string; label: string }[] = [
  { to: '/', label: 'Home' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/eras', label: 'Personas' },
  { to: '/discography', label: 'Discography' },
  { to: '/tours', label: 'Tours' },
  { to: '/films', label: 'Films' },
  { to: '/memories', label: 'Memories' },
  { to: '/favourites', label: 'Favourites' },
  { to: '/articles', label: 'Articles' },
  { to: '/media', label: 'Watch & Listen' },
  { to: '/quiz', label: 'Quiz' },
];

export function Header() {
  const { path, navigate } = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  const go = (to: string) => {
    navigate(to);
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0b0a08]/90 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          <button onClick={() => go('/')} className="flex items-center gap-3 group">
            <Disc3 className="h-6 w-6 text-amber-500 transition-transform duration-700 group-hover:rotate-180" strokeWidth={1.5} />
            <span className="font-display text-lg tracking-[0.18em] uppercase text-stone-100">
              Sound <span className="text-amber-500">&amp;</span> Vision
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <button
                key={l.to}
                onClick={() => go(l.to)}
                className={`px-3 py-2 text-[13px] tracking-wide transition-colors rounded-full ${
                  path === l.to
                    ? 'text-amber-400 bg-amber-500/10'
                    : 'text-stone-400 hover:text-stone-100 hover:bg-white/5'
                }`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <button
            className="lg:hidden p-2 text-stone-300"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-white/10 bg-[#0b0a08]/97 backdrop-blur-xl px-5 pb-6 pt-2 anim-fade-in">
          {links.map((l) => (
            <button
              key={l.to}
              onClick={() => go(l.to)}
              className={`block w-full text-left px-3 py-3 text-sm tracking-wide border-b border-white/5 transition-colors ${
                path === l.to ? 'text-amber-400' : 'text-stone-300'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
