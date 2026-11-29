import React from 'react';

/**
 * Highlights important keywords inline within a paragraph using soft indigo pills.
 */
export default function KeywordHighlight({ text, keywords = [] }) {
  if (!text) return null;
  const cleanKeywords = keywords
    .map((k) => k.trim())
    .filter((k) => k.length >= 3)
    .sort((a, b) => b.length - a.length);

  if (cleanKeywords.length === 0) {
    return <span>{text}</span>;
  }

  const escaped = cleanKeywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, idx) => {
        const isMatch = cleanKeywords.some((kw) => kw.toLowerCase() === part.toLowerCase());
        if (!isMatch) {
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        }
        return (
          <mark
            key={idx}
            className="mx-0.5 rounded-md bg-indigo-50 px-1.5 py-0.5 font-semibold text-indigo-700 ring-1 ring-indigo-200/70"
          >
            {part}
          </mark>
        );
      })}
    </span>
  );
}
