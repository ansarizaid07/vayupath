'use client';

import { useState } from 'react';
import { formatHourLabel } from '@/lib/aqi';
import { format24hSummaryText } from '@/lib/i18n';
import type { AirRhythmAnalysis } from '@/types/aqi';
import type { AppTranslations, Language } from '@/types/i18n';
import { HourlyBarsGrid } from './HourlyBarsGrid';
import { VentilationWindowCards } from './VentilationWindowCards';

interface AirRhythmChartProps {
  analysis: AirRhythmAnalysis;
  language: Language;
  t: AppTranslations;
}

export function AirRhythmChart({
  analysis,
  language,
  t,
}: AirRhythmChartProps) {
  const [activeIndex, setActiveIndex] = useState<number>(
    analysis.safestWindow.startIndex,
  );

  const safeIndex = Math.min(activeIndex, analysis.hours.length - 1);
  const selectedHour = analysis.hours[safeIndex];
  const maxBarValue = Math.max(analysis.maxPm25, 30);

  const safestRangeText = `${formatHourLabel(analysis.safestWindow.startTime)} – ${formatHourLabel(analysis.safestWindow.windowEndLabelTime)}`;
  const worstRangeText = `${formatHourLabel(analysis.worstWindow.startTime)} – ${formatHourLabel(analysis.worstWindow.windowEndLabelTime)}`;

  return (
    <section
      aria-labelledby="rhythm-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-1">
        <h2
          id="rhythm-heading"
          className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl"
        >
          {t.rhythmHeading}
        </h2>
        <p className="text-sm text-slate-700">{t.rhythmSubheading}</p>
      </div>

      <VentilationWindowCards
        safestWindow={analysis.safestWindow}
        worstWindow={analysis.worstWindow}
        safestRangeText={safestRangeText}
        worstRangeText={worstRangeText}
        t={t}
      />

      <div className="mt-5">
        <p className="text-xs font-medium text-slate-700">
          {t.chartInstruction}
        </p>

        {selectedHour && (
          <div
            role="status"
            aria-live="polite"
            aria-label={t.selectedHourLabel}
            className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm"
          >
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-950 tabular-nums">
                {selectedHour.hourLabel}
              </span>
              {selectedHour.isSafestWindow && (
                <span className="rounded-full border border-emerald-300 bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-950">
                  {t.safestWindowTitle}
                </span>
              )}
              {selectedHour.isWorstWindow && (
                <span className="rounded-full border border-red-300 bg-red-100 px-2 py-0.5 text-xs font-bold text-red-950">
                  {t.worstWindowTitle}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-900 tabular-nums sm:text-sm">
              <span>PM2.5: {selectedHour.pm2_5} µg/m³</span>
              <span>
                {t.cpcbLabel}: {selectedHour.cpcbAqi} (
                {t.cpcbCategories[selectedHour.cpcbCategory].label})
              </span>
              <span>
                {t.usEpaLabel}: {selectedHour.usEpaAqi} (
                {t.usEpaCategories[selectedHour.usEpaCategory].label})
              </span>
            </div>
          </div>
        )}

        <HourlyBarsGrid
          hours={analysis.hours}
          maxBarValue={maxBarValue}
          selectedIndex={safeIndex}
          onSelectHour={setActiveIndex}
          t={t}
        />
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-800 sm:text-sm">
        <strong className="font-bold text-slate-950">
          {t.chartSummaryTitle}:{' '}
        </strong>
        <span>
          {format24hSummaryText(
            analysis,
            safestRangeText,
            worstRangeText,
            language,
          )}
        </span>
      </div>
    </section>
  );
}
