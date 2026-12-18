import type { ReactNode } from 'react';

export function PageHero({
  kicker,
  title,
  subtitle,
  children,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden noise-overlay pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(212,175,106,0.14), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="kicker mb-4 anim-fade-up">{kicker}</p>
        <h1 className="display-title text-4xl sm:text-6xl lg:text-7xl text-stone-100 leading-[1.05] anim-fade-up" style={{ animationDelay: '80ms' }}>
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-stone-400 leading-relaxed anim-fade-up" style={{ animationDelay: '160ms' }}>
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

export function SectionTitle({ kicker, title, note }: { kicker: string; title: string; note?: string }) {
  return (
    <div className="mb-10">
      <p className="kicker mb-3">{kicker}</p>
      <h2 className="display-title text-3xl sm:text-4xl text-stone-100 leading-tight text-balance">{title}</h2>
      {note && <p className="mt-3 text-stone-400 max-w-2xl">{note}</p>}
    </div>
  );
}
