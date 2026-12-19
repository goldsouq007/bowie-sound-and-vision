export interface EraTheme {
  bg: string;
  surface: string;
  accent: string;
  accentSoft: string;
  text: string;
  muted: string;
  gradient: string;
  border: string;
  glow: string;
}

export interface Era {
  id: string;
  name: string;
  persona?: string;
  years: string;
  startYear: number;
  endYear: number;
  tagline: string;
  description: string;
  imageQuery: string;
  imageUrl: string;
  albumHighlights: string[];
  signatureSongs: string[];
  theme: EraTheme;
}

export interface TimelineEvent {
  year: number;
  date: string;
  title: string;
  description: string;
  category: 'life' | 'music' | 'film' | 'tour' | 'milestone';
  eraId?: string;
}

export interface Album {
  id: string;
  title: string;
  year: number;
  month?: string;
  type: 'studio' | 'live' | 'compilation' | 'soundtrack';
  label: string;
  eraId: string;
  description: string;
  collaborators?: string[];
  significance?: string;
  tracks: string[];
  chartUK?: string;
  chartUS?: string;
  youtubeId?: string;
  isBand?: boolean;
}

export interface Single {
  title: string;
  year: number;
  album?: string;
  note?: string;
  youtubeId?: string;
}

export interface Tour {
  id: string;
  name: string;
  years: string;
  eraId: string;
  legs: number;
  shows: number;
  regions: string[];
  description: string;
  setlistHighlights: string[];
}

export interface Film {
  id: string;
  title: string;
  year: number;
  role: string;
  director: string;
  description: string;
  genre: string;
}

export interface Memory {
  id: string;
  title: string;
  dateLabel: string;
  source: string;
  quote: string;
  context: string;
}

export interface Favourite {
  title: string;
  artist: string;
  year?: number;
  note: string;
}

export interface Article {
  id: string;
  title: string;
  date: string;
  readMinutes: number;
  category: string;
  excerpt: string;
  body: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Interview {
  id: string;
  year: number;
  dateLabel: string;
  title: string;
  interviewer: string;
  outlet: string;
  format: 'tv' | 'radio' | 'print' | 'documentary' | 'online';
  location?: string;
  eraId: string;
  summary: string;
  themes: string[];
  sourceLabel: string;
  sourceUrl?: string;
  youtubeId?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  sub: string;
  youtubeId: string;
  kind: 'song' | 'video';
  year: number;
}
