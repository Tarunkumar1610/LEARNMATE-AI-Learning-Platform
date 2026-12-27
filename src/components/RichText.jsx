import React from 'react';

function renderInline(text, keyPrefix) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={key} className="font-semibold text-ink-950">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={key}
          className="font-mono text-[0.86em] px-1.5 py-0.5 rounded bg-paper-200 text-terracotta-700"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={key} className="italic text-ink-700">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={key}>{token}</React.Fragment>;
  });
}

export default function RichText({ text = '' }) {
  const blocks = text.split(/\n{2,}/);

  return (
    <div className="space-y-3 text-[15px] leading-relaxed text-ink-900">
      {blocks.map((block, bIdx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith('> ')) {
          return (
            <blockquote
              key={bIdx}
              className="border-l-2 border-terracotta-500 pl-3.5 py-1 italic text-ink-700 bg-paper-100/70 rounded-r-md"
            >
              {renderInline(trimmed.slice(2), `bq-${bIdx}`)}
            </blockquote>
          );
        }

        const lines = trimmed.split('\n');
        const isOrdered = lines.every((l) => /^\d+\.\s+/.test(l.trim()));
        if (isOrdered) {
          return (
            <ol key={bIdx} className="list-decimal pl-5 space-y-1.5">
              {lines.map((line, lIdx) => (
                <li key={lIdx} className="pl-1">
                  {renderInline(line.trim().replace(/^\d+\.\s+/, ''), `ol-${bIdx}-${lIdx}`)}
                </li>
              ))}
            </ol>
          );
        }

        const isUnordered = lines.every((l) => /^[-*]\s+/.test(l.trim()));
        if (isUnordered) {
          return (
            <ul key={bIdx} className="list-disc pl-5 space-y-1.5">
              {lines.map((line, lIdx) => (
                <li key={lIdx} className="pl-1">
                  {renderInline(line.trim().replace(/^[-*]\s+/, ''), `ul-${bIdx}-${lIdx}`)}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx}>
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {renderInline(line, `p-${bIdx}-${lIdx}`)}
                {lIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
