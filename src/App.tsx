import React, { useState } from 'react';
import { SearchInput } from './components/SearchInput';
import { SearchResults } from './components/SearchResults';
import { useDebounce } from './hooks/useDebounce';
import { useWikipediaSearch } from './hooks/useWikipediaSearch';

export function App() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 400);
  const { results, loading, error } = useWikipediaSearch(debouncedQuery);

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* Sticky header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-3 sm:px-5 h-14 sm:h-16 flex items-center gap-2 sm:gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <img
              src="https://en.wikipedia.org/static/images/icons/wikipedia.png"
              alt="Wikipedia"
              className="w-6 h-6 sm:w-7 sm:h-7"
            />
            <span className="text-base font-bold text-slate-800 hidden sm:block tracking-tight">
              Wiki<span className="text-blue-600">Search</span>
            </span>
          </div>

          {/* Search bar */}
          <div className="flex-1">
            <SearchInput value={query} onChange={setQuery} loading={loading} />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-3 sm:px-5 py-4 sm:py-6">
        <SearchResults results={results} loading={loading} error={error} query={debouncedQuery} />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-3 px-4 text-center text-xs text-slate-400 leading-relaxed">
        Content from the{' '}
        <a
          href="https://www.mediawiki.org/wiki/API:Main_page"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          Wikipedia API
        </a>
        {' '}· Licensed under{' '}
        <a
          href="https://creativecommons.org/licenses/by-sa/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          CC BY-SA 4.0
        </a>
      </footer>
    </div>
  );
}
