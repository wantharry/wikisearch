import React from 'react';
import type { WikiPage } from '../types/wikipedia';
import { ResultCard } from './ResultCard';

interface SearchResultsProps {
  results: WikiPage[];
  loading: boolean;
  error: string | null;
  query: string;
}

function Skeleton() {
  return (
    <div className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm animate-pulse">
      <div className="w-20 h-20 rounded-xl bg-gray-200 flex-shrink-0" />
      <div className="flex flex-col gap-2 flex-1 min-w-0">
        <div className="h-4 w-2/5 rounded bg-gray-200" />
        <div className="h-3 w-full rounded bg-gray-100" />
        <div className="h-3 w-4/5 rounded bg-gray-100" />
        <div className="h-3 w-1/3 rounded bg-gray-100" />
      </div>
    </div>
  );
}

export function SearchResults({ results, loading, error, query }: SearchResultsProps) {
  if (error) {
    return (
      <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
        <span className="font-medium">Error: </span>{error}
      </div>
    );
  }

  if (loading) {
    return (
      <div className="mt-6 flex flex-col gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} />
        ))}
      </div>
    );
  }

  if (!query.trim()) {
    return (
      <div className="mt-16 text-center text-gray-400">
        <svg className="mx-auto mb-4 h-12 w-12 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
        <p className="text-base">Start typing to search Wikipedia</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="mt-16 text-center text-gray-400">
        <p className="text-base">No results found for <span className="font-medium text-gray-600">"{query}"</span></p>
        <p className="mt-1 text-sm">Try a different search term.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <p className="mb-3 text-xs text-gray-400">{results.length} result{results.length !== 1 ? 's' : ''} for "{query}"</p>
      <div className="flex flex-col gap-3">
        {results.map((page) => (
          <ResultCard key={page.pageid} page={page} />
        ))}
      </div>
    </div>
  );
}
