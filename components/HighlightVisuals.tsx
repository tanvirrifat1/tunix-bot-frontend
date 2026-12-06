'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ScreenKind } from '@/data/highlights';

const MOOD_FACES = ['^ ‿ ^', '> _ <', '- _ -', 'o _ O', '♥ ‿ ♥', 'ᵔ ᴥ ᵔ'];

/** Cycles through faces like the robot's OLED does. */
function MoodCycler() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % MOOD_FACES.length), 1400);
    return () => clearInterval(id);
  }, []);
  return (
    <span key={i} className="inline-block animate-fade-in">
      {MOOD_FACES[i]}
    </span>
  );
}

function ScreenContent({ kind }: { kind: ScreenKind }) {
  switch (kind) {
    case 'moods':
      return <MoodCycler />;
    case 'message':
      return (
        <>
          ki hoyeche?<span className="animate-caret">_</span>
        </>
      );
    case 'pomodoro':
      return (
        <span className="flex flex-col items-center leading-tight">
          <span className="text-[9px] tracking-[0.3em] opacity-80">WORK</span>
          <span>24:59</span>
        </span>
      );
    case 'touch':
      return <>♥ ‿ ♥</>;
    case 'battery':
      return (
        <span className="flex items-center gap-1.5">
          <span className="relative inline-block h-2.5 w-5 rounded-[2px] border border-current">
            <span className="absolute inset-y-0 left-0 w-1/4 bg-current" />
          </span>
          15%
        </span>
      );
    case 'style':
      return <>✦ new look ✦</>;
  }
}

/** Mini glowing OLED readout floated over a photo. */
export function OledScreen({ kind, large = false }: { kind: ScreenKind; large?: boolean }) {
  return (
    <div className="rounded-xl bg-[#05040d]/90 p-1 ring-1 ring-indigo-400/40 shadow-[0_0_25px_rgba(129,140,248,0.35)] backdrop-blur">
      <div
        className={`rounded-lg bg-black text-center font-mono font-bold text-indigo-300 [text-shadow:0_0_8px_rgba(129,140,248,0.9)] ${
          large ? 'min-w-32 px-5 py-3 text-lg' : 'min-w-24 px-3.5 py-2 text-sm'
        }`}
      >
        <ScreenContent kind={kind} />
      </div>
    </div>
  );
}

/** Single photo, or a 3/4-image collage, filling its (relative) parent. */
export function PhotoTile({
  images,
  title,
  sizes = '(max-width: 640px) 100vw, 33vw',
}: {
  images: string[];
  title: string;
  sizes?: string;
}) {
  const img = (src: string, s: string, extra = '') => (
    <div key={src + extra} className={`relative overflow-hidden ${extra}`}>
      <Image
        src={src}
        alt={title}
        fill
        sizes={s}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
    </div>
  );
  const half = '(max-width: 640px) 50vw, 25vw';

  if (images.length >= 4) {
    return (
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1">
        {images.slice(0, 4).map((src) => img(src, half))}
      </div>
    );
  }
  if (images.length === 3) {
    return (
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1">
        {img(images[0], half, 'row-span-2')}
        {img(images[1], half)}
        {img(images[2], half)}
      </div>
    );
  }
  return <div className="absolute inset-0">{img(images[0], sizes, 'h-full w-full')}</div>;
}
