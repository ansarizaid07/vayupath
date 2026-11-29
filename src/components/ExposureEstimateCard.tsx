'use client';

import { Info } from 'lucide-react';
import type {
  ExposureRiskTier,
  HouseholdExposureEstimate,
} from '@/types/household';
import type { AppTranslations } from '@/types/i18n';

interface ExposureEstimateCardProps {
  estimate: HouseholdExposureEstimate;
  t: AppTranslations['profiler'];
}

const TIER_STYLES: Record<ExposureRiskTier, string> = {
  low: 'border-emerald-300 bg-emerald-50 text-emerald-950',
  moderate: 'border-amber-300 bg-amber-50 text-amber-950',
  elevated: 'border-orange-300 bg-orange-50 text-orange-950',
  high: 'border-red-300 bg-red-50 text-red-950',
};

export function ExposureEstimateCard({
  estimate,
  t,
}: ExposureEstimateCardProps) {
  return (
    <div className="mt-4 rounded-xl border border-slate-300 bg-slate-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-slate-950">
          {t.estimateHeading}
        </h4>
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${TIER_STYLES[estimate.riskTier]}`}
        >
          {t.riskTierLabel}: {t.riskTiers[estimate.riskTier]}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <p className="text-[11px] font-semibold text-slate-600">
            {t.effective24hLabel}
          </p>
          <p className="mt-1 text-lg font-extrabold text-slate-950 tabular-nums">
            {estimate.effective24hPm25} µg/m³
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <p className="text-[11px] font-semibold text-slate-600">
            {t.indoorPmLabel}
          </p>
          <p className="mt-1 text-lg font-extrabold text-slate-950 tabular-nums">
            {estimate.indoorPm25} µg/m³
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <p className="text-[11px] font-semibold text-slate-600">
            {t.dailyMassLabel}
          </p>
          <p className="mt-1 text-lg font-extrabold text-slate-950 tabular-nums">
            ~{estimate.estimatedDailyMicrograms} µg/day
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <p className="text-[11px] font-semibold text-slate-600">
            {t.cigaretteEqLabel}
          </p>
          <p className="mt-1 text-lg font-extrabold text-slate-950 tabular-nums">
            ~{estimate.berkeleyEarthCigaretteEq} / day
          </p>
          <p className="text-[11px] font-medium text-slate-600 tabular-nums">
            {estimate.whoGuidelineRatio}× ({t.whoRatioLabel})
          </p>
        </div>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-xs font-medium text-slate-700">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
        <span>{t.educationalDisclaimer}</span>
      </p>
    </div>
  );
}
