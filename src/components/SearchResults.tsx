import React from 'react';
import type { WikiPage } from '../types/wikipedia';

interface SearchResultsProps {
  results: WikiPage[];
  loading: boolean;
  error: string | null;
  query: string;
}

/** Compact summary card as the single result link */
function SummaryWidget({ page }: { page: WikiPage }) {
  const url = page.content_urls?.desktop.page ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-start gap-3 p-3.5 sm:p-3.5 min-h-[104px] bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-sm active:scale-[0.995] transition-all text-left w-full group"
      title={page.title}
    >
      {page.thumbnail ? (
        <img
          src={page.thumbnail.source}
          alt={page.title}
          className="w-9 h-9 rounded-md object-cover flex-shrink-0 bg-slate-100"
          loading="lazy"
        />
      ) : (
        <div className="w-9 h-9 rounded-md flex-shrink-0 bg-slate-100 flex items-center justify-center">
          <svg className="h-4 w-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="text-sm sm:text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors truncate leading-tight">
          {page.title}
        </p>
        <p className="mt-1 text-sm sm:text-xs text-slate-500 line-clamp-2 sm:line-clamp-3 leading-relaxed">
          {page.extract || 'No summary available.'}
        </p>
      </div>

      <svg className="h-4 w-4 mt-0.5 text-slate-300 group-hover:text-blue-400 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </a>
  );
}

function Skeleton() {
  return (
    <div className="flex gap-4 p-4 bg-white rounded-xl border border-slate-200 animate-pulse">
      <div className="w-20 h-20 rounded-lg bg-slate-200 flex-shrink-0" />
      <div className="flex-1 flex flex-col gap-2.5 py-0.5">
        <div className="h-3.5 w-2/5 rounded-full bg-slate-200" />
        <div className="h-3 w-full rounded-full bg-slate-100" />
        <div className="h-3 w-5/6 rounded-full bg-slate-100" />
        <div className="h-3 w-4/6 rounded-full bg-slate-100" />
        <div className="mt-1 h-3 w-28 rounded-full bg-blue-100" />
      </div>
    </div>
  );
}

function SkeletonSummaryGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 mb-5 sm:mb-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex items-center gap-2.5 p-2.5 bg-white rounded-lg border border-slate-200 animate-pulse">
          <div className="w-9 h-9 rounded-md bg-slate-200 flex-shrink-0" />
          <div className="h-3 w-3/4 rounded-full bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

export function SearchResults({ results, loading, error, query }: SearchResultsProps) {
  if (error) {
    return (
      <div className="mt-8 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
        <svg className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
          <p className="text-sm font-semibold text-red-700">Something went wrong</p>
          <p className="text-sm text-red-600 mt-0.5">{error}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="mt-2">
        <SkeletonSummaryGrid />
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (!query.trim()) {
    return (
      <div className="mt-14 sm:mt-24 flex flex-col items-center text-center gap-4 px-2">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center">
          <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </div>
        <div>
          <p className="text-base font-semibold text-slate-700">Search Wikipedia</p>
          <p className="text-sm text-slate-400 mt-1">Type anything to explore millions of articles</p>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="mt-14 sm:mt-24 flex flex-col items-center text-center gap-4 px-2">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center">
          <svg className="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div>
          <p className="text-base font-semibold text-slate-700">No results found</p>
          <p className="text-sm text-slate-400 mt-1">
            Nothing matched{' '}
            <span className="font-medium text-slate-600">"{query}"</span>
            . Try different keywords.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Summary widgets grid */}
      <div className="-mx-3 sm:mx-0 mb-2 px-3 sm:px-0 py-2 bg-slate-100/70 border-b border-slate-200/70">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 mb-6 sm:mb-8">
        {results.map((page) => (
          <SummaryWidget key={page.pageid} page={page} />
        ))}
      </div>
    </div>
  );
}

