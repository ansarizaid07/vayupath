'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { formatHourLabel, type AirRhythmAnalysis } from '@/lib/aqi';
import { getCpcbTone, type Language, type Translations } from '@/lib/i18n';

interface AirRhythmChartProps {
  analysis: AirRhythmAnalysis;
  language: Language;
  t: Translations;
}

export function AirRhythmChart({ analysis, language, t }: AirRhythmChartProps) {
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

      {/* Safest vs Worst 2-hour window cards */}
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
            {t.avgPm25Label}: {analysis.safestWindow.averagePm25} µg/m³ ·{' '}
            {t.cpcbLabel} ~{analysis.safestWindow.averageCpcbAqi} ·{' '}
            {t.usEpaLabel} ~{analysis.safestWindow.averageUsEpaAqi}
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
            {t.avgPm25Label}: {analysis.worstWindow.averagePm25} µg/m³ ·{' '}
            {t.cpcbLabel} ~{analysis.worstWindow.averageCpcbAqi} ·{' '}
            {t.usEpaLabel} ~{analysis.worstWindow.averageUsEpaAqi}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-red-950">
            {t.worstWindowHint}
          </p>
        </div>
      </div>

      {/* Interactive Selected Hour Inspector (acts as accessible tooltip + detail bar) */}
      <div className="mt-5">
        <p className="text-xs font-medium text-slate-700">{t.chartInstruction}</p>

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

        {/* Responsive 24-hour Bar Chart */}
        <div
          role="region"
          aria-label={t.rhythmHeading}
          className="mt-3 overflow-x-auto pb-2"
        >
          <div className="flex h-48 min-w-[540px] items-end gap-1 rounded-xl border border-slate-200 bg-slate-50/70 px-3 pt-6 pb-3">
            {analysis.hours.map((hour) => {
              const heightPct = Math.max(
                10,
                Math.round((hour.pm2_5 / maxBarValue) * 100),
              );
              const tone = getCpcbTone(hour.cpcbCategory);
              const isSelected = hour.index === safeIndex;

              let ringClass = '';
              if (hour.isSafestWindow) {
                ringClass = 'ring-2 ring-emerald-700 ring-offset-1';
              } else if (hour.isWorstWindow) {
                ringClass = 'ring-2 ring-red-700 ring-offset-1';
              }

              return (
                <div
                  key={hour.time}
                  className="group relative flex h-full flex-1 flex-col items-center justify-end"
                >
                  {/* Hover/Focus floating tooltip */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-2 z-10 hidden whitespace-nowrap rounded-md bg-slate-950 px-2 py-1 text-[11px] font-semibold text-white shadow-md ${
                      isSelected ? 'group-hover:block group-focus-within:block' : 'group-hover:block group-focus-within:block'
                    }`}
                  >
                    {hour.hourLabel}: {hour.pm2_5} µg/m³
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveIndex(hour.index)}
                    onMouseEnter={() => setActiveIndex(hour.index)}
                    onFocus={() => setActiveIndex(hour.index)}
                    aria-pressed={isSelected}
                    aria-label={`${t.chartBarAriaPrefix} ${hour.hourLabel}: PM2.5 ${hour.pm2_5} µg/m³, ${t.cpcbLabel} ${hour.cpcbAqi}, ${t.usEpaLabel} ${hour.usEpaAqi}`}
                    className="flex h-full w-full items-end justify-center rounded-t focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
                  >
                    <span
                      style={{
                        height: `${heightPct}%`,
                        backgroundColor: hour.isSafestWindow
                          ? '#047857'
                          : hour.isWorstWindow
                            ? '#b91c1c'
                            : tone.barHex,
                      }}
                      className={`block w-full rounded-t-md transition-opacity ${ringClass} ${
                        isSelected ? 'opacity-100 brightness-110' : 'opacity-85 hover:opacity-100'
                      }`}
                    />
                  </button>

                  <span
                    aria-hidden="true"
                    className={`mt-1.5 text-[10px] font-semibold tabular-nums ${
                      isSelected ? 'text-slate-950 underline' : 'text-slate-700'
                    }`}
                  >
                    {hour.index % 3 === 0 ? hour.hourLabel.replace(' ', '') : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible text summary */}
      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-800 sm:text-sm">
        <strong className="font-bold text-slate-950">
          {t.chartSummaryTitle}:{' '}
        </strong>
        {language === 'hi' ? (
          <span>
            अगले 24 घंटों में PM2.5 का स्तर {analysis.minPm25} से{' '}
            {analysis.maxPm25} µg/m³ (औसत {analysis.averagePm25} µg/m³) के बीच
            रहेगा। सबसे साफ़ 2-घंटे का वेंटिलेशन समय {safestRangeText} (औसत{' '}
            {analysis.safestWindow.averagePm25} µg/m³) और सबसे भारी स्मॉग समय{' '}
            {worstRangeText} (औसत {analysis.worstWindow.averagePm25} µg/m³)
            अनुमानित है।
          </span>
        ) : (
          <span>
            Over the next 24 hours, PM2.5 ranges from {analysis.minPm25} to{' '}
            {analysis.maxPm25} µg/m³ (24h average {analysis.averagePm25} µg/m³).
            Cleanest 2-hour ventilation window is {safestRangeText} (avg{' '}
            {analysis.safestWindow.averagePm25} µg/m³); peak smog window is{' '}
            {worstRangeText} (avg {analysis.worstWindow.averagePm25} µg/m³).
          </span>
        )}
      </div>
    </section>
  );
}
