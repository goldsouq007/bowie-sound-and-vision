// ============================================================
// MY STORY THROUGH BOWIE — authentic writings, verbatim.
//
// Sourced from the author's edited content package (edited website
// preview, 20 December 2026; edited from ten supplied drafts).
// Wording is preserved as supplied: nothing added, nothing rewritten.
// Video labels are retained from the package; URLs were not supplied,
// so embeds appear ONLY where a verified official video ID already
// exists in this archive (src/data/media.ts). Everything else is a
// labelled chip pending a verified link.
//
// The brother's essay was NOT recovered and remains unpublished;
// see src/data/brothers.ts.
// ============================================================

export interface StoryMedia {
  label: string;
  /** Reused only from verified entries in src/data/media.ts */
  youtubeId?: string;
  /** Internal archive link (e.g. /discography, /tours) */
  to?: string;
  /** Label-only media: no verified link supplied yet */
  pending?: boolean;
  /** Link resolves on the separate personal memoir site (URL not supplied here) */
  memoirSite?: boolean;
}

export interface StoryPeriod {
  id: string;
  years: string;
  from: number;
  to: number;
  title: string;
  sourceNote?: string;
  paragraphs: string[];
  media: StoryMedia[];
  /** Verification notes carried from the content package — shown as review flags */
  flags?: string[];
}

export interface Writing {
  id: string;
  title: string;
  subtitle?: string;
  originalDate: string;
  source?: string;
  paragraphs: string[];
  notes?: string[];
  media: StoryMedia[];
  flags?: string[];
  /** Ordered follow-up entries (e.g. performance notes) */
  listing?: { heading: string; items: string[] }[];
}

