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
      className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group"
    >
      {page.thumbnail && (
        <img
          src={page.thumbnail.source}
          alt={page.title}
          width={page.thumbnail.width}
          height={page.thumbnail.height}
          className="w-20 h-20 object-cover rounded-xl flex-shrink-0 bg-gray-100"
          loading="lazy"
        />
      )}
      <div className="flex flex-col min-w-0">
        <h2 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
          {page.title}
        </h2>
        {page.extract ? (
          <p className="mt-1 text-sm text-gray-600 line-clamp-3">{page.extract}</p>
        ) : (
          <p className="mt-1 text-sm text-gray-400 italic">No summary available.</p>
        )}
        <span className="mt-2 text-xs text-blue-500 truncate">{url}</span>
      </div>
    </a>
  );
}
