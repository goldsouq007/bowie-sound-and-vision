import { useEffect, useState } from 'react';
import { Menu, X, Disc3 } from 'lucide-react';
import { useRouter } from './Router';

const links: { to: string; label: string }[] = [
  { to: '/', label: 'Home' },
  { to: '/life', label: 'My Life' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/eras', label: 'Personas' },
  { to: '/discography', label: 'Discography' },
  { to: '/tours', label: 'Tours' },
  { to: '/films', label: 'Films' },
  { to: '/journey', label: 'My Journey' },
  { to: '/exhibitions', label: 'Exhibitions' },
  { to: '/interviews', label: 'Interviews' },
  { to: '/favourites', label: 'Favourites' },
  { to: '/articles', label: 'Articles' },
  { to: '/media', label: 'Media' },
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
        <div className="flex h-20 items-center justify-between">
          <button onClick={() => go('/')} className="flex items-center gap-3 group">
            <Disc3 className="h-7 w-7 text-amber-400 transition-transform duration-700 group-hover:rotate-180" strokeWidth={1.5} />
            <span className="font-display whitespace-nowrap text-xl tracking-[0.18em] uppercase text-white">
              Sound <span className="text-amber-400">&amp;</span> Vision
            </span>
          </button>

          <nav className="hidden 2xl:flex items-center gap-0.5">
            {links.map((l) => (
              <button
                key={l.to}
                onClick={() => go(l.to)}
                className={`px-3 py-2.5 text-sm font-medium tracking-wide whitespace-nowrap transition-colors rounded-full ${
                  path === l.to
                    ? 'text-amber-300 bg-amber-500/15'
                    : 'text-stone-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <button
            className="hidden lg:flex 2xl:hidden items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-stone-300 hover:text-white rounded-full hover:bg-white/10"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            Menu
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <button
            className="lg:hidden p-2.5 text-white"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="2xl:hidden max-h-[75vh] overflow-y-auto border-t border-white/10 bg-[#0b0a08]/97 backdrop-blur-xl px-5 pb-6 pt-2 anim-fade-in">
          {links.map((l) => (
            <button
              key={l.to}
              onClick={() => go(l.to)}
              className={`block w-full text-left px-3 py-3.5 text-base font-medium tracking-wide border-b border-white/5 transition-colors ${
                path === l.to ? 'text-amber-300' : 'text-stone-200'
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
