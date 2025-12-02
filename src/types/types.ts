// TypeScript interfaces per Spaceflight News API

// Interfaccia per i social media degli autori
export interface Socials {
  x?: string;
  youtube?: string;
  instagram?: string;
  linkedin?: string;
  mastodon?: string;
  bluesky?: string;
}

// Interfaccia per gli autori degli articoli
export interface Author {
  name: string;
  socials?: Socials;
}

// Interfaccia per i lanci correlati
export interface Launch {
  launch_id: string;
  provider: string;
}

// Interfaccia per gli eventi correlati
export interface Event {
  event_id: number;
  provider: string;
}

// Interfaccia principale per un articolo
export interface Article {
  id: number;
  title: string;
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
  authors: Author[];
  launches: Launch[];
  events: Event[];
}

// Interfaccia per la risposta paginata dell'API
export interface PaginatedArticleList {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
}
