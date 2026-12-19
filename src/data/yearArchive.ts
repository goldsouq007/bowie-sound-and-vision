// Year-by-year personal archive (1985 → present).
// Personal reflections are deliberately left as placeholders until the author
// supplies their own writings — nothing here is fabricated.

export const LIFE_START_YEAR = 1985;

export interface YearNote {
  title: string;
  body: string[];
}

export const yearNotes: Partial<Record<number, YearNote>> = {};

// Post-2016 legacy notes: verified archival releases, documentaries and exhibitions only.
export const legacyNotes: Partial<Record<number, string[]>> = {
  2016: [
    '★ (Blackstar) reached number one in both the UK and the US following his death on 10 January 2016.',
    'The Lazarus musical continued its New York run, carrying his catalogue to the stage.',
  ],
  2017: ['The No Plan EP, drawn from the Blackstar sessions and the Lazarus musical, was released in February 2017.'],
  2018: ['The Never Let Me Down 2018 rework, produced by Mario McNulty, reimaged the 1987 album without its eighties production.'],
  2019: ['The Conversation Piece box set collected the 1968–69 demos and the Space Oddity sessions.'],
  2020: ['Ouvrez le Chien (Live 1995–96), documenting the Outside tour band, was released in the Brilliant Live Adventures series.'],
  2021: ['David Bowie 5. Brilliant Adventure (1992–2001) was released on 26 November 2021, including the first official release of Toy.'],
  2022: [
    'TOY:BOX received its standalone release on 7 January 2022, debuting at number five on the UK album chart.',
    'Moonage Daydream, Brett Morgen’s authorised documentary, premiered in 2022.',
    'Bowie 75 birthday events marked what would have been his 75th year.',
  ],
  2023: ['The fiftieth-anniversary reissue programme continued across the Ziggy and Aladdin Sane era recordings.'],
  2024: ['The posthumous reissue and exhibition programme continued, with the archive increasingly held at the V&A.'],
  2025: ['The David Bowie Centre opened at the V&A East Storehouse in London, giving the public access to the archive for the first time.'],
  2026: ['The archive continues to grow — this space awaits the year’s story.'],
};

// Which chapter of "My Bowie Journey" this year belongs to, for cross-linking.
const chapterMap: [number, number, string][] = [
  [1985, 1985, 'discovering'],
  [1987, 1987, 'concerts'],
  [1990, 1990, 'concerts'],
  [1995, 1995, 'concerts'],
  [2003, 2004, 'concerts'],
  [2005, 2005, 'fading'],
  [2006, 2006, 'plain-sight'],
  [2007, 2007, 'fading'],
  [2008, 2008, 'plain-sight'],
  [2009, 2009, 'fading'],
  [2010, 2010, 'plain-sight'],
  [2011, 2011, 'fading'],
  [2012, 2012, 'plain-sight'],
  [2013, 2013, 'return'],
  [2014, 2016, 'final-act'],
];

export function journeyChapterForYear(year: number): string | undefined {
  return chapterMap.find(([from, to]) => year >= from && year <= to)?.[2];
}

export function lifeYears(): number[] {
  const end = Math.max(2026, new Date().getFullYear());
  const years: number[] = [];
  for (let y = LIFE_START_YEAR; y <= end; y++) years.push(y);
  return years;
}

// True when the author has written (or will write) a personal entry for this year.
// Placeholder years return false; add entries to yearNotes to flip this automatically.
export function hasJourneyYear(year: number): boolean {
  return yearNotes[year] !== undefined;
}

// "1972–73" → [1972, 1973]; "1976" → [1976, 1976]; "2003–04" → [2003, 2004]
export function tourYearRange(years: string): [number, number] {
  const m = years.match(/(\d{4})(?:[–-](\d{2,4}))?/);
  if (!m) return [0, 0];
  const start = Number(m[1]);
  if (!m[2]) return [start, start];
  const raw = m[2];
  const end = raw.length <= 2 ? Number(`${Math.floor(start / 100)}${raw}`) : Number(raw);
  return [start, end];
}
