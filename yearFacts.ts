import { albums, singles } from './discography';
import { media } from './media';
import { tours } from './tours';
import { tourYearRange } from './yearArchive';
import { interviews } from './interviews';
import { timeline } from './timeline';
import { recollections } from './brothers';
import type { Album, Single, Tour, Interview, TimelineEvent } from './types';

export interface YearFacts {
  year: number;
  albums: Album[];
  singles: Single[];
  videos: { id: string; title: string; youtubeId: string }[];
  tours: Tour[];
  interviews: Interview[];
  events: TimelineEvent[];
  appearances: string[];
  hasRecollection: boolean;
}

// Verified TV/radio appearances and notable moments, by year.
// Only reliably documented items — add to this table as the archive grows.
const appearancesByYear: Record<number, string[]> = {
  1972: ['Top of the Pops — "Starman" performance (BBC, 1972)'],
  1973: ['The 1980 Floor Show (NBC, filmed at the Marquee Club)'],
  1974: ['Cracked Actor (BBC Omnibus, filmed 1974, aired 1975)'],
  1978: ['Just a Gigolo promotion appearances across Europe'],
  1980: ['Ashes to Ashes video premiere and Top of the Pops return'],
  1981: ['Under Pressure sessions and promotion with Queen'],
  1982: ['Cat People (Putting Out Fire) promotion with Giorgio Moroder'],
  1983: ['Serious Moonlight world press and MTV video premieres'],
  1984: ['Blue Jean video and Jazzin’ for Blue Jean film (CBS)'],
  1985: ['Live Aid at Wembley; Dancing in the Street with Mick Jagger'],
  1996: ['Rock & Roll Hall of Fame induction ceremony (New York)'],
  1997: ['Earthling-era festival appearances and CNN interview'],
  2000: ['Glastonbury headline appearance and BBC festival coverage'],
  2002: ['Heathen release and Meltdown festival curation'],
  2004: ['A Reality tour — final shows before emergency surgery in June'],
  2005: ['Guest performances with Arcade Fire (Fashion Rocks, CBS)'],
  2006: ['David Gilmour guest spots (Royal Albert Hall); Extras (BBC)'],
  2013: ['The Next Day: no interviews — a deliberate media silence'],
  2015: ['The Last Panthers title sequence; Lazarus musical previews'],
  2016: ['No public appearances; the album spoke for itself'],
};

// Film & TV credits by year (acting roles and notable screen appearances).
const screenByYear: Record<number, string[]> = {
  1967: ['The Image (short film)'],
  1976: ['The Man Who Fell to Earth'],
  1978: ['Just a Gigolo'],
  1981: ['Christiane F. (concert footage)'],
  1983: ['Merry Christmas, Mr. Lawrence; Cat People (theme)'],
  1986: ['Labyrinth; Absolute Beginners'],
  1988: ['The Last Temptation of Christ'],
  1992: ['Twin Peaks: Fire Walk with Me'],
  1996: ['Basquiat'],
  2001: ['Zoolander (cameo)'],
  2006: ['The Prestige; Extras (BBC)'],
};

export function yearFacts(year: number): YearFacts {
  const yearAlbums = albums.filter((a) => a.year === year);
  const yearSingles = singles.filter((s) => s.year === year);
  const videos = media
    .filter((m) => m.year === year)
    .map((m) => ({ id: m.id, title: m.title, youtubeId: m.youtubeId }));
  const yearTours = tours.filter((t) => {
    const [from, to] = tourYearRange(t.years);
    return year >= from && year <= to;
  });
  const yearInterviews = interviews.filter((i) => i.year === year);
  const events = timeline.filter((e) => e.year === year);

  const rec = recollections[year];
  const hasRecollection = Boolean(rec?.elder?.length || rec?.younger?.length || rec?.shared?.length);

  return {
    year,
    albums: yearAlbums,
    singles: yearSingles,
    videos,
    tours: yearTours,
    interviews: yearInterviews,
    events,
    appearances: appearancesByYear[year] ?? [],
    hasRecollection,
  };
}

export function screenCredits(year: number): string[] {
  return screenByYear[year] ?? [];
}

export function hasFacts(year: number): boolean {
  const f = yearFacts(year);
  return (
    f.albums.length > 0 ||
    f.singles.length > 0 ||
    f.videos.length > 0 ||
    f.tours.length > 0 ||
    f.interviews.length > 0 ||
    f.events.length > 0 ||
    f.appearances.length > 0
  );
}
