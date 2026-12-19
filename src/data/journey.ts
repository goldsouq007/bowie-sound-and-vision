export interface JourneyChapter {
  id: string;
  title: string;
  period: string;
  summary: string;
  paragraphs: string[];
}

// Personal reflections written in the site owner's own voice.
// Edit the paragraphs below to tell your story in your own words — the structure stays the same.
export const journey: { intro: string; chapters: JourneyChapter[] } = {
  intro:
    'Bowie’s music is a diary you didn’t know you were keeping. These chapters are my own record of a fifty-year conversation with his work — how it started, where it faded, and how it came back at the exact moment it was needed.',
  chapters: [
    {
      id: 'discovering',
      title: 'Discovering Bowie',
      period: '1985',
      summary: 'A borrowed cassette, a stolen hour, and the first time "Life on Mars?" made sense.',
      paragraphs: [
        'It started, as these things often do, with a cassette passed hand to hand at school — a C90 with "Hunky Dory" on one side and "Ziggy Stardust" on the other. I had asked for music for my birthday; someone had decided that what I actually needed was Bowie.',
        'I remember being confused by "Life on Mars?" the first time: it didn’t behave like a pop song, it vaulted and swerved, and Rick Wakeman’s piano kept arriving somewhere just ahead of the vocal. By the third listen I wasn’t confused any more. By the tenth, I was ruined for anything else on the radio.',
        '1985 was all Wham! and magazine covers, and none of it touched what was on that tape. This was something else: a person from twenty years earlier who seemed to already know what being seventeen felt like.',
      ],
    },
    {
      id: 'concerts',
      title: 'The Concert Years',
      period: '1987–2004',
      summary: 'The Glass Spider show that started a habit, and the seventeen years of live dates that followed it.',
      paragraphs: [
        'My first Bowie show was the Glass Spider production in 1987 — enormous, ridiculous, with a rig the size of a ship and Peter Frampton on guitar. I remember thinking it was the most theatrical thing I had ever seen, and being right.',
        'After that came the habit: Sound + Vision in 1990, where he retired the hits on purpose; the Outside dates five years later, where the crowd was half confused teenagers and half people who had followed every turn since Berlin; and the A Reality shows in 2003–04, where the setlist ran the whole length of the career like a private exhibition.',
        'The last time I saw him was June 2004, a few weeks before the tour stopped for good. Nobody in the audience knew what was coming. He thanked us, bowed, and was gone.',
      ],
    },
    {
      id: 'fading',
      title: 'The Fading Connection',
      period: '2004–2012',
      summary: 'The silence after the heart surgery — and the years when loving Bowie stopped feeling current.',
      paragraphs: [
        'When the 2004 tour collapsed, so did the assumption that there would be more. A heart operation was announced, then recovery, then years of photographs in New York with no album attached. The releases thinned out; the live appearances stopped entirely.',
        'I wish I could say I stayed devoted through those years, but the truth is the connection faded. Life came at me from other directions, and Bowie became something I had loved rather than something I followed. The records still played at home, but I stopped expecting a new one.',
        'Looking back, that distance was a strange gift. It meant that when he finally came back, he did so without warning — and the return landed on me with full force, the way a first listen always should.',
      ],
    },
    {
      id: 'plain-sight',
      title: 'Hiding in Plain Sight',
      period: '2006–2012',
      summary: 'The cameos, the courtroom exhibits, the art-world appearances — a star operating at low volume.',
      paragraphs: [
        'The years of "Bowie is dead" rumours and genuinely strange sightings. He was at art openings and in courtroom sketches; he turned up on Ricky Gervais’s door in Extras, playing himself with a cruelty he reserved for the famous. He was visible everywhere and silent everywhere.',
        'What I didn’t understand at the time was that the silence was work. He was writing, painting, curating, and — as we learned later — quietly assembling the material that would become The Next Day, in sessions so secret that even the studio next door didn’t know.',
        'It taught me something about him that the personas had always hinted at: the whole trick of Bowie is that he is never actually gone. He is simply waiting where you are not looking.',
      ],
    },
    {
      id: 'return',
      title: 'The Unexpected Return',
      period: '2013',
      summary: 'A birthday surprise, a struck-through album cover, and the feeling of being sixteen again.',
      paragraphs: [
        '8 January 2013. I was at my desk when a friend sent a single line: "He’s back. New song. Check the news." I assumed it was a hoax — we had all assumed it would be a hoax for a decade.',
        '"Where Are We Now?" was not a comeback designed for anyone. It was a small, strange, mournful song about a man remembering Berlin, released with no promotion, with an album cover that was just the old white duke’s face with the title crossed out. It entered the UK album chart at number one.',
        'What I remember most is the sensation of time folding up. For three minutes I was listening to a cassette on a bus in 1985 again, except now the voice had fifty more years in it and I did too. That is a thing very few artists can do to you twice.',
      ],
    },
    {
      id: 'final-act',
      title: 'The Final Act',
      period: '2014–2016',
      summary: 'Blackstar, Lazarus, and the goodbye that was planned like an exhibition.',
      paragraphs: [
        'The Next Day was followed, characteristically, by something nobody expected: a jazz record. "Blackstar" arrived in fragments — first the off-Broadway musical Lazarus was announced, then the single, then the album, each stranger and more beautiful than the last.',
        'I listened to the album on the morning of 8 January 2016, his birthday, and thought it was the bravest thing he had ever done: a dying man writing songs about dying without a scrap of self-pity. Two days later the news came, and every lyric reassembled itself into a will.',
        'Grief for a stranger is a strange thing, but Bowie had been present for my whole adult life in a way most acquaintances never were. The archive on this site is my way of doing what he did with every persona: taking the loss, cutting it up, and making something beautiful out of the pieces.',
      ],
    },
  ],
};
