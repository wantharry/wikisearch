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
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-3">
            <img
              src="https://en.wikipedia.org/static/images/icons/wikipedia.png"
              alt="Wikipedia"
              className="w-8 h-8"
            />
            <h1 className="text-xl font-bold text-gray-900">Wikipedia Search</h1>
          </div>
          <SearchInput value={query} onChange={setQuery} loading={loading} />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pb-16">
        <SearchResults results={results} loading={loading} error={error} query={debouncedQuery} />
      </main>

      <footer className="fixed bottom-0 inset-x-0 bg-white border-t border-gray-100 py-2 text-center text-xs text-gray-400">
        Powered by the{' '}
        <a
          href="https://www.mediawiki.org/wiki/API:Main_page"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          Wikipedia API
        </a>
      </footer>
    </div>
  );
}
