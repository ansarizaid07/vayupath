'use client';

import { useId, useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import type { AppTranslations } from '@/types/i18n';

interface AqiExplainerCardProps {
  t: AppTranslations;
}

export function AqiExplainerCard({ t }: AqiExplainerCardProps) {
  const [explainerOpen, setExplainerOpen] = useState(false);
  const explainerContentId = useId();

  return (
    <div className="rounded-2xl border border-slate-300 bg-white shadow-xs">
      <button
        type="button"
        aria-expanded={explainerOpen}
        aria-controls={explainerContentId}
        onClick={() => setExplainerOpen((prev) => !prev)}
        className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold text-slate-950 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 sm:px-5"
      >
        <span className="flex items-center gap-2">
          <Info className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
          <span>{t.explainerToggleTitle}</span>
        </span>
        {explainerOpen ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
        )}
      </button>

      {explainerOpen && (
        <div
          id={explainerContentId}
          className="border-t border-slate-200 px-4 py-4 text-sm text-slate-800 sm:px-5"
        >
          <p className="font-medium text-slate-900">{t.explainerIntro}</p>
          <ul className="mt-3 space-y-2.5">
            {t.explainerPoints.map((point) => (
              <li
                key={point.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                <p className="font-bold text-slate-950">{point.title}</p>
                <p className="mt-1 text-slate-800">{point.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs font-medium text-slate-700">
            {t.explainerDisclaimer}
          </p>
        </div>
      )}
    </div>
  );
}
