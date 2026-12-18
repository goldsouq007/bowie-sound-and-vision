import type { Era } from './types';

export const eras: Era[] = [
  {
    id: 'early-years',
    name: 'The Early Years',
    years: '1947–1966',
    startYear: 1947,
    endYear: 1966,
    tagline: 'A boy from Brixton with paint on his hands',
    description:
      'David Robert Jones grows up in Brixton and Bromley, trading saxophone in mod bands like the King Bees and the Lower Third while chasing a name that no one else in pop already owned.',
    imageQuery: 'vintage 1960s london street music',
    imageUrl:
      'https://images.pexels.com/photos/1112874/pexels-photo-1112874.jpeg?auto=compress&cs=tinysrgb&w=1600',
    albumHighlights: ['The Album (deluxe issues)'],
    signatureSongs: ['Liza Jane', 'I Never Knew'],
    theme: {
      bg: '#14100c',
      surface: '#1e1812',
      accent: '#c98a3d',
      accentSoft: 'rgba(201,138,61,0.15)',
      text: '#e8dcc8',
      muted: '#9c8a72',
      gradient: 'linear-gradient(160deg, #1c150e 0%, #0e0a07 100%)',
      border: 'rgba(201,138,61,0.25)',
      glow: 'rgba(201,138,61,0.18)',
    },
  },
  {
    id: 'space-oddity',
    name: 'Folk & Oddity',
    years: '1967–1971',
    startYear: 1967,
    endYear: 1971,
    tagline: 'A flower in a tin can, flung to the charts',
    description:
      'From hippie concept album curiosities to the accidental rocket of "Space Oddity", Bowie writes songs about outsiders, Buddhism, and silver birds. Anthony Newley breathes in; the Bunnymen breathe out.',
    imageQuery: 'vintage rocket space retro poster',
    imageUrl:
      'https://images.pexels.com/photos/796206/pexels-photo-796206.jpeg?auto=compress&cs=tinysrgb&w=1600',
    albumHighlights: ['David Bowie (Space Oddity)', 'The Man Who Sold the World', 'Hunky Dory'],
    signatureSongs: ['Space Oddity', 'Changes', 'Life on Mars?'],
    theme: {
      bg: '#101018',
      surface: '#171722',
      accent: '#7fa8c9',
      accentSoft: 'rgba(127,168,201,0.14)',
      text: '#e2e6ee',
      muted: '#8b93a5',
      gradient: 'linear-gradient(160deg, #12141f 0%, #0a0a10 100%)',
      border: 'rgba(127,168,201,0.25)',
      glow: 'rgba(127,168,201,0.16)',
    },
  },
  {
    id: 'ziggy',
    name: 'Ziggy Stardust',
    persona: 'Ziggy Stardust',
    years: '1972–1973',
    startYear: 1972,
    endYear: 1973,
    tagline: 'The leper messiah with the perfect hair',
    description:
      'Two years of stardust: red mullet, gold circle across the forehead, and a band called the Spiders from Mars. Bowie writes the future in Woolworth’s makeup and then retires it live at the Hammersmith Odeon before an aghast audience.',
    imageQuery: 'glam rock stage red lights concert',
    imageUrl:
      'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1600',
    albumHighlights: ['The Rise and Fall of Ziggy Stardust', 'Aladdin Sane', 'Pin Ups'],
    signatureSongs: ['Starman', 'The Jean Genie', 'Rebel Rebel'],
    theme: {
      bg: '#190c0c',
      surface: '#241010',
      accent: '#e04a4a',
      accentSoft: 'rgba(224,74,74,0.15)',
      text: '#f2dede',
      muted: '#a67f7f',
      gradient: 'linear-gradient(160deg, #221010 0%, #120708 100%)',
      border: 'rgba(224,74,74,0.3)',
      glow: 'rgba(224,74,74,0.2)',
    },
  },
  {
    id: 'soul',
    name: 'Plastic Soul',
    persona: 'The Thin White Duke',
    years: '1974–1976',
    startYear: 1974,
    endYear: 1976,
    tagline: 'Oxford bags, bobby socks, and borrowed soul',
    description:
      'Bowie falls for Philly soul and Falls Road dressing rooms, channelling it through the ice-cool Duke — a persona he later confessed was his most dangerous. Young Americans goes to number one in America; Station to Station burns through Berlin in ten days.',
    imageQuery: 'soul music stage warm lights singer silhouette',
    imageUrl:
      'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1600',
    albumHighlights: ['Diamond Dogs', 'Young Americans', 'Station to Station'],
    signatureSongs: ['Young Americans', 'Fame', 'Golden Years'],
    theme: {
      bg: '#171009',
      surface: '#211811',
      accent: '#d99a3e',
      accentSoft: 'rgba(217,154,62,0.15)',
      text: '#f0e4d0',
      muted: '#a3907a',
      gradient: 'linear-gradient(160deg, #1d150c 0%, #100b06 100%)',
      border: 'rgba(217,154,62,0.28)',
      glow: 'rgba(217,154,62,0.18)',
    },
  },
  {
    id: 'berlin',
    name: 'The Berlin Trilogy',
    years: '1976–1979',
    startYear: 1976,
    endYear: 1979,
    tagline: 'Three albums on the fault line of a divided city',
    description:
      'With Brian Eno at his shoulder and a car dealer’s apprenticeship in calm, Bowie rebuilds himself in Schöneberg and Hansa-by-the-Wall. Low, “Heroes” and Lodger trade hooks for textures and invent the next twenty years of music.',
    imageQuery: 'berlin wall concrete grey urban fog',
    imageUrl:
      'https://images.pexels.com/photos/2422461/pexels-photo-2422461.jpeg?auto=compress&cs=tinysrgb&w=1600',
    albumHighlights: ['Low', '"Heroes"', 'Lodger'],
    signatureSongs: ['"Heroes"', 'Sound and Vision', 'Ashes to Ashes'],
    theme: {
      bg: '#0e0f11',
      surface: '#15171a',
      accent: '#9fb3a8',
      accentSoft: 'rgba(159,179,168,0.13)',
      text: '#e4e7e6',
      muted: '#8a918f',
      gradient: 'linear-gradient(160deg, #131518 0%, #090a0c 100%)',
      border: 'rgba(159,179,168,0.22)',
      glow: 'rgba(159,179,168,0.14)',
    },
  },
  {
    id: 'pop-giant',
    name: 'Ashes to Pop',
    persona: 'The New Romantic Godfather',
    years: '1980–1987',
    startYear: 1980,
    endYear: 1987,
    tagline: 'Cabaret, cathedrals, and MTV',
    description:
      'Scary Monsters grounds the ghosts of Berlin, then Bowie detonates pop: "Under Pressure", "Let’s Dance" at 40 million records, Nile Rodgers at the desk, and stadium tours that eat the eighties whole.',
    imageQuery: '1980s neon concert crowd lights',
    imageUrl:
      'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=1600',
    albumHighlights: ['Scary Monsters', "Let's Dance", 'Tonight'],
    signatureSongs: ['Ashes to Ashes', 'Under Pressure', "Let's Dance"],
    theme: {
      bg: '#0d1210',
      surface: '#131c19',
      accent: '#4fbf9f',
      accentSoft: 'rgba(79,191,159,0.14)',
      text: '#ddeeea',
      muted: '#84a09a',
      gradient: 'linear-gradient(160deg, #10201c 0%, #08100e 100%)',
      border: 'rgba(79,191,159,0.26)',
      glow: 'rgba(79,191,159,0.16)',
    },
  },
  {
    id: 'wild-records',
    name: 'Band of a Thousand Ideas',
    years: '1988–1999',
    startYear: 1988,
    endYear: 1999,
    tagline: 'Tin Machine, techno, and the long journey home',
    description:
      'Bowie shreds the superstar template with Tin Machine, then rebuilds as a twenty-first-century artist: drum & bass, jungle, Bucks Fizz covers under dark synth waves, and Earthling in an Union Jack coat.',
    imageQuery: 'industrial electronic music dark texture',
    imageUrl:
      'https://images.pexels.com/photos/2111015/pexels-photo-2111015.jpeg?auto=compress&cs=tinysrgb&w=1600',
    albumHighlights: ['Tin Machine', 'Outside', 'Earthling', 'Hours...'],
    signatureSongs: ['I’m Afraid of Americans', 'Hallo Spaceboy', 'Thursday’s Child'],
    theme: {
      bg: '#12100f',
      surface: '#1c1817',
      accent: '#c96b5c',
      accentSoft: 'rgba(201,107,92,0.15)',
      text: '#ecdedb',
      muted: '#9c8783',
      gradient: 'linear-gradient(160deg, #1a1514 0%, #0d0a0a 100%)',
      border: 'rgba(201,107,92,0.26)',
      glow: 'rgba(201,107,92,0.17)',
    },
  },
  {
    id: 'late-renaissance',
    name: 'The Late Renaissance',
    years: '2000–2015',
    startYear: 2000,
    endYear: 2015,
    tagline: 'The elder statesman becomes braver than ever',
    description:
      'After a decade of heart surgery and quiet years in New York, Bowie returns without warning on his sixty-sixth birthday with "Where Are We Now?" — then produces The Next Day and Blackstar, his goodbye written in cipher.',
    imageQuery: 'new york skyline night minimal jazz club',
    imageUrl:
      'https://images.pexels.com/photos/290386/pexels-photo-290386.jpeg?auto=compress&cs=tinysrgb&w=1600',
    albumHighlights: ['Heathen', 'Reality', 'The Next Day', '★ (Blackstar)'],
    signatureSongs: ['Where Are We Now?', 'Lazarus', 'Blackstar'],
    theme: {
      bg: '#0c0c11',
      surface: '#14141d',
      accent: '#8f8fc9',
      accentSoft: 'rgba(143,143,201,0.13)',
      text: '#e3e3ee',
      muted: '#8b8ba0',
      gradient: 'linear-gradient(160deg, #14141f 0%, #09090f 100%)',
      border: 'rgba(143,143,201,0.24)',
      glow: 'rgba(143,143,201,0.15)',
    },
  },
  {
    id: 'legacy',
    name: 'The Legacy',
    years: '2016–Now',
    startYear: 2016,
    endYear: 2026,
    tagline: 'A starman waiting in the sky',
    description:
      'Blackstar is released on 8 January 2016, Bowie’s birthday; he dies two days later. The Lazarus cast sings his catalogue on Broadway, and the archive keeps unearthing demos, paintings, notebooks, and letters.',
    imageQuery: 'starry night sky stars minimal dark',
    imageUrl:
      'https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg?auto=compress&cs=tinysrgb&w=1600',
    albumHighlights: ['★ (Blackstar)', 'Lazarus cast recording', 'Toy'],
    signatureSongs: ['Blackstar', 'Lazarus', 'Dollar Days'],
    theme: {
      bg: '#090a0d',
      surface: '#111318',
      accent: '#d4af6a',
      accentSoft: 'rgba(212,175,106,0.14)',
      text: '#e9e7e0',
      muted: '#8f8d84',
      gradient: 'linear-gradient(160deg, #101318 0%, #07080a 100%)',
      border: 'rgba(212,175,106,0.25)',
      glow: 'rgba(212,175,106,0.16)',
    },
  },
];

export function eraById(id: string | undefined): Era | undefined {
  return eras.find((e) => e.id === id);
}

export function eraForYear(year: number): Era {
  return (
    eras.find((e) => year >= e.startYear && year <= e.endYear) ?? eras[eras.length - 1]
  );
}
