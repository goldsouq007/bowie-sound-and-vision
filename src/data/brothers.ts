// ============================================================
// THE PERSONAL ARCHIVE — authentic writings only.
//
// Rules enforced by this file's structure:
// 1. `published: false` hides content from the site entirely.
// 2. Nothing in this file may be invented; empty = awaiting the author.
// 3. `flag` entries mark factual/date discrepancies and lyric quotations
//    for editorial review BEFORE publication. They are not rendered
//    publicly; they exist so reviewers can find them.
// 4. Manuscript source text (originals) is kept in `manuscripts/` —
//    display versions live here, derived, not edited.
// ============================================================

export interface MemoirMedia {
  kind: 'video' | 'album' | 'link';
  title: string;
  /** YouTube ID for authorised videos; leave out if uncertain */
  youtubeId?: string;
  note?: string;
  /** Link out only — used when no verified embed exists */
  href?: string;
  caption?: string;
}

export interface MemoirBlock {
  type: 'heading' | 'paragraph' | 'media' | 'pullquote' | 'flag';
  text?: string;
  media?: MemoirMedia;
  /** editorial review note — rendered only in review mode, never publicly */
  flagReason?: string;
}

export interface Memoir {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  published: boolean;
  /** sensitive passages held back pending approval */
  unpublishedNote?: string;
  blocks: MemoirBlock[];
}

export const memoirs: Memoir[] = [
  {
    id: 'hidden-in-plain-sight',
    title: 'Hidden in Plain Sight',
    subtitle: 'My Journey with David Bowie',
    author: 'The Elder Brother',
    authorRole: 'Personal memoir',
    published: false, // awaiting the authentic manuscript — placeholder until it arrives
    unpublishedNote:
      'Awaiting the author’s original text. Nothing is written here until the authentic manuscript is supplied.',
    blocks: [],
  },
  {
    id: 'presence-pressure-mortality',
    title: 'Presence, Pressure and Mortality',
    subtitle: 'My Brother’s Reflection',
    author: 'The Younger Brother',
    authorRole: 'Personal memoir',
    published: false, // held back until the brother’s permission is confirmed
    unpublishedNote:
      'This reflection is not published until the brother’s explicit permission is confirmed. Sensitive personal passages will be reviewed before any release.',
    blocks: [],
  },
];

// Editorial review queue — factual discrepancies and lyric quotations
// detected in supplied drafts. Never rendered on the public site.
export interface ReviewFlag {
  id: string;
  type: 'date' | 'fact' | 'lyric' | 'copyright';
  location: string;
  detail: string;
  resolved: boolean;
}

export const reviewFlags: ReviewFlag[] = [
  {
    id: 'maine-road-date',
    type: 'date',
    location: 'Maine Road concert (shared experience)',
    detail:
      'The exact date of the Maine Road show is unverified in the supplied material. Bowie played Manchester venues in the eighties; confirm date and year against the Serious Moonlight (1983) or Glass Spider (1987) itineraries before publishing.',
    resolved: false,
  },
  {
    id: 'under-pressure-lyric',
    type: 'lyric',
    location: 'Under Pressure (1981) memoir passage',
    detail:
      'Draft contains lines from the song’s lyrics. Quoting lyrics requires permission from the copyright holders — paraphrase or seek clearance before publication.',
    resolved: false,
  },
  {
    id: 'elvis-black-star-relation',
    type: 'fact',
    location: 'Elvis Presley’s Black Star reference',
    detail:
      'Presley recorded "Black Star" (1960, for the film Flaming Star, unreleased until later compilations). Verify the exact recording year and the claimed connection to Bowie’s Blackstar — the resemblance is widely discussed but the influence claim needs a sourced citation.',
    resolved: false,
  },
];

// Year-by-year recollections, 1981 → present.
// `elder` and `younger` are the two brothers’ individual tracks;
// `shared` is what they experienced together. All placeholders until
// the authentic texts arrive (expected with the ChatGPT data export).
export interface YearRecollection {
  elder?: string[];
  younger?: string[];
  shared?: string[];
}

export const recollections: Record<number, YearRecollection> = {};

// Verified historical Bowie milestones relevant to the personal timeline.
// (Years before 1981 remain on the separate historical Timeline page.)
