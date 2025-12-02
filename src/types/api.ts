// TypeScript interfaces based on Spaceflight News API v4 OpenAPI schema

export interface Socials {
  x?: string;
  youtube?: string;
  instagram?: string;
  linkedin?: string;
  mastodon?: string;
  bluesky?: string;
}

export interface Author {
  name: string;
  socials?: Socials;
}

export interface Launch {
  launch_id: string;
  provider: string;
}

export interface Event {
  event_id: number;
  provider: string;
}

export interface Article {
  id: number;
  title: string;
  authors: Author[];
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
  launches: Launch[];
  events: Event[];
}

export interface Blog {
  id: number;
  title: string;
  authors: Author[];
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
  launches: Launch[];
  events: Event[];
}

export interface Report {
  id: number;
  title: string;
  authors: Author[];
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
}

export interface PaginatedArticleList {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
}

export interface PaginatedBlogList {
  count: number;
  next: string | null;
  previous: string | null;
  results: Blog[];
}

export interface PaginatedReportList {
  count: number;
  next: string | null;
  previous: string | null;
  results: Report[];
}

export interface Info {
  version: string;
  news_sites: string[];
}
