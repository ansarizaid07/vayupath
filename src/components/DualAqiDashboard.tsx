'use client';

import { useId, useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import {
  formatHourLabel,
  type CpcbAqiResult,
  type PollutantKey,
  type UsEpaAqiResult,
} from '@/lib/aqi';
import { getCpcbTone, getUsEpaTone, type Translations } from '@/lib/i18n';

interface DualAqiDashboardProps {
  cpcb: CpcbAqiResult | null;
  usEpa: UsEpaAqiResult | null;
  currentTimeIso: string;
  timezoneLabel: string;
  t: Translations;
}

const POLLUTANT_ORDER: PollutantKey[] = [
  'pm2_5',
  'pm10',
  'no2',
  'so2',
  'co',
  'o3',
];

export function DualAqiDashboard({
  cpcb,
  usEpa,
  currentTimeIso,
  timezoneLabel,
  t,
}: DualAqiDashboardProps) {
  const [explainerOpen, setExplainerOpen] = useState(false);
  const explainerContentId = useId();

  const cpcbTone = cpcb ? getCpcbTone(cpcb.category) : null;
  const usEpaTone = usEpa ? getUsEpaTone(usEpa.category) : null;

  const subIndexMap = new Map(
    (cpcb?.subIndices ?? []).map((item) => [item.pollutant, item]),
  );

  return (
    <section aria-label="Dual-standard air quality overview" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-700">
        <span>{t.modeledDataNote}</span>
        <span>
          {t.localTimeLabel}:{' '}
          <strong className="font-semibold text-slate-950">
            {formatHourLabel(currentTimeIso)} ({timezoneLabel})
          </strong>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* India CPCB AQI Card */}
        <article
          aria-labelledby="cpcb-card-title"
          className={`overflow-hidden rounded-2xl border bg-white shadow-xs ${
            cpcbTone ? cpcbTone.cardBorder : 'border-slate-200'
          }`}
        >
          <div
            className={`h-2 w-full ${cpcbTone ? cpcbTone.accentBar : 'bg-slate-400'}`}
            aria-hidden="true"
          />
          <div className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="cpcb-card-title"
                  className="text-base font-bold text-slate-950 sm:text-lg"
                >
                  {t.cpcbCardTitle}
                </h2>
                <p className="text-xs font-medium text-slate-700">
                  {t.cpcbCardSubtitle}
                </p>
              </div>
              {cpcb && cpcbTone && (
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${cpcbTone.badgeBg} ${cpcbTone.badgeText} ${cpcbTone.badgeBorder}`}
                >
                  {t.cpcbCategories[cpcb.category].label}
                </span>
              )}
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <p className="text-5xl font-extrabold tracking-tight text-slate-950 tabular-nums">
                {cpcb ? cpcb.aqi : t.unavailable}
              </p>
              {cpcb && (
                <p className="text-sm font-medium text-slate-700">
                  {t.dominantPollutantLabel}:{' '}
                  <strong className="font-bold text-slate-950">
                    {t.pollutants[cpcb.dominantPollutant].short}
                  </strong>
                </p>
              )}
            </div>

            {cpcb && (
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                {t.cpcbCategories[cpcb.category].guidance}
              </p>
            )}
          </div>
        </article>

        {/* US EPA AQI Card */}
        <article
          aria-labelledby="usepa-card-title"
          className={`overflow-hidden rounded-2xl border bg-white shadow-xs ${
            usEpaTone ? usEpaTone.cardBorder : 'border-slate-200'
          }`}
        >
          <div
            className={`h-2 w-full ${usEpaTone ? usEpaTone.accentBar : 'bg-slate-400'}`}
            aria-hidden="true"
          />
          <div className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="usepa-card-title"
                  className="text-base font-bold text-slate-950 sm:text-lg"
                >
                  {t.usEpaCardTitle}
                </h2>
                <p className="text-xs font-medium text-slate-700">
                  {t.usEpaCardSubtitle}
                </p>
              </div>
              {usEpa && usEpaTone && (
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${usEpaTone.badgeBg} ${usEpaTone.badgeText} ${usEpaTone.badgeBorder}`}
                >
                  {t.usEpaCategories[usEpa.category].label}
                </span>
              )}
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <p className="text-5xl font-extrabold tracking-tight text-slate-950 tabular-nums">
                {usEpa ? usEpa.aqi : t.unavailable}
              </p>
              {usEpa && (
                <p className="text-sm font-medium text-slate-700">
                  {t.dominantPollutantLabel}:{' '}
                  <strong className="font-bold text-slate-950">
                    {t.pollutants[usEpa.dominantPollutant].short}
                  </strong>
                </p>
              )}
            </div>

            {usEpa && (
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                {t.usEpaCategories[usEpa.category].guidance}
              </p>
            )}
          </div>
        </article>
      </div>

      {/* 6-Pollutant Breakdown */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <h3 className="text-sm font-bold text-slate-950">
          {t.pollutantBreakdownHeading}
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {POLLUTANT_ORDER.map((key) => {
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

      {/* Collapsible Explainer Card */}
      <div className="rounded-2xl border border-slate-300 bg-white shadow-xs">
        <button
          type="button"
          aria-expanded={explainerOpen}
          aria-controls={explainerContentId}
          onClick={() => setExplainerOpen((prev) => !prev)}
          className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold text-slate-950 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 sm:px-5"
        >
          <span className="flex items-center gap-2">
            <Info className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
            <span>{t.explainerToggleTitle}</span>
          </span>
          {explainerOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
          )}
        </button>

        {explainerOpen && (
          <div
            id={explainerContentId}
            className="border-t border-slate-200 px-4 py-4 text-sm text-slate-800 sm:px-5"
          >
            <p className="font-medium text-slate-900">{t.explainerIntro}</p>
            <ul className="mt-3 space-y-2.5">
              {t.explainerPoints.map((point) => (
                <li
                  key={point.title}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <p className="font-bold text-slate-950">{point.title}</p>
                  <p className="mt-1 text-slate-800">{point.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs font-medium text-slate-700">
              {t.explainerDisclaimer}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
