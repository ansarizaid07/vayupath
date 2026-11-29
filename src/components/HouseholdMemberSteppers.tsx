'use client';

import { HOUSEHOLD_LIMITS } from '@/constants/household';
import type { HouseholdProfile } from '@/types/household';
import type { AppTranslations } from '@/types/i18n';

interface HouseholdMemberSteppersProps {
  profile: HouseholdProfile;
  onChange: (next: HouseholdProfile) => void;
  t: AppTranslations['profiler'];
}

export function HouseholdMemberSteppers({
  profile,
  onChange,
  t,
}: HouseholdMemberSteppersProps) {
  function updateCount(
    key: 'adults' | 'childrenUnder12' | 'seniors60Plus',
    delta: number,
    min: number,
    max: number,
  ): void {
    const nextVal = Math.min(max, Math.max(min, profile[key] + delta));
    onChange({ ...profile, [key]: nextVal });
  }

  const rows = [
    {
      key: 'adults',
      label: t.adultsLabel,
      min: 0,
      max: HOUSEHOLD_LIMITS.maxAdults,
    },
    {
      key: 'childrenUnder12',
      label: t.childrenLabel,
      min: 0,
      max: HOUSEHOLD_LIMITS.maxChildren,
    },
    {
      key: 'seniors60Plus',
      label: t.seniorsLabel,
      min: 0,
      max: HOUSEHOLD_LIMITS.maxSeniors,
    },
  ] as const;

  return (
    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {rows.map((item) => (
        <div
          key={item.key}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
        >
          <span className="text-sm font-semibold text-slate-900">
            {item.label}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`${item.label} -`}
              onClick={() => updateCount(item.key, -1, item.min, item.max)}
              disabled={profile[item.key] <= item.min}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-base font-bold text-slate-900 hover:bg-slate-100 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-slate-950"
            >
              −
            </button>
            <span className="w-5 text-center text-sm font-bold text-slate-950 tabular-nums">
              {profile[item.key]}
            </span>
            <button
              type="button"
              aria-label={`${item.label} +`}
              onClick={() => updateCount(item.key, 1, item.min, item.max)}
              disabled={profile[item.key] >= item.max}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-base font-bold text-slate-900 hover:bg-slate-100 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-slate-950"
            >
              +
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