// ------------------------------------------------------------
// The chronological story, 1981 → 2026
// ------------------------------------------------------------
export const storyPeriods: StoryPeriod[] = [
  {
    id: 'discovering',
    years: '1981–1985',
    from: 1981,
    to: 1985,
    title: 'Discovering Bowie',
    sourceNote: 'From “Hidden in Plain Sight — My journey with David Bowie, 1981–2026”',
    paragraphs: [
      'My interest in Bowie started in the early 80s with “Under Pressure” (1981), “Cat People” (1982), “Let’s Dance” (1983), and “Blue Jean” (1984), and then really took hold around Live Aid in July 1985. He just looked cool. Even “Dancing in the Street” with Jagger, which was pretty ridiculous, somehow worked because Bowie could carry it.',
    ],
    media: [
      { label: 'Under Pressure · Queen and David Bowie', youtubeId: 'a01QQZyl-_I' },
      { label: 'Cat People (Putting Out Fire)', pending: true },
      { label: 'Let’s Dance · 1983', youtubeId: 'B2HW8R8m68s' },
      { label: 'Blue Jean', pending: true },
      { label: 'Heroes — Live Aid, 1985', pending: true },
      { label: 'Dancing in the Street — Bowie and Jagger', pending: true },
    ],
  },
  {
    id: 'obsession',
    years: '1985–1989',
    from: 1985,
    to: 1989,
    title: 'Discovery and obsession',
    sourceNote: 'From “The Bowie Years — Obsession, absence and rediscovery” (6 November 2018)',
    paragraphs: [
      'I first became interested in DB in 1985 with the DIC single, I remember hearing walking back from tuition for my GCSE. I thought Bowie was cool. I thought Underground and Absolute Beginners in 1986 were cool. I bought my first Bowie album in 1987. My Hunky Dory, Low and Lodger phase was 1987 until 1988. In 1989 Tin Machine was released which I loved.',
      'I guess by 1989 I had probably listened to the lot. I remember getting into Cure, LR, VU and Bruce, Simple Minds and the Police.',
    ],
    media: [
      { label: 'Underground (1986)', pending: true },
      { label: 'Absolute Beginners (1986)', youtubeId: '866irDd28Ec' },
      { label: '1987 · The first album', to: '/discography' },
      { label: '1989 · Tin Machine', to: '/discography' },
    ],
  },
  {
    id: 'concert-years',
    years: '1990–1997',
    from: 1990,
    to: 1997,
    title: 'The concert years',
    sourceNote: 'From “The Bowie Years” (6 November 2018)',
    paragraphs: [
      'Real Cool World was shite in 1992. Loved Buddha of Suburbia in 1993 and Baby Universal in 1991. BTWN boring in 1993. Loved Outside in 1995 September — soundtrack to my time in Jersey.',
      'Interesting I was bored with Bowie and listening to NIN FDTHDS and then he releases Outside.',
      'In 1996 saw him on the Outside tour. Last time I saw him live. Others were in 1990 Sound and Vision in Manchester and 1991 TM2.',
      'In 1997 released Earthling — my last great Bowie album whilst working at Stoke.',
    ],
    media: [
      { label: 'Tin Machine · Baby Universal', pending: true },
      { label: '1995 · Outside', to: '/discography' },
      { label: '1990 · Sound + Vision', to: '/tours' },
      { label: '1991 · Tin Machine', to: '/tours' },
      { label: '1996 · Birmingham — Outside', to: '/tours' },
      { label: 'Little Wonder · Earthling', pending: true },
      { label: '1997 · Earthling', to: '/discography' },
    ],
  },
  {
    id: 'absence',
    years: '1998–2019',
    from: 1998,
    to: 2012,
    title: 'Absence and rebirth',
    sourceNote: 'From “The Bowie Years” and “Hidden in Plain Sight”',
    paragraphs: [
      'By the late 90s my interest faded. “Earthling” (1997) was the last album I bought. After that, “Hours” (1999), “Heathen” (2002), and “Reality” (2003) passed me by.',
      'Reverted to faith in 1998 and gave all my music shit away. Did not listen to him at all until 2013, although I had occasionally listened to Days and Rebel Never Gonna Get Old. 2013 started a rebirth and I quite liked the ND. Loved The Informer.',
      'So in January 2019 it would be 6 years until he released Where Are We Now... wow — 6 years gone so fast... So in January 2019, I don’t listen so much... again.',
      'Interesting 6 year life spans...',
    ],
    media: [
      { label: 'The Informer', pending: true },
      { label: 'Where Are We Now?', youtubeId: 'gzYmIw_uMKQ' },
      { label: 'Days · Reality', pending: true },
    ],
  },
  {
    id: 'plain-sight',
    years: '2004–2012',
    from: 2004,
    to: 2012,
    title: 'Hiding in plain sight',
    sourceNote: 'From “Hidden in Plain Sight”',
    paragraphs: [
      'When the Reality tour abruptly ended after his heart attack in 2004, I was surprised, as he looked so well at the time. I assumed he would return sometime in the future, but it became increasingly apparent that he had retired. There were occasional signs of life, with live appearances with Arcade Fire and Pink Floyd, the hilarious “Little Fat Man” with Ricky Gervais, the brilliant acting role in The Prestige, and a curated collection, iSelect, in 2008.',
      'Around 2012, I started listening to “Days” from “Reality”. I quite liked it. Around then, with rumours circulating about ill health and him possibly dying, I remember Googling whether he was still alive.',
    ],
    media: [
      { label: 'Wake Up · Bowie and Arcade Fire, 2005', pending: true },
      { label: 'Comfortably Numb · David Gilmour and Bowie, 2006', pending: true },
      { label: 'Read my final performances retrospective', to: '/writings/final-performances' },
      { label: 'Days · Reality (2003)', pending: true },
    ],
    flags: [
      'The original reflection associates this track with Heathen; Days is on Reality.',
    ],
  },
  {
    id: 'return',
    years: '2013',
    from: 2013,
    to: 2013,
    title: 'The unexpected return',
    sourceNote: 'From “Hidden in Plain Sight” and “Where Are We Now?” (31 December 2022)',
    paragraphs: [
      'That’s why Where Are We Now? appearing in January 2013 was such a shock. It was released at midnight without any fanfare, and I remember waking up the next day to the headlines genuinely taken aback. I had believed he was seriously ill.',
      '2013 then turned out to be a busy year. The Next Day was released in March, the David Bowie Is exhibition opened at the Victoria and Albert Museum, new versions of “Let’s Dance” and “Sound + Vision” appeared, and Chris Hadfield’s “Space Oddity” was broadcast from the ISS in May. All of this happened without interviews or public appearances. It felt like he was hiding in plain sight. In retrospect, any Bowiephile could probably have predicted a comeback in 2013, as years ending in a “3” were often associated with busy periods.',
      'When the “Valentine’s Day” video came out in 2013, with him alone and playing guitar, he looked in rude health. Nothing suggested anything was untoward.',
    ],
    media: [
      { label: 'Where Are We Now?', youtubeId: 'gzYmIw_uMKQ' },
      { label: 'The Next Day · 2013', to: '/discography' },
      { label: 'Read the tenth-anniversary reflection', memoirSite: true },
      { label: 'Valentine’s Day — official release announcement', pending: true },
      { label: 'Valentine’s Day', pending: true },
    ],
  },
  {
    id: 'clues',
    years: '2014–2015',
    from: 2014,
    to: 2015,
    title: 'Searching for clues',
    sourceNote: 'From “Hidden in Plain Sight”',
    paragraphs: [
      '“Sue (Or in a Season of Crime)” came out in November 2014. The clinic and X ray filled lyrics made me wonder if there had been some kind of cancer scare, but it didn’t sit easily with how well he looked earlier that year.',
      'I first heard Blackstar in November 2015, used as the opening theme for The Last Panthers. At the time, I couldn’t discern an obvious link between the song and the series. However, having recently rewatched The Last Panthers, it is easier to see that they exist in the same moral universe, a desensitised, dehumanised world, stripped of any pretence of caring, where suffering has no meaning and life goes on regardless. A bit like the world we are currently living in.',
      'In December 2015, I heard “Lazarus” from the stage musical that had just premiered in New York. It hit hard at the time.',
    ],
    media: [
      { label: 'Sue (Or in a Season of Crime)', pending: true },
      { label: 'Blackstar — official video', youtubeId: 'kszLwBaC4Sw' },
      { label: 'Lazarus — official video', youtubeId: 'y-JqH1R_YzM' },
    ],
  },
  {
    id: 'final-act',
    years: 'January 2016',
    from: 2016,
    to: 2016,
    title: 'The final act',
    sourceNote: 'From “Hidden in Plain Sight”',
    paragraphs: [
      'Blackstar was released on his birthday, 8 January 2016, when he turned 69. Even the photos released that day made him look well.',
      'For the two days after it came out, I listened to the album on repeat. It felt poignant and reflective, and very much like a final statement. The themes were clear enough, mortality, illness, ageing, withdrawal, identity, reckoning, and letting go.',
      'Two days later, on Sunday 10 January 2016, he died, aged 69.',
      'When the news broke on the morning of 11 January, it came as a shock. I woke up to a WhatsApp message from my sister telling me Bowie had died. It felt sudden and brutal. I had been looking for clues of his ill health, and in each photo released he looked well. And then, almost immediately, everything made sense. The opening of the Blackstar video shows a motionless astronaut and a floating skeleton. Major Tom drifting away out in space one last time.',
      'After his death, as the album was dissected and decoded, I learnt about the lesser known Elvis song “Blackstar”. At first, it seemed like Bowie being clever again, given that he shared a birthday with Elvis.',
      'To me, the contrast between the two songs suggested a deliberate connection. At that point it became obvious what Blackstar was. Not a late flourish. A death requiem, carefully thought through and deliberately constructed.',
      'It was all there. Hidden in plain sight. Typical Bowie genius.',
      'People used to say almost everything Bowie released was his best work since Scary Monsters. This time, it actually was.',
    ],
    media: [{ label: 'Blackstar — official album and artwork', to: '/discography' }],
    flags: [
      'The Elvis “Black Star” connection is the author’s personal interpretation; the precise recording details of the Presley track should be verified against a sourced citation before framing it as fact.',
    ],
  },
  {
    id: 'ten-years-on',
    years: '2026',
    from: 2026,
    to: 2026,
    title: 'Ten years on',
    sourceNote: 'From “Hidden in Plain Sight” · Original recollections · selected edited excerpts',
    paragraphs: ['Ten years on, the world feels a little emptier without Bowie.'],
    media: [],
  },
];

