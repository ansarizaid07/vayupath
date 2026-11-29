'use client';

import { POLLUTANT_DISPLAY_ORDER } from '@/constants/aqi';
import type { CpcbAqiResult } from '@/types/aqi';
import type { AppTranslations } from '@/types/i18n';

interface PollutantGridProps {
  cpcb: CpcbAqiResult | null;
  t: AppTranslations;
}

export function PollutantGrid({ cpcb, t }: PollutantGridProps) {
  const subIndexMap = new Map(
    (cpcb?.subIndices ?? []).map((item) => [item.pollutant, item]),
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
      <h3 className="text-sm font-bold text-slate-950">
        {t.pollutantBreakdownHeading}
      </h3>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {POLLUTANT_DISPLAY_ORDER.map((key) => {
          const item = subIndexMap.get(key);
          const isDominant = cpcb?.dominantPollutant === key;
          return (
            <div
              key={key}
              className={`rounded-xl border p-3 ${
                isDominant
                  ? 'border-slate-900 bg-slate-50'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-bold text-slate-950">
                  {t.pollutants[key].short}
                </span>
                {item && (
                  <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-bold text-slate-900 tabular-nums">
                    {item.subIndex}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-base font-bold text-slate-950 tabular-nums">
                {item ? `${item.concentration} ${item.unit}` : t.unavailable}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-slate-700">
                {t.pollutants[key].name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
