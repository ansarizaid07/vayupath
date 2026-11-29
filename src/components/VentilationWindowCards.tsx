'use client';

import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import type { VentilationWindow } from '@/types/aqi';
import type { AppTranslations } from '@/types/i18n';

interface VentilationWindowCardsProps {
  safestWindow: VentilationWindow;
  worstWindow: VentilationWindow;
  safestRangeText: string;
  worstRangeText: string;
  t: AppTranslations;
}

export function VentilationWindowCards({
  safestWindow,
  worstWindow,
  safestRangeText,
  worstRangeText,
  t,
}: VentilationWindowCardsProps) {
  return (
    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-950">
        <div className="flex items-center gap-2">
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-emerald-800"
            aria-hidden="true"
          />
          <h3 className="text-sm font-bold">{t.safestWindowTitle}</h3>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xl font-extrabold tabular-nums">
          <Clock className="h-4 w-4 text-emerald-800" aria-hidden="true" />
          <span>{safestRangeText}</span>
        </p>
        <p className="mt-1 text-xs font-semibold text-emerald-900 tabular-nums">
          {t.avgPm25Label}: {safestWindow.averagePm25} µg/m³ · {t.cpcbLabel} ~
          {safestWindow.averageCpcbAqi} · {t.usEpaLabel} ~
          {safestWindow.averageUsEpaAqi}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-emerald-950">
          {t.safestWindowHint}
        </p>
      </div>

      <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-950">
        <div className="flex items-center gap-2">
          <AlertTriangle
            className="h-5 w-5 shrink-0 text-red-800"
            aria-hidden="true"
          />
          <h3 className="text-sm font-bold">{t.worstWindowTitle}</h3>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xl font-extrabold tabular-nums">
          <Clock className="h-4 w-4 text-red-800" aria-hidden="true" />
          <span>{worstRangeText}</span>
        </p>
        <p className="mt-1 text-xs font-semibold text-red-900 tabular-nums">
          {t.avgPm25Label}: {worstWindow.averagePm25} µg/m³ · {t.cpcbLabel} ~
          {worstWindow.averageCpcbAqi} · {t.usEpaLabel} ~
          {worstWindow.averageUsEpaAqi}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-red-950">
          {t.worstWindowHint}
        </p>
      </div>
    </div>
  );
}
