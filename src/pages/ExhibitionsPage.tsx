// ============================================================
// THE EXHIBITIONS — your two supplied PDFs, held for publication.
//
// HOW TO PUBLISH AN EXHIBITION (needs one upload from you):
// 1. Export each PDF page as an image (JPG or PNG), e.g. page-01.jpg, page-02.jpg, …
// 2. Add the images to the project at public/exhibitions/<id>/ —
//    e.g. public/exhibitions/final-act-hidden-message/page-01.jpg
// 3. Fill in the `pages` array below with the image paths, in order.
// 4. When you are happy the material is cleared for display, set published: true.
//
// Nothing renders publicly until BOTH are true: images supplied AND published: true.
// ============================================================

import { PageHero } from '@/components/PageSections';
import { useRouter } from '@/components/Router';
import { ArrowRight, Lock, ImageIcon } from 'lucide-react';

export interface ExhibitionPage {
  /** Path under the Vite base, e.g. 'exhibitions/final-act/page-01.jpg' */
  src: string;
  caption?: string;
}

export interface Exhibition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  pageCount: number;
  pages: ExhibitionPage[];
  published: boolean;
  holdNote: string;
}

export const exhibitions: Exhibition[] = [
  {
    id: 'final-act-hidden-message',
    title: 'The Final Act — A Hidden Message',
    subtitle: 'Digital exhibition from the author’s illustrated essay',
    description:
      'The companion essay to “Hidden in Plain Sight”: the case that Bowie’s Blackstar was a deliberately constructed farewell, arranged as a gallery of pages.',
    pageCount: 12,
    pages: [], // ← add page-01.jpg … page-12.jpg paths here after export
    published: false,
    holdNote:
      'Awaiting page images and rights confirmation. The PDF itself cannot be read directly by the build; pages must be exported as images and uploaded.',
  },
  {
    id: 'final-act',
    title: 'The Final Act',
    subtitle: 'Digital exhibition from the author’s illustrated essay',
    description:
      'The full illustrated essay on Bowie’s final act — the clues, the albums, and the ten years since — arranged as a gallery of pages.',
    pageCount: 20,
    pages: [], // ← add page-01.jpg … page-20.jpg paths here after export
    published: false,
    holdNote:
      'Awaiting page images and rights confirmation. The PDF itself cannot be read directly by the build; pages must be exported as images and uploaded.',
  },
];

function ExhibitionCard({ ex }: { ex: Exhibition }) {
  const { navigate } = useRouter();

  if (ex.published && ex.pages.length > 0) {
    return (
      <button
        onClick={() => navigate(`/exhibitions/${ex.id}`)}
        className="group glass-card rounded-2xl p-7 text-left hover:bg-white/[0.07] hover:-translate-y-0.5 transition-all"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-600">{ex.subtitle}</p>
        <h2 className="display-title text-2xl text-stone-100 mt-2.5">{ex.title}</h2>
        <p className="mt-3 text-sm text-stone-400 leading-relaxed">{ex.description}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-500">
          {ex.pages.length} pages · Enter the exhibition
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </button>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-7 text-left border-dashed border-amber-500/25">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-stone-500">
        <Lock className="h-3.5 w-3.5" /> Not yet on display
      </div>
      <h2 className="display-title text-2xl text-stone-100 mt-2.5">{ex.title}</h2>
      <p className="mt-3 text-sm text-stone-400 leading-relaxed">{ex.description}</p>
      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500 flex items-center gap-2 mb-1.5">
          <ImageIcon className="h-3.5 w-3.5" /> Awaiting page images
        </p>
        <p className="text-[13px] text-stone-500 leading-relaxed">{ex.holdNote}</p>
      </div>
    </div>
  );
}

const otherExhibits: [string, string, string][] = [
  ['My Story Through Bowie', 'The consolidated chronological autobiography, 1981–2026.', '/journey'],
  ['Hidden in Plain Sight', 'The unexpected return and final creative years.', '/journey'],
  ['Two Brothers, Two Perspectives', 'Shared memories; the second memoir awaits permission.', '/bowie-years/presence-pressure-mortality'],
  ['The Bowie Ledger', 'Identity, interpretation and artistic influence.', '/ledger'],
  ['My Writings', 'The longer articles with their original writing dates.', '/writings'],
  ['The Personal Vault', 'A catalogue of memories and recordings; private originals are not hosted here.', '/media'],
];

export function ExhibitionsPage() {
  const { navigate } = useRouter();
  return (
    <div className="pb-24">
      <PageHero
        kicker="Personal museum"
        title="The exhibitions"
        subtitle="Gallery presentations of the author's illustrated essays, shown once page images are supplied and cleared."
      />
      <div className="mx-auto max-w-5xl px-5 sm:px-8 grid sm:grid-cols-2 gap-4">
        {exhibitions.map((ex) => (
          <ExhibitionCard key={ex.id} ex={ex} />
        ))}
      </div>

      <div className="mx-auto max-w-5xl px-5 sm:px-8 mt-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone-600 mb-4">Elsewhere in the archive</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {otherExhibits.map(([title, description, to]) => (
            <button
              key={title}
              onClick={() => navigate(to)}
              className="glass-card rounded-2xl p-7 text-left hover:border-amber-500/50 transition-colors"
            >
              <h2 className="display-title text-2xl text-stone-100">{title}</h2>
              <p className="mt-3 text-stone-400">{description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExhibitionViewer({ id }: { id: string }) {
  const ex = exhibitions.find((e) => e.id === id);

  if (!ex || !ex.published || ex.pages.length === 0) {
    return (
      <div className="pt-32 pb-24 text-center text-stone-500">
        <Lock className="h-6 w-6 mx-auto mb-4 text-amber-500" strokeWidth={1.5} />
        <p>This exhibition is not on display yet.</p>
        <ReturnHome />
      </div>
    );
  }

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 pt-28 sm:pt-32">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-600 mb-3">{ex.subtitle}</p>
        <h1 className="display-title text-4xl sm:text-5xl text-stone-100">{ex.title}</h1>
        <p className="mt-4 text-stone-400 leading-relaxed">{ex.description}</p>
      </div>
      <div className="mx-auto max-w-4xl px-5 sm:px-8 mt-10 space-y-8">
        {ex.pages.map((p, i) => (
          <figure key={i}>
            <img
              src={`${import.meta.env.BASE_URL}${p.src}`.replace(/(?<!:\/)\/\//g, '/')}
              alt={`${ex.title} — page ${i + 1}`}
              loading="lazy"
              className="w-full rounded-2xl border border-white/10"
            />
            {p.caption && <figcaption className="mt-2 text-xs text-stone-500">{p.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <div className="mx-auto max-w-4xl px-5 sm:px-8 mt-12 pt-8 border-t border-white/10">
        <p className="text-xs text-stone-600 leading-relaxed">
          Pages reproduced from the author’s own illustrated essay. Exhibition material is shown only after the author confirms the images are cleared for display.
        </p>
      </div>
    </div>
  );
}

function ReturnHome() {
  const { navigate } = useRouter();
  return (
    <button onClick={() => navigate('/exhibitions')} className="mt-4 text-amber-500 underline underline-offset-4">
      All exhibitions
    </button>
  );
}
