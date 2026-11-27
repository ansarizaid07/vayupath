'use client';

import { Info, RotateCcw, Users } from 'lucide-react';
import {
  DEFAULT_HOUSEHOLD_PROFILE,
  estimateDailyPm25Inhalation,
  type CommuteMode,
  type CookingFuel,
  type HouseholdProfile,
} from '@/lib/household';
import type { Language } from '@/lib/i18n';
import { PHASE_B_TRANSLATIONS } from '@/lib/i18nPhaseB';

interface HouseholdProfilerProps {
  profile: HouseholdProfile;
  onChange: (next: HouseholdProfile) => void;
  outdoorPm25: number;
  language: Language;
}

const COMMUTE_MODES: CommuteMode[] = [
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
  const t = PHASE_B_TRANSLATIONS[language].profiler;
  const estimate = estimateDailyPm25Inhalation(profile, outdoorPm25);

  const tierStyles: Record<typeof estimate.riskTier, string> = {
    low: 'border-emerald-300 bg-emerald-50 text-emerald-950',
    moderate: 'border-amber-300 bg-amber-50 text-amber-950',
    elevated: 'border-orange-300 bg-orange-50 text-orange-950',
    high: 'border-red-300 bg-red-50 text-red-950',
  };

  function updateCount(
    key: 'adults' | 'childrenUnder12' | 'seniors60Plus',
    delta: number,
    min: number,
    max: number,
  ) {
    const nextVal = Math.min(max, Math.max(min, profile[key] + delta));
    onChange({ ...profile, [key]: nextVal });
  }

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

      {/* Member Steppers */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {(
          [
            { key: 'adults', label: t.adultsLabel, min: 0, max: 12 },
            { key: 'childrenUnder12', label: t.childrenLabel, min: 0, max: 10 },
            { key: 'seniors60Plus', label: t.seniorsLabel, min: 0, max: 10 },
          ] as const
        ).map((item) => (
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

      {/* Sensitivity, Purifier, Fuel & Commute */}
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

      {/* Indicative Exposure Output */}
      <div className="mt-4 rounded-xl border border-slate-300 bg-slate-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-950">{t.estimateHeading}</h4>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${tierStyles[estimate.riskTier]}`}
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
    </section>
  );
}
