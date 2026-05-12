import { useState, useEffect, useRef } from 'react';
import type { WikiPage, WikiSearchApiResponse, WikiPagesApiResponse } from '../types/wikipedia';

const WIKI_API = 'https://en.wikipedia.org/w/api.php';

async function searchWikipedia(query: string, signal: AbortSignal): Promise<WikiPage[]> {
  const searchParams = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: query,
    srlimit: '10',
    format: 'json',
    origin: '*',
  });

  const searchRes = await fetch(`${WIKI_API}?${searchParams}`, { signal });
  if (!searchRes.ok) throw new Error('Search request failed');
  const searchData: WikiSearchApiResponse = await searchRes.json();

  const titles = searchData.query.search.map((r) => r.title).join('|');
  if (!titles) return [];

  const pageParams = new URLSearchParams({
    action: 'query',
    titles,
    prop: 'extracts|pageimages|info',
    exintro: '1',
    exsentences: '3',
    explaintext: '1',
    pithumbsize: '200',
    inprop: 'url',
    format: 'json',
    origin: '*',
  });

  const pageRes = await fetch(`${WIKI_API}?${pageParams}`, { signal });
  if (!pageRes.ok) throw new Error('Page details request failed');
  const pageData: WikiPagesApiResponse = await pageRes.json();

  const pageMap = pageData.query.pages;

  // Preserve search result order
  return searchData.query.search
    .map((result) => {
      const page = Object.values(pageMap).find((p) => p.title === result.title);
      if (!page || page.missing !== undefined) return null;
      return {
        pageid: page.pageid,
        title: page.title,
        extract: page.extract || '',
        thumbnail: page.thumbnail,
        content_urls: {
          desktop: {
            page: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`,
          },
        },
      } satisfies WikiPage;
    })
    .filter((p): p is WikiPage => p !== null);
}

export interface SearchState {
  results: WikiPage[];
  loading: boolean;
  error: string | null;
}

export function useWikipediaSearch(query: string): SearchState {
  const [state, setState] = useState<SearchState>({ results: [], loading: false, error: null });
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setState({ results: [], loading: false, error: null });
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState((prev) => ({ ...prev, loading: true, error: null }));

    searchWikipedia(query, controller.signal)
      .then((results) => {
        if (!controller.signal.aborted) {
          setState({ results, loading: false, error: null });
        }
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setState({
          results: [],
          loading: false,
          error: err instanceof Error ? err.message : 'An unexpected error occurred',
        });
      });

    return () => controller.abort();
  }, [query]);

  return state;
}
