'use client';

import { RotateCcw, Users } from 'lucide-react';
import { DEFAULT_HOUSEHOLD_PROFILE } from '@/constants/household';
import { estimateDailyPm25Inhalation } from '@/lib/household';
import { TRANSLATIONS } from '@/lib/i18n';
import type {
  CommuteMode,
  CookingFuel,
  HouseholdProfile,
} from '@/types/household';
import type { Language } from '@/types/i18n';
import { ExposureEstimateCard } from './ExposureEstimateCard';
import { HouseholdMemberSteppers } from './HouseholdMemberSteppers';

interface HouseholdProfilerProps {
  profile: HouseholdProfile;
  onChange: (next: HouseholdProfile) => void;
  outdoorPm25: number;
  language: Language;
}

const COMMUTE_MODES: readonly CommuteMode[] = [
  'car',
  'two_wheeler',
  'public_transit',
  'walk_cycle',
  'wfh',
];

export function HouseholdProfiler({
  profile,
  onChange,
  outdoorPm25,
  language,
}: HouseholdProfilerProps) {
  const t = TRANSLATIONS[language].profiler;
  const estimate = estimateDailyPm25Inhalation(profile, outdoorPm25);

  return (
    <section
      aria-labelledby="household-profiler-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-slate-800" aria-hidden="true" />
          <div>
            <h3
              id="household-profiler-heading"
              className="text-base font-bold text-slate-950 sm:text-lg"
            >
              {t.heading}
            </h3>
            <p className="text-xs font-medium text-slate-600">{t.savedNote}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onChange({ ...DEFAULT_HOUSEHOLD_PROFILE })}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.resetButton}</span>
        </button>
      </div>

      <HouseholdMemberSteppers profile={profile} onChange={onChange} t={t} />

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <input
            type="checkbox"
            checked={profile.asthmaOrRespiratorySensitivity}
            onChange={(e) =>
              onChange({
                ...profile,
                asthmaOrRespiratorySensitivity: e.target.checked,
              })
            }
            className="mt-0.5 h-5 w-5 rounded border-slate-400 text-slate-900 focus:ring-slate-950"
          />
          <div>
            <span className="block text-sm font-semibold text-slate-950">
              {t.sensitivityLabel}
            </span>
            <span className="block text-xs text-slate-700">
              {t.sensitivityHint}
            </span>
          </div>
        </label>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-bold text-slate-800 uppercase">
            {t.purifierLabel}
          </p>
          <div className="mt-2 flex gap-2" role="group" aria-label={t.purifierLabel}>
            {[true, false].map((val) => (
              <button
                key={String(val)}
                type="button"
                aria-pressed={profile.hasAirPurifier === val}
                onClick={() => onChange({ ...profile, hasAirPurifier: val })}
                className={`min-h-[36px] flex-1 rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-slate-950 ${
                  profile.hasAirPurifier === val
                    ? 'border-slate-950 bg-slate-900 text-white'
                    : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100'
                }`}
              >
                {val ? t.yesLabel : t.noLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-bold text-slate-800 uppercase">
            {t.cookingLabel}
          </p>
          <div className="mt-2 flex gap-2" role="group" aria-label={t.cookingLabel}>
            {(['lpg_induction', 'biomass'] as CookingFuel[]).map((fuel) => (
              <button
                key={fuel}
                type="button"
                aria-pressed={profile.cookingFuel === fuel}
                onClick={() => onChange({ ...profile, cookingFuel: fuel })}
                className={`min-h-[36px] flex-1 rounded-lg border px-3 py-1.5 text-xs font-semibold sm:text-sm transition-colors focus-visible:outline-2 focus-visible:outline-slate-950 ${
                  profile.cookingFuel === fuel
                    ? 'border-slate-950 bg-slate-900 text-white'
                    : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100'
                }`}
              >
                {t.cookingOptions[fuel]}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <label
            htmlFor="commute-select"
            className="block text-xs font-bold text-slate-800 uppercase"
          >
            {t.commuteLabel}
          </label>
          <select
            id="commute-select"
            value={profile.commuteMode}
            onChange={(e) =>
              onChange({
                ...profile,
                commuteMode: e.target.value as CommuteMode,
              })
            }
            className="mt-2 min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-950 focus:border-slate-950 focus:outline-2 focus:outline-slate-950"
          >
            {COMMUTE_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {t.commuteOptions[mode]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ExposureEstimateCard estimate={estimate} t={t} />
    </section>
  );
}
