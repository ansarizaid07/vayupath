'use client';

import type { AppTranslations } from '@/types/i18n';
import type { RoomAchResult } from '@/types/indoor';

interface AchResultCardProps {
  achResult: RoomAchResult | null;
  t: AppTranslations['indoor'];
}

export function AchResultCard({ achResult, t }: AchResultCardProps) {
  if (!achResult) {
    return (
      <p role="alert" className="text-sm font-semibold text-red-800">
        {t.invalidDimensions}
      </p>
    );
  }

  return (
    <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-950">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <p className="text-xs font-semibold text-emerald-900">
            {t.achResultLabel}
          </p>
          <p className="mt-1 text-3xl font-extrabold tabular-nums">
            {achResult.ach} ACH
          </p>
          <span className="mt-1 inline-block rounded-full border border-emerald-400 bg-white px-2.5 py-0.5 text-xs font-bold text-emerald-950">
            {t.ratings[achResult.rating]}
          </span>
        </div>
        <div>
          <p className="text-xs font-semibold text-emerald-900">
            {t.timeTo80Label}
          </p>
          <p className="mt-1 text-3xl font-extrabold tabular-nums">
            ~{achResult.minutesTo80PercentReduction} {t.minutesUnit}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold text-emerald-900">
            {t.roomVolumeLabel}
          </p>
          <p className="mt-1 text-lg font-bold tabular-nums">
            {achResult.volumeFt3} ft³ ({achResult.volumeM3} m³)
          </p>
          <p className="text-xs font-medium text-emerald-900 tabular-nums">
            CADR: {achResult.cadrCfm} CFM ({achResult.cadrM3h} m³/h)
          </p>
        </div>
      </div>
      <p className="mt-3 text-xs font-medium text-emerald-900">
        {t.targetAchHint}
      </p>
    </div>
  );
}
