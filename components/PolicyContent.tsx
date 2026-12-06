'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, AlertTriangle } from 'lucide-react';
import { useGetPolicyQuery } from '@/redux/api/policyApi';
import type { PolicyType } from '@/lib/types';

// Content from the admin panel may be rich-text HTML or plain text.
const looksLikeHtml = (s: string) => /<\/?[a-z][\s\S]*>/i.test(s);

export default function PolicyContent({
  type,
  fallbackTitle,
}: {
  type: PolicyType;
  fallbackTitle: string;
}) {
  const { data, isLoading, isError, refetch } = useGetPolicyQuery(type);
  const policy = data?.data;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/70 border border-indigo-800/60 text-indigo-300 text-xs font-semibold">
          <FileText className="h-3.5 w-3.5 text-indigo-400" />
          <span>Legal</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          {policy?.title || fallbackTitle}
        </h1>
        {policy?.updatedAt && (
          <p className="text-sm text-slate-400">
            Last updated:{' '}
            {new Date(policy.updatedAt).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        )}
      </div>

      {/* Body */}
      {isLoading ? (
        <div className="space-y-3 animate-pulse" aria-busy="true">
          <div className="h-4 w-full rounded bg-slate-800" />
          <div className="h-4 w-11/12 rounded bg-slate-800" />
          <div className="h-4 w-4/5 rounded bg-slate-800" />
          <div className="h-4 w-2/3 rounded bg-slate-800" />
        </div>
      ) : isError || !policy ? (
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
          <AlertTriangle className="h-8 w-8 text-rose-400 mx-auto" />
          <p className="text-sm text-slate-400">Couldn&apos;t load this page. Please try again.</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="btn-primary text-sm"
          >
            Retry
          </button>
        </div>
      ) : looksLikeHtml(policy.content) ? (
        <div
          className="policy-content text-sm sm:text-base text-slate-300 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: policy.content }}
        />
      ) : (
        <div className="text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line">
          {policy.content}
        </div>
      )}

      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
        <span>Have a question about this policy?</span>
        <Link href="/contact" className="text-indigo-400 font-semibold hover:underline">
          Contact Our Team →
        </Link>
      </div>
    </div>
  );
}
