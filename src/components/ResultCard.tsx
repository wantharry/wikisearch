import React from 'react';
import type { WikiPage } from '../types/wikipedia';

interface ResultCardProps {
  page: WikiPage;
}

export function ResultCard({ page }: ResultCardProps) {
  const url = page.content_urls?.desktop.page ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-4 p-4 bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all duration-150 animate-fade-up result-card-item"
    >
      {/* Thumbnail or placeholder */}
      {page.thumbnail ? (
        <img
          src={page.thumbnail.source}
          alt={page.title}
          className="w-20 h-20 object-cover rounded-lg flex-shrink-0 bg-slate-100"
          loading="lazy"
        />
      ) : (
        <div className="w-20 h-20 rounded-lg flex-shrink-0 bg-slate-100 flex items-center justify-center">
          <svg className="h-8 w-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </div>
      )}

      {/* Text content */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors truncate leading-snug">
            {page.title}
          </h2>
          {page.extract ? (
            <p className="mt-1.5 text-xs text-slate-500 line-clamp-3 leading-relaxed">
              {page.extract}
            </p>
          ) : (
            <p className="mt-1.5 text-xs text-slate-400 italic">No summary available.</p>
          )}
        </div>

        {/* Read more link */}
        <div className="mt-2.5 flex items-center gap-1 text-xs font-medium text-blue-500 group-hover:text-blue-600 transition-colors">
          <svg className="h-3 w-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          <span>Read on Wikipedia</span>
        </div>
      </div>
    </a>
  );
}