export function storyPeriodForYear(year: number): StoryPeriod | undefined {
  return storyPeriods.find((p) => year >= p.from && year <= p.to);
}

// ------------------------------------------------------------
// Per-year recollections — short verbatim excerpts integrated into
// the year pages, each pointing back to the full story period.
// ------------------------------------------------------------
export const recollections: Record<number, string[]> = {
  1981: ['My interest in Bowie started in the early 80s with “Under Pressure” (1981)…'],
  1982: ['…“Cat People” (1982)…'],
  1983: ['…“Let’s Dance” (1983)…'],
  1984: ['…and “Blue Jean” (1984)…'],
  1985: [
    '…and then really took hold around Live Aid in July 1985. He just looked cool. Even “Dancing in the Street” with Jagger, which was pretty ridiculous, somehow worked because Bowie could carry it.',
    'I first became interested in DB in 1985 with the DIC single, I remember hearing walking back from tuition for my GCSE. I thought Bowie was cool.',
  ],
  1986: ['I thought Underground and Absolute Beginners in 1986 were cool.'],
  1987: ['I bought my first Bowie album in 1987.'],
  1988: ['My Hunky Dory, Low and Lodger phase was 1987 until 1988.'],
  1989: [
    'In 1989 Tin Machine was released which I loved.',
    'I guess by 1989 I had probably listened to the lot. I remember getting into Cure, LR, VU and Bruce, Simple Minds and the Police.',
  ],
  1990: ['Others were in 1990 Sound and Vision in Manchester.'],
  1991: ['Loved… Baby Universal in 1991. Others were in… 1991 TM2.'],
  1992: ['Real Cool World was shite in 1992.'],
  1993: ['Loved Buddha of Suburbia in 1993… BTWN boring in 1993.'],
  1994: [
    'As a long time Bowiephile, I was increasingly bored with Bowie recent output, although I did think that the first Tin Machine album and "The Buddha of Suburbia" were pretty good. However, the recent "Black Tie White Noise" was disappointing…',
  ],
  1995: [
    'Loved Outside in 1995 September — soundtrack to my time in Jersey.',
    'Interestingly, in 1995, Bowie released the outstanding "Outside" album and then went on tour with NIN, singing an amazing version of "Hurt."',
  ],
  1996: ['In 1996 saw him on the Outside tour. Last time I saw him live.'],
  1997: [
    'In 1997 released Earthling — my last great Bowie album whilst working at Stoke.',
    'By the late 90s my interest faded. “Earthling” (1997) was the last album I bought.',
  ],
  1998: ['Reverted to faith in 1998 and gave all my music shit away. Did not listen to him at all until 2013…'],
  1999: ['After that, “Hours” (1999)… passed me by.'],
  2002: ['…“Heathen” (2002)… passed me by.'],
  2003: ['…“Reality” (2003) passed me by.'],
  2004: ['When the Reality tour abruptly ended after his heart attack in 2004, I was surprised, as he looked so well at the time.'],
  2005: [
    'There were occasional signs of life, with live appearances with Arcade Fire…',
    'September 2005: Bowie joined Arcade Fire on stage at the Fashion Rocks event in New York, performing "Wake Up" and "Five Years" & "Life on Mars?"',
  ],
  2006: [
    '…the hilarious "Little Fat Man" with Ricky Gervais, the brilliant acting role in The Prestige…',
    'David Bowie\'s performance of "Arnold Layne" with David Gilmour as a tribute to Syd Barrett took place on May 29, 2006, at the Royal Albert Hall in London.',
  ],
  2007: [
    'David Bowie\'s last-ever live performance took place in May 2007 at New York\'s Madison Square Garden, where he sang the tongue-in-cheek tune “Little Fat Man” while introducing comedian Ricky Gervais.',
  ],
  2008: ['…and a curated collection, iSelect, in 2008.'],
  2012: [
    'Around 2012, I started listening to “Days” from “Reality”. I quite liked it. Around then, with rumours circulating about ill health and him possibly dying, I remember Googling whether he was still alive.',
  ],
  2013: [
    'That’s why Where Are We Now? appearing in January 2013 was such a shock. It was released at midnight without any fanfare… I had believed he was seriously ill.',
    '2013 started a rebirth and I quite liked the ND. Loved The Informer.',
  ],
  2014: [
    '“Sue (Or in a Season of Crime)” came out in November 2014. The clinic and X ray filled lyrics made me wonder if there had been some kind of cancer scare, but it didn’t sit easily with how well he looked earlier that year.',
  ],
  2015: [
    'I first heard Blackstar in November 2015, used as the opening theme for The Last Panthers.',
    'In December 2015, I heard “Lazarus” from the stage musical that had just premiered in New York. It hit hard at the time.',
  ],
  2016: [
    'For the two days after it came out, I listened to the album on repeat. It felt poignant and reflective, and very much like a final statement.',
    'When the news broke on the morning of 11 January, it came as a shock. I woke up to a WhatsApp message from my sister telling me Bowie had died. It felt sudden and brutal.',
  ],
  2017: [
    'After his death, as the album was dissected and decoded, I learnt about the lesser known Elvis song “Blackstar”.',
  ],
  2019: [
    'So in January 2019 it would be 6 years until he released Where Are We Now... wow — 6 years gone so fast... So in January 2019, I don’t listen so much... again.',
    'Interesting 6 year life spans...',
  ],
  2020: [
    'Also surprised that "Everyday is exactly the same" is not included in their 20 greatest songs - it was my theme of the pandemic !!',
  ],
  2021: [
    'Always thought this was one of Bowie’s hidden gems!!',
  ],
  2022: [
    'Its poignancy has only grown with the passing of the years, as I try to understand where the last ten years have gone.',
    'Highly recommended to watch Imo (Amazon P), and the issues are increasingly pertinent today.',
    'I thought it was pretty cool that each episode was named after a Bowie song.',
  ],
  2024: [
    'It\'s pretty remarkable that March 8th marked the 30th anniversary of Nine Inch Nails\' "The Downward Spiral." album.',
  ],
  2026: ['Ten years on, the world feels a little emptier without Bowie.'],
};

