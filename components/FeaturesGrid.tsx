'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import { DynamicIcon, iconNames, type IconName } from 'lucide-react/dynamic';
import { useTheme } from '@/context/ThemeContext';
import { useGetAllFeaturesQuery } from '@/redux/api/featureApi';

const ICON_NAME_SET = new Set<string>(iconNames);

/**
 * Renders a feature icon from the API. Accepts a Lucide icon name in kebab-case
 * (e.g. "rocket", "shield-check") or an emoji. Unknown names fall back to a sparkle.
 */
function FeatureIcon({ icon, className }: { icon: string; className: string }) {
  const name = icon?.trim().toLowerCase() ?? '';

  if (ICON_NAME_SET.has(name)) {
    return (
      <DynamicIcon
        name={name as IconName}
        className={className}
        fallback={() => <Sparkles className={className} />}
      />
    );
  }

  // Not an icon name: treat as emoji / short text if it isn't a plain slug
  if (name && !/^[a-z0-9-]+$/.test(name)) {
    return <span className="select-none text-3xl filter drop-shadow-sm">{icon}</span>;
  }

  return <Sparkles className={className} />;
}

export default function FeaturesGrid() {
  const { theme, mounted } = useTheme();
  const isLight = mounted && theme === 'light';
  const { data, isLoading, isError, refetch } = useGetAllFeaturesQuery({ page: 1, limit: 50 });
  const features = data?.data ?? [];

  const cardClass = `group relative rounded-3xl p-7 flex flex-col items-center text-center transition-all duration-300 border ${
    isLight
      ? 'bg-white border-slate-200/90 hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1.5'
      : 'bg-slate-900/80 border-slate-800/90 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-950/40 hover:-translate-y-1.5 backdrop-blur-sm'
  }`;
  const iconBoxClass = `w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-xs transition-transform duration-300 group-hover:scale-110 ${
    isLight ? 'bg-slate-100/90' : 'bg-slate-800/80 border border-slate-700/60'
  }`;

  return (
    <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 scroll-mt-24">
      {/* Section Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
          <span className={isLight ? 'text-slate-900' : 'text-white'}>What Zovion Tech </span>
          <span className="bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">
            Can Do
          </span>
        </h2>
        <p className={`text-sm sm:text-base leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
          Engineered with intelligent personality firmware to transform ordinary workstations into engaging, productive environments.
        </p>
      </div>

      {/* Loading skeleton */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6" aria-busy="true">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={`${cardClass} animate-pulse`}>
              <div className={`${iconBoxClass} opacity-60`} />
              <div className={`h-4 w-2/3 rounded mb-3 ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`} />
              <div className={`h-3 w-full rounded mb-2 ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`} />
              <div className={`h-3 w-4/5 rounded ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`} />
            </div>
          ))}
        </div>
      )}

      {/* Error state */}
      {isError && (
        <div className={`text-center text-sm space-y-4 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
          <p>Couldn&apos;t load features right now.</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-500 border border-indigo-500/30 hover:bg-indigo-500/20 transition-all"
          >
            Try again
          </button>
        </div>
      )}

      {/* Features from API */}
      {!isLoading && !isError && features.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {features.map((item) => (
            <div key={item._id} className={cardClass}>
              <div className={iconBoxClass}>
                <FeatureIcon
                  icon={item.icon}
                  className={`h-7 w-7 ${isLight ? 'text-indigo-600' : 'text-indigo-400'}`}
                />
              </div>

              <h3
                className={`text-base sm:text-lg font-extrabold mb-2.5 tracking-tight transition-colors ${
                  isLight ? 'text-slate-900 group-hover:text-indigo-700' : 'text-white group-hover:text-indigo-400'
                }`}
              >
                {item.title}
              </h3>

              <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {item.des}
              </p>
            </div>
          ))}
        </div>
      )}

      {!isLoading && !isError && features.length === 0 && (
        <p className={`text-center text-sm ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
          No features to show yet.
        </p>
      )}
    </section>
  );
}
