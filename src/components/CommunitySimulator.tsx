'use client';

import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { COMMUNITY_LIMITS } from '@/constants/community';
import { formatHourLabel } from '@/lib/aqi';
import {
  calculateCommunityImpact,
  formatBilingualSmogAlert,
} from '@/lib/community';
import { getCpcbCategoryLabel, TRANSLATIONS } from '@/lib/i18n';
import type {
  CityOption,
  CpcbCategoryId,
  VentilationWindow,
} from '@/types/aqi';
import type { Language } from '@/types/i18n';
import { SmogAlertCard } from './SmogAlertCard';

interface CommunitySimulatorProps {
  city: CityOption;
  cpcbAqi: number;
  cpcbCategoryId: CpcbCategoryId;
  safestWindow: VentilationWindow;
  worstWindow: VentilationWindow;
  language: Language;
}

export function CommunitySimulator({
  city,
  cpcbAqi,
  cpcbCategoryId,
  safestWindow,
  worstWindow,
  language,
}: CommunitySimulatorProps) {
  const [families, setFamilies] = useState<number>(
    COMMUNITY_LIMITS.defaultFamilies,
  );
  const [weeklyTrips, setWeeklyTrips] = useState<number>(
    COMMUNITY_LIMITS.defaultWeeklyTrips,
  );

  const t = TRANSLATIONS[language].community;
  const impact = calculateCommunityImpact(families, weeklyTrips);

  const safestRange = `${formatHourLabel(safestWindow.startTime)} – ${formatHourLabel(safestWindow.windowEndLabelTime)}`;
  const worstRange = `${formatHourLabel(worstWindow.startTime)} – ${formatHourLabel(worstWindow.windowEndLabelTime)}`;

  const alertMessage = formatBilingualSmogAlert({
    cityNameEn: city.nameEn,
    cityNameHi: city.nameHi,
    cpcbAqi,
    cpcbCategoryEn: getCpcbCategoryLabel(cpcbCategoryId, 'en'),
    cpcbCategoryHi: getCpcbCategoryLabel(cpcbCategoryId, 'hi'),
    safestWindowRange: safestRange,
    worstWindowRange: worstRange,
  });

  return (
    <section
      aria-labelledby="community-simulator-heading"
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
    >
      <div className="flex items-start gap-2.5">
        <Building2
          className="mt-0.5 h-5 w-5 shrink-0 text-slate-800"
          aria-hidden="true"
        />
        <div>
          <h3
            id="community-simulator-heading"
            className="text-lg font-bold text-slate-950"
          >
            {t.heading}
          </h3>
          <p className="text-xs text-slate-700 sm:text-sm">{t.subheading}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="rwa-families-slider"
              className="text-sm font-bold text-slate-950"
            >
              {t.familiesLabel}
            </label>
            <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white tabular-nums">
              {families} {t.familiesUnit}
            </span>
          </div>
          <input
            id="rwa-families-slider"
            type="range"
            min={COMMUNITY_LIMITS.minFamilies}
            max={COMMUNITY_LIMITS.maxFamilies}
            step={COMMUNITY_LIMITS.familiesStep}
            value={families}
            aria-valuetext={`${families} ${t.familiesUnit}`}
            onChange={(e) => setFamilies(Number(e.target.value))}
            className="mt-3 h-2 w-full cursor-pointer accent-slate-900"
          />
          <div className="mt-1 flex justify-between text-[11px] font-semibold text-slate-600 tabular-nums">
            <span>{COMMUNITY_LIMITS.minFamilies}</span>
            <span>100</span>
            <span>{COMMUNITY_LIMITS.maxFamilies}</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="rwa-trips-slider"
              className="text-sm font-bold text-slate-950"
            >
              {t.tripsLabel}
            </label>
            <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white tabular-nums">
              {weeklyTrips} {t.tripsUnit}
            </span>
          </div>
          <input
            id="rwa-trips-slider"
            type="range"
            min={COMMUNITY_LIMITS.minTrips}
            max={COMMUNITY_LIMITS.maxTrips}
            step={COMMUNITY_LIMITS.tripsStep}
            value={weeklyTrips}
            aria-valuetext={`${weeklyTrips} ${t.tripsUnit}`}
            onChange={(e) => setWeeklyTrips(Number(e.target.value))}
            className="mt-3 h-2 w-full cursor-pointer accent-slate-900"
          />
          <div className="mt-1 flex justify-between text-[11px] font-semibold text-slate-600 tabular-nums">
            <span>{COMMUNITY_LIMITS.minTrips}</span>
            <span>5</span>
            <span>{COMMUNITY_LIMITS.maxTrips}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-950">
          <p className="text-xs font-semibold text-emerald-900">
            {t.co2SavedLabel}
          </p>
          <p className="mt-1 text-3xl font-extrabold tabular-nums">
            {impact.monthlyCo2SavedKg.toLocaleString('en-IN')} kg
          </p>
        </div>
        <div className="rounded-xl border border-teal-300 bg-teal-50 p-4 text-teal-950">
          <p className="text-xs font-semibold text-teal-900">
            {t.pm25AvoidedLabel}
          </p>
          <p className="mt-1 text-3xl font-extrabold tabular-nums">
            {impact.monthlyTailpipePm25AvoidedG.toLocaleString('en-IN')} g
          </p>
        </div>
        <div className="rounded-xl border border-slate-300 bg-slate-50 p-4 text-slate-950">
          <p className="text-xs font-semibold text-slate-700">
            {t.tripsAvoidedLabel}
          </p>
          <p className="mt-1 text-3xl font-extrabold tabular-nums">
            {impact.monthlyTripsAvoided.toLocaleString('en-IN')}
          </p>
          <p className="text-xs font-medium text-slate-700 tabular-nums">
            ({impact.monthlyDistanceKmAvoided.toLocaleString('en-IN')} km)
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-800">
        <p className="font-bold text-slate-950">{t.formulaTitle}</p>
        <p className="mt-1 font-mono text-[11px] text-slate-800">
          Monthly Distance = {impact.families} families ×{' '}
          {impact.weeklyTripsReplaced} trips/wk ×{' '}
          {impact.constants.weeksPerMonth} wks × {impact.constants.avgTripKm}{' '}
          km/trip = {impact.monthlyDistanceKmAvoided.toLocaleString('en-IN')} km
        </p>
        <p className="mt-1 font-mono text-[11px] text-slate-800">
          CO₂ Saved = {impact.monthlyDistanceKmAvoided} km ×{' '}
          {impact.constants.co2KgPerKm} kg/km = {impact.monthlyCo2SavedKg} kg
          &nbsp;|&nbsp; Tailpipe PM2.5 Avoided ={' '}
          {impact.monthlyDistanceKmAvoided} km ×{' '}
          {impact.constants.pm25GramsPerKm} g/km ={' '}
          {impact.monthlyTailpipePm25AvoidedG} g
        </p>
      </div>

      <SmogAlertCard
        cityNameEn={city.nameEn}
        alertMessage={alertMessage}
        t={t}
      />
    </section>
  );
}
