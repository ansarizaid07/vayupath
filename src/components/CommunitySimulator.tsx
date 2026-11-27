'use client';

import { useState } from 'react';
import { Building2, Check, Copy, Share2 } from 'lucide-react';
import { formatHourLabel, type VentilationWindow } from '@/lib/aqi';
import type { CityOption } from '@/lib/cities';
import {
  calculateCommunityImpact,
  formatBilingualSmogAlert,
} from '@/lib/community';
import type { Language, Translations } from '@/lib/i18n';
import { PHASE_B_TRANSLATIONS } from '@/lib/i18nPhaseB';

interface CommunitySimulatorProps {
  city: CityOption;
  cpcbAqi: number;
  cpcbCategoryId: keyof Translations['cpcbCategories'];
  safestWindow: VentilationWindow;
  worstWindow: VentilationWindow;
  language: Language;
  tPhaseA: Translations;
}

export function CommunitySimulator({
  city,
  cpcbAqi,
  cpcbCategoryId,
  safestWindow,
  worstWindow,
  language,
  tPhaseA,
}: CommunitySimulatorProps) {
  const [families, setFamilies] = useState<number>(40);
  const [weeklyTrips, setWeeklyTrips] = useState<number>(4);
  const [copied, setCopied] = useState<boolean>(false);

  const t = PHASE_B_TRANSLATIONS[language].community;
  const impact = calculateCommunityImpact(families, weeklyTrips);

  const safestRange = `${formatHourLabel(safestWindow.startTime)} – ${formatHourLabel(safestWindow.windowEndLabelTime)}`;
  const worstRange = `${formatHourLabel(worstWindow.startTime)} – ${formatHourLabel(worstWindow.windowEndLabelTime)}`;

  const alertMessage = formatBilingualSmogAlert({
    cityNameEn: city.nameEn,
    cityNameHi: city.nameHi,
    cpcbAqi,
    cpcbCategoryEn: tPhaseA.cpcbCategories[cpcbCategoryId].label,
    cpcbCategoryHi:
      language === 'hi'
        ? tPhaseA.cpcbCategories[cpcbCategoryId].label
        : (
            {
              good: 'अच्छा',
              satisfactory: 'संतोषजनक',
              moderate: 'मध्यम',
              poor: 'खराब',
              very_poor: 'बहुत खराब',
              severe: 'गंभीर',
            } as const
          )[cpcbCategoryId],
    safestWindowRange: safestRange,
    worstWindowRange: worstRange,
  });

  async function handleCopyAlert() {
    try {
      await navigator.clipboard.writeText(alertMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      // Fallback textarea selection if clipboard permission is unavailable
      const ta = document.createElement('textarea');
      ta.value = alertMessage;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    }
  }

  async function handleWebShare() {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `VayuPath Alert — ${city.nameEn}`,
          text: alertMessage,
        });
        return;
      } catch {
        // User cancelled or share unsupported; fall back to copy
      }
    }
    await handleCopyAlert();
  }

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

      {/* Interactive Sliders */}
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
            min={10}
            max={200}
            step={5}
            value={families}
            aria-valuetext={`${families} ${t.familiesUnit}`}
            onChange={(e) => setFamilies(Number(e.target.value))}
            className="mt-3 h-2 w-full cursor-pointer accent-slate-900"
          />
          <div className="mt-1 flex justify-between text-[11px] font-semibold text-slate-600 tabular-nums">
            <span>10</span>
            <span>100</span>
            <span>200</span>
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
            min={1}
            max={10}
            step={1}
            value={weeklyTrips}
            aria-valuetext={`${weeklyTrips} ${t.tripsUnit}`}
            onChange={(e) => setWeeklyTrips(Number(e.target.value))}
            className="mt-3 h-2 w-full cursor-pointer accent-slate-900"
          />
          <div className="mt-1 flex justify-between text-[11px] font-semibold text-slate-600 tabular-nums">
            <span>1</span>
            <span>5</span>
            <span>10</span>
          </div>
        </div>
      </div>

      {/* Results */}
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

      {/* Formula breakdown */}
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

      {/* Bilingual Smog Alert Card */}
      <div className="rounded-xl border border-slate-300 bg-slate-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-950">{t.alertCardTitle}</h4>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopyAlert}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
            >
              {copied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? t.copiedAlertButton : t.copyAlertButton}</span>
            </button>
            <button
              type="button"
              onClick={handleWebShare}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.shareAlertButton}</span>
            </button>
          </div>
        </div>

        <pre className="mt-3 max-h-60 overflow-auto rounded-lg border border-slate-200 bg-white p-3 font-sans text-xs leading-relaxed whitespace-pre-wrap text-slate-900">
          {alertMessage}
        </pre>
      </div>
    </section>
  );
}
