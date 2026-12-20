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
  "id": "where-are-we-now",
  "title": "Where Are We Now?",
  "subtitle": "The unstoppable march of time · 31 December 2022",
  "author": "The Elder Brother",
  "authorRole": "Edited from ten supplied drafts",
  "published": true,
  "blocks": [
    {
      "type": "paragraph",
      "text": "On 8 January 2013, the music video for Where Are We Now? was released without fanfare. I remember waking up to the headlines and my incredible excitement, especially since I had believed the rumours about his ill health and retirement. In fact, I googled “Is DB dead?” a few weeks before the song’s release."
    },
    {
      "type": "media",
      "media": {
        "kind": "video",
        "title": "Where Are We Now?",
        "youtubeId": "gzYmIw_uMKQ"
      }
    },
    {
      "type": "paragraph",
      "text": "The song’s emotive, introspective tone has always made me feel deeply sad and nostalgic, as it reminds me of the transience of life and the unstoppable march of time. Its poignancy has only grown with the passing of the years, as I try to understand where the last ten years have gone."
    },
    {
      "type": "paragraph",
      "text": "Every time I hear it, I feel a sense of loss and longing for the things I’ve loved and lost."
    },
    {
      "type": "paragraph",
      "text": "Looking back on Bowie’s final years, his reflections on mortality are almost unbearable to listen to, but they are also a testament to his incredible talent and dedication to his art."
    },
    {
      "type": "paragraph",
      "text": "His music has had a profound impact on my life, bringing me joy and comfort even in the face of loss."
    }
  ]
},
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
      'The exact date of the Maine Road show is unverified in the supplied material. The author confirms the 1990 Sound + Vision tour at Maine Road; exact concert date remains to be verified.',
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

// Editorial paraphrases of supplied recollections, not verbatim quotations.
export const recollections: Record<number, YearRecollection> = {
  "1985": {
    "elder": [
      "I remember hearing Dancing in the Street while walking home from GCSE tuition. Live Aid made Bowie seem incredibly cool."
    ]
  },
  "1986": {
    "elder": [
      "I liked Underground and Absolute Beginners."
    ]
  },
  "1987": {
    "elder": [
      "I bought my first Bowie album, Never Let Me Down, with money saved from my paper round, and began exploring his back catalogue.",
      "The reviews were mixed, but I loved the album, particularly Beat of Your Drum.",
      "Looking back, three songs seem personally prophetic. ’87 and Cry became associated with the loss of my father that year; Glass Spider with the loss of parental protection and security; and Zeros with shattered dreams and uncertainty about the future. I could not have anticipated these meanings when I first listened to the album."
    ]
  },
  "1988": {
    "elder": [
      "Low, Lodger and Hunky Dory were central to my listening. I watched the Glass Spider tour repeatedly. Aladdin Sane disappointed me in June."
    ]
  },
  "1989": {
    "elder": [
      "I loved the first Tin Machine album."
    ]
  },
  "1990": {
    "elder": [
      "My first Bowie concert was the Sound + Vision tour at Maine Road, Manchester."
    ]
  },
  "1991": {
    "elder": [
      "I saw Tin Machine live and particularly liked Baby Universal."
    ]
  },
  "1992": {
    "elder": [
      "Real Cool World did not appeal to me."
    ]
  },
  "1993": {
    "elder": [
      "I loved The Buddha of Suburbia but found Black Tie White Noise boring."
    ]
  },
  "1995": {
    "elder": [
      "Outside became the soundtrack to my time in Jersey."
    ]
  },
  "1996": {
    "elder": [
      "I saw Bowie on the Outside tour in Birmingham, my final Bowie concert."
    ]
  },
  "1997": {
    "elder": [
      "Earthling was my last major Bowie album purchase of that period, while working in Stoke."
    ]
  },
  "1998": {
    "elder": [
      "I gave away my music collection and largely stopped listening to Bowie."
    ]
  },
  "2013": {
    "elder": [
      "Where Are We Now? rekindled my interest. I enjoyed The Next Day, especially The Informer."
    ]
  },
  "2015": {
    "elder": [
      "Blackstar and Lazarus marked the beginning of the final chapter."
    ]
  },
  "2016": {
    "elder": [
      "I learned of Bowie’s death through a message from my sister on 11 January."
    ]
  },
  "2018": {
    "elder": [
      "My November retrospective traced the cycles of discovery, obsession, absence and rediscovery."
    ]
  },
  "2022": {
    "elder": [
      "I wrote about the approaching tenth anniversary of Where Are We Now? and the passage of time."
    ]
  },
  "2026": {
    "elder": [
      "I began assembling my personal Bowie archive."
    ]
  }
};

// Verified historical Bowie milestones relevant to the personal timeline.
// (Years before 1981 remain on the separate historical Timeline page.)
