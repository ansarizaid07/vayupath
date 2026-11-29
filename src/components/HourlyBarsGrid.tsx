'use client';

import { getCpcbTone } from '@/lib/i18n';
import type { HourlyChartDatum } from '@/types/aqi';
import type { AppTranslations } from '@/types/i18n';

interface HourlyBarsGridProps {
  hours: HourlyChartDatum[];
  maxBarValue: number;
  selectedIndex: number;
  onSelectHour: (index: number) => void;
  t: AppTranslations;
}

export function HourlyBarsGrid({
  hours,
  maxBarValue,
  selectedIndex,
  onSelectHour,
  t,
}: HourlyBarsGridProps) {
  return (
    <div
      role="region"
      aria-label={t.rhythmHeading}
      className="mt-3 overflow-x-auto pb-2"
    >
      <div className="flex h-48 min-w-[540px] items-end gap-1 rounded-xl border border-slate-200 bg-slate-50/70 px-3 pt-6 pb-3">
        {hours.map((hour) => {
          const heightPct = Math.max(
            10,
            Math.round((hour.pm2_5 / maxBarValue) * 100),
          );
          const tone = getCpcbTone(hour.cpcbCategory);
          const isSelected = hour.index === selectedIndex;

          let ringClass = '';
          if (hour.isSafestWindow) {
            ringClass = 'ring-2 ring-emerald-700 ring-offset-1';
          } else if (hour.isWorstWindow) {
            ringClass = 'ring-2 ring-red-700 ring-offset-1';
          }

          const barColor = hour.isSafestWindow
            ? '#047857'
            : hour.isWorstWindow
              ? '#b91c1c'
              : tone.barHex;

          return (
            <div
              key={hour.time}
              className="group relative flex h-full flex-1 flex-col items-center justify-end"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 z-10 hidden whitespace-nowrap rounded-md bg-slate-950 px-2 py-1 text-[11px] font-semibold text-white shadow-md group-hover:block group-focus-within:block"
              >
                {hour.hourLabel}: {hour.pm2_5} µg/m³
              </div>

              <button
                type="button"
                onClick={() => onSelectHour(hour.index)}
                onMouseEnter={() => onSelectHour(hour.index)}
                onFocus={() => onSelectHour(hour.index)}
                aria-pressed={isSelected}
                aria-label={`${t.chartBarAriaPrefix} ${hour.hourLabel}: PM2.5 ${hour.pm2_5} µg/m³, ${t.cpcbLabel} ${hour.cpcbAqi}, ${t.usEpaLabel} ${hour.usEpaAqi}`}
                className="flex h-full w-full items-end justify-center rounded-t focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
              >
                <span
                  style={{ height: `${heightPct}%`, backgroundColor: barColor }}
                  className={`block w-full rounded-t-md transition-opacity ${ringClass} ${
                    isSelected
                      ? 'opacity-100 brightness-110'
                      : 'opacity-85 hover:opacity-100'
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
  );
}
