'use client';

import React, { useEffect, useState } from 'react';

type Props = {
  words: string[];
  className?: string;
};

/** Types each word out, pauses, deletes it, then moves to the next. */
export default function TypewriterWords({ words, className = '' }: Props) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const word = words[index % words.length];
    let delay = deleting ? 45 : 90;
    if (!deleting && text === word) delay = 1700;
    if (deleting && text === '') delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <span className="whitespace-nowrap">
      <span className={className}>{text}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[3px] h-[0.9em] -mb-[0.1em] ml-1 rounded-full bg-indigo-400 animate-caret"
      />
    </span>
  );
}
