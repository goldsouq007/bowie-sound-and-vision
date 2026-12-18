export interface EraShowcase {
  id: string;
  name: string;
  persona: string;
  years: string;
  tagline: string;
  href: string;
  bg: string;
  accent: string;
  text: string;
  motif: 'bolt' | 'circle' | 'bars' | 'wall' | 'neon' | 'star';
}

export const eraShowcase: EraShowcase[] = [
  {
    id: 'ziggy',
    name: 'Ziggy Stardust',
    persona: 'The Martian messiah',
    years: '1972–73',
    tagline: 'Red mullet, gold circle, glam that rewired pop.',
    href: '/eras',
    bg: '#1c0d0d',
    accent: '#e04a4a',
    text: '#f2dede',
    motif: 'circle',
  },
  {
    id: 'aladdin-sane',
    name: 'Aladdin Sane',
    persona: 'Ziggy goes to America',
    years: '1973',
    tagline: 'The lightning bolt, painted by hand.',
    href: '/eras',
    bg: '#10141c',
    accent: '#c9444a',
    text: '#dde6f0',
    motif: 'bolt',
  },
  {
    id: 'duke',
    name: 'The Thin White Duke',
    persona: 'Station to Station',
    years: '1976',
    tagline: 'Black shirt, white light, borrowed soul.',
    href: '/eras',
    bg: '#111110',
    accent: '#e8e2d5',
    text: '#efeae0',
    motif: 'bars',
  },
  {
    id: 'berlin',
    name: 'The Berlin Years',
    persona: 'Low · "Heroes" · Lodger',
    years: '1976–79',
    tagline: 'Three albums by the Wall, rebuilt from silence.',
    href: '/eras',
    bg: '#0f1113',
    accent: '#9fb3a8',
    text: '#e4e7e6',
    motif: 'wall',
  },
  {
    id: 'lets-dance',
    name: "Let's Dance",
    persona: 'The pop giant',
    years: '1983',
    tagline: 'Nile Rodgers, serious moonlight, forty million records.',
    href: '/eras',
    bg: '#0d1512',
    accent: '#4fbf9f',
    text: '#ddeeea',
    motif: 'neon',
  },
  {
    id: 'blackstar',
    name: 'Blackstar',
    persona: 'The farewell',
    years: '2016',
    tagline: 'A jazz-blackened goodbye, released on his birthday.',
    href: '/eras',
    bg: '#0c0e14',
    accent: '#d4af6a',
    text: '#e9e7e0',
    motif: 'star',
  },
];
