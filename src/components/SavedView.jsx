import React, { useState } from 'react';
import { Bookmark, Trash2, Search } from 'lucide-react';
import RichText from './RichText.jsx';

export default function SavedView({ savedItems, onDeleteItem }) {
  const [query, setQuery] = useState('');

  const filtered = savedItems.filter((item) => {
    const q = query.toLowerCase();
    return (
      !q ||
      item.title?.toLowerCase().includes(q) ||
      item.subject?.toLowerCase().includes(q) ||
      item.content?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-enter">
      <header className="pb-5 border-b border-paper-300 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-terracotta-600 mb-1.5">
            Personal Library
          </p>
          <h1 className="font-serif text-3xl font-semibold text-ink-950">Saved Notes & Explanations</h1>
          <p className="mt-2 text-ink-500">
            Revisit key quiz explanations and favourite tutor takeaways anytime.
          </p>
        </div>

        {savedItems.length > 0 && (
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter saved notes…"
              className="field-input pl-9 py-2 text-sm"
            />
          </div>
        )}
      </header>

      {savedItems.length === 0 ? (
        <div className="paper-panel rounded-2xl p-10 text-center space-y-3">
          <Bookmark className="w-7 h-7 text-ink-400 mx-auto" />
          <h2 className="font-serif text-xl font-semibold text-ink-950">Your shelf is empty</h2>
          <p className="text-sm text-ink-500 max-w-md mx-auto">
            Click <strong>Save explanation</strong> during a quiz or <strong>Save note</strong> in the AI Tutor to collect helpful concepts here.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-sm text-ink-500 text-center py-8">
          No saved notes match “{query}”.
        </p>
      ) : (
        <div className="space-y-4">
          {[...filtered].reverse().map((item) => (
            <article key={item.id} className="paper-panel rounded-2xl p-5 sm:p-6 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="badge-editorial bg-paper-200 text-ink-700">
                      {item.subject}
                    </span>
                    <span className="text-xs text-ink-400">
                      {item.type === 'explanation' ? 'Quiz explanation' : 'Tutor note'} ·{' '}
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h2 className="font-serif text-lg font-semibold text-ink-950">
                    {item.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteItem(item.id)}
                  className="p-2 rounded-lg text-ink-400 hover:bg-terracotta-50 hover:text-terracotta-600 transition-colors shrink-0"
                  aria-label="Remove saved note"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="pt-2 border-t border-paper-200">
                <RichText text={item.content} />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
