'use client';

import { Fragment } from 'react';
import Link from 'next/link';

interface RichContentProps {
  text: string;
  className?: string;
}

export function RichContent({ text, className = '' }: RichContentProps) {
  const parts = text.split(/(@\w+|#\w+)/g);

  return (
    <p className={className}>
      {parts.map((part, i) => {
        if (part.startsWith('@')) {
          const handle = part.slice(1);
          return (
            <Link
              key={i}
              href={`/profile?user=${handle}`}
              className="text-primary font-medium hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              {part}
            </Link>
          );
        }
        if (part.startsWith('#')) {
          const tag = part.slice(1);
          return (
            <Link
              key={i}
              href={`/hashtag/${encodeURIComponent(tag)}`}
              className="text-secondary font-medium hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              {part}
            </Link>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </p>
  );
}
