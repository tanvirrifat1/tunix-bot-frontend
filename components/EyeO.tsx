'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Renders a letter "o" as an eye whose pupil follows the mouse pointer.
 * Sized in `em`, so it scales with the surrounding heading text.
 */
export default function EyeO() {
  const eyeRef = useRef<HTMLSpanElement>(null);
  const pupilRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const eye = eyeRef.current;
      const pupil = pupilRef.current;
      if (!eye || !pupil) return;

      const rect = eye.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;

      // How far the pupil may travel inside the ring (in px).
      const maxOffset = (rect.width - pupil.offsetWidth) / 2 - rect.width * 0.2;
      const offset = Math.min(dist / 150, 1) * maxOffset;

      pupil.style.transform = `translate(calc(-50% + ${(dx / dist) * offset}px), calc(-50% + ${(dy / dist) * offset}px))`;
    };

    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <>
      <span className="sr-only">o</span>
      <span
        ref={eyeRef}
        aria-hidden="true"
        className="relative inline-block align-baseline rounded-full border-current"
        style={{
          width: '0.56em',
          height: '0.56em',
          borderWidth: '0.11em',
          borderStyle: 'solid',
          margin: '0 0.02em',
        }}
      >
        <span
          ref={pupilRef}
          className="absolute left-1/2 top-1/2 rounded-full bg-current transition-transform duration-75 ease-out"
          style={{
            width: '0.14em',
            height: '0.14em',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </span>
    </>
  );
}