// ------------------------------------------------------------
// MY WRITINGS — the longer articles, with their original writing dates
// ------------------------------------------------------------
export const writings: Writing[] = [
  {
    id: 'where-are-we-now',
    title: 'Where Are We Now?',
    subtitle: 'The unstoppable march of time',
    originalDate: '31 December 2022',
    source: 'Personal memoir · edited public edition',
    paragraphs: [
      'On 8 January 2013, the music video for Where Are We Now? was released without fanfare. I remember waking up to the headlines and my incredible excitement, especially since I had believed the rumours about his ill health and retirement. In fact, I googled “Is DB dead?” a few weeks before the song’s release.',
      'The song’s emotive, introspective tone has always made me feel deeply sad and nostalgic, as it reminds me of the transience of life and the unstoppable march of time. Its poignancy has only grown with the passing of the years, as I try to understand where the last ten years have gone.',
      'Every time I hear it, I feel a sense of loss and longing for the things I’ve loved and lost.',
      'Looking back on Bowie’s final years, his reflections on mortality are almost unbearable to listen to, but they are also a testament to his incredible talent and dedication to his art.',
      'His music has had a profound impact on my life, bringing me joy and comfort even in the face of loss.',
      'David Bowie, rest in peace. Your music and memory will live on in perpetuity, inspiring and moving people for generations to come.',
    ],
    media: [{ label: 'Where Are We Now?', youtubeId: 'gzYmIw_uMKQ' }],
  },
  {
    id: 'the-bowie-years',
    title: 'The Bowie Years',
    subtitle: 'Obsession, absence and rediscovery',
    originalDate: '6 November 2018',
    source: 'Original recollections · selected edited excerpts',
    paragraphs: [
      'I first became interested in DB in 1985 with the DIC single, I remember hearing walking back from tuition for my GCSE. I thought Bowie was cool. I thought Underground and Absolute Beginners in 1986 were cool. I bought my first Bowie album in 1987. My Hunky Dory, Low and Lodger phase was 1987 until 1988. In 1989 Tin Machine was released which I loved.',
      'I guess by 1989 I had probably listened to the lot. I remember getting into Cure, LR, VU and Bruce, Simple Minds and the Police.',
      'Real Cool World was shite in 1992. Loved Buddha of Suburbia in 1993 and Baby Universal in 1991. BTWN boring in 1993. Loved Outside in 1995 September — soundtrack to my time in Jersey.',
      'Interesting I was bored with Bowie and listening to NIN FDTHDS and then he releases Outside.',
      'In 1996 saw him on the Outside tour. Last time I saw him live. Others were in 1990 Sound and Vision in Manchester and 1991 TM2.',
      'In 1997 released Earthling — my last great Bowie album whilst working at Stoke.',
      'Reverted to faith in 1998 and gave all my music shit away. Did not listen to him at all until 2013, although I had occasionally listened to Days and Rebel Never Gonna Get Old. 2013 started a rebirth and I quite liked the ND. Loved The Informer.',
      'So in January 2019 it would be 6 years until he released Where Are We Now... wow — 6 years gone so fast... So in January 2019, I don’t listen so much... again.',
      'Interesting 6 year life spans...',
    ],
    media: [
      { label: 'Underground (1986)', pending: true },
      { label: 'Absolute Beginners (1986)', youtubeId: '866irDd28Ec' },
      { label: 'Tin Machine · Baby Universal', pending: true },
      { label: 'The Informer', pending: true },
      { label: 'Where Are We Now?', youtubeId: 'gzYmIw_uMKQ' },
    ],
  },
  {
    id: 'downward-spiral',
    title: 'The Downward Spiral — 30 Years On!',
    originalDate: '2024',
    source: 'My writings · Doctors.net',
    paragraphs: [
      'It\'s pretty remarkable that March 8th marked the 30th anniversary of Nine Inch Nails\' "The Downward Spiral." album.',
      'I was introduced to them via the "Natural Born Killers" soundtrack, which featured "Something I Can Never Have" from "Pretty Hate Machine" as well as "A Warm Place" from "The Downward Spiral."',
      'As a long time Bowiephile, I was increasingly bored with Bowie recent output, although I did think that the first Tin Machine album and "The Buddha of Suburbia" were pretty good. However, the recent "Black Tie White Noise" was disappointing, whilst the themes of despair and societal issues in NIN\'s work resonated quite deeply.',
      'Interestingly, in 1995, Bowie released the outstanding "Outside" album and then went on tour with NIN, singing an amazing version of "Hurt."',
      'What\'s intriguing now is that many people believe Johnny Cash\'s version of "Hurt" is the original and that NIN covered it!',
      'Another interesting fact was I really loved "A Warm Place" on the Downward Spiral album, only to discover it was based on the 1980 Bowie track "Crystal Japan."',
      'Also surprised that "Everyday is exactly the same" is not included in their 20 greatest songs - it was my theme of the pandemic !!',
      'Also "Right Where it Belongs" deserves an honourable mention in their greatest songs.',
    ],
    media: [
      { label: 'Hurt · Nine Inch Nails and David Bowie, 1995', pending: true },
      { label: 'Hurt · Johnny Cash', pending: true },
      { label: 'A Warm Place · Nine Inch Nails', pending: true },
      { label: 'Crystal Japan · David Bowie', pending: true },
      { label: 'Every Day Is Exactly the Same · Nine Inch Nails', pending: true },
      { label: 'Right Where It Belongs · Nine Inch Nails', pending: true },
    ],
    flags: [
      'The original interview video was unavailable in the supplied screenshot. Compare the recordings; the precise nature of the musical connection and advertisement should be verified before public publication.',
    ],
  },
  {
    id: 'final-performances',
    title: 'The Final Performances',
    subtitle: '2024 retrospective · 2026 follow-up',
    originalDate: '2024, with a 2026 follow-up',
    source: 'My writings · Doctors.net',
    paragraphs: [
      'On June 25, 2004, Bowie performed at the Hurricane Festival in Scheeßel, Germany. This concert is remembered as his last complete performance before he retired from extensive touring due to health issues.',
      'September 2005: Bowie joined Arcade Fire on stage at the Fashion Rocks event in New York, performing "Wake Up" and "Five Years" & "Life on Mars?"',
      'David Bowie\'s performance of "Arnold Layne" with David Gilmour as a tribute to Syd Barrett took place on May 29, 2006, at the Royal Albert Hall in London.',
      'November 2006: He performed with Alicia Keys at the Black Ball in New York, benefiting the Keep a Child Alive Foundation. They sang "Changes."',
      'The episode of "Extras" featuring David Bowie and the song "Little Fat Man" aired on September 21, 2006.',
      'David Bowie\'s last-ever live performance took place in May 2007 at New York\'s Madison Square Garden, where he sang the tongue-in-cheek tune “Little Fat Man” while introducing comedian Ricky Gervais.',
      'Then it was all quiet until 08/01/2013.',
    ],
    flags: [
      'The 2007 appearance is recorded as stated in the forum post; date, venue and final-appearance status require verification. The available video is the television sketch, not the reported live cameo.',
    ],
    listing: [
      {
        heading: '2026 follow-up: performance notes',
        items: [
          '25 June 2004 · Hurricane Festival, Germany — Last full concert. Encore: Life on Mars?, Suffragette City, Ziggy Stardust.',
          '8 September 2005 · Fashion Rocks, New York — Life on Mars?, Wake Up and Five Years (with Arcade Fire).',
          '15 September 2005 · SummerStage, Central Park — Queen Bitch and Wake Up (with Arcade Fire).',
          '29 May 2006 · Royal Albert Hall — Arnold Layne and Comfortably Numb with David Gilmour.',
          '9 November 2006 · Black Ball, New York — Wild Is the Wind, Fantastic Voyage, Changes (duet with Alicia Keys).',
          '19 May 2007 · Reported comedy cameo — Little Fat Man with Ricky Gervais (details to verify).',
        ],
      },
    ],
    media: [
      { label: 'Hurricane Festival · 25 June 2004', pending: true },
      { label: 'Wake Up · Fashion Rocks, 2005', pending: true },
      { label: 'Five Years · Bowie and Arcade Fire', pending: true },
      { label: 'Arnold Layne · David Gilmour featuring David Bowie', pending: true },
      { label: 'Comfortably Numb · Royal Albert Hall', pending: true },
      { label: 'Fantastic Voyage · Black Ball 2006', pending: true },
      { label: 'Little Fat Man · Extras', pending: true },
    ],
  },
  {
    id: 'man-who-fell-to-earth',
    title: 'The Man Who Fell to Earth',
    originalDate: '3 August 2022',
    source: 'My writings · Doctors.net',
    paragraphs: [
      'Highly recommended to watch Imo (Amazon P), and the issues are increasingly pertinent today.',
      'I thought it was pretty cool that each episode was named after a Bowie song.',
      'It also continues the plot of the 1976 film.',
      'I was imagining how awesome it would have been if Bowie was still alive and reprised the role of Thomas Newton.',
    ],
    media: [
      { label: 'The Man Who Fell to Earth · 2022 series trailer', pending: true },
      { label: 'Five Years · David Bowie live', pending: true },
      { label: 'The Man Who Fell to Earth · 1976 film, anniversary trailer', pending: true },
    ],
  },
  {
    id: 'planet-of-dreams',
    title: 'Planet of Dreams',
    subtitle: 'My hidden gems',
    originalDate: '2021',
    source: 'My writings · Doctors.net',
    paragraphs: ['Always thought this was one of Bowie’s hidden gems!!'],
    notes: ['Other favourites from my recollections: Days (Reality), The Informer, Crystal Japan (in the Nine Inch Nails article).'],
    media: [{ label: 'Planet of Dreams · 2021 Remaster', pending: true }],
  },
  {
    id: 'other-forum-posts',
    title: 'Other forum posts',
    subtitle: 'Dates approximate',
    originalDate: '2020–2026',
    source: 'My writings · Doctors.net',
    paragraphs: [
      'Apart from Queen or David Bowie who was your best live performer / performance ? I quite liked Nik Kershaw and Would n’t it be good !!',
      'Bowie Five Years On — This sounds good!!',
      'Best Bowie cover ever ? Dumb Americans !! I think this is good ☺️',
      'So Poundland is apparently on the verge of collapse.',
      'Some blame the 2008 financial crash, others Brexit, the death of Bowie, the disastrous response to COVID, the war in Ukraine and now Iran.',
      'But perhaps the collapse of Poundland really is the final nail in the coffin of Western civilisation.',
      'I mean, if we can no longer afford Poundland, what the hell is left?',
    ],
    media: [
      { label: 'Wouldn’t It Be Good · Nik Kershaw, Live Aid 1985', pending: true },
      { label: 'Best Bowie cover ever — video not identifiable from the screenshot', pending: true },
    ],
    flags: [
      'Two of the original forum posts linked videos that could not be identified from the supplied screenshots; links to be added if the originals are recovered.',
    ],
  },
];
