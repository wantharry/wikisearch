export interface WikiSearchResult {
  pageid: number;
  title: string;
  snippet: string;
}

export interface WikiPage {
  pageid: number;
  title: string;
  extract: string;
  thumbnail?: {
    source: string;
    width: number;
    height: number;
  };
  content_urls?: {
    desktop: { page: string };
  };
}

export interface WikiSearchApiResponse {
  query: {
    search: WikiSearchResult[];
  };
}

export interface WikiPagesApiResponse {
  query: {
    pages: Record<string, WikiPage & { missing?: string }>;
  };
}
