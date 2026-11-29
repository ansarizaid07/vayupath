'use client';

import { useState } from 'react';
import { CalendarPlus, Check, Clock } from 'lucide-react';
import { TRANSLATIONS } from '@/lib/i18n';
import { buildRoutineIcs, generateHouseholdRoutine } from '@/lib/routines';
import type { VentilationWindow } from '@/types/aqi';
import type { HouseholdProfile } from '@/types/household';
import type { Language } from '@/types/i18n';
import type { RoutineHorizon, RoutineSlotCategory } from '@/types/routines';

interface RoutinePlannerProps {
  profile: HouseholdProfile;
  cpcbAqi: number;
  safestWindow: VentilationWindow;
  worstWindow: VentilationWindow;
  cityName: string;
  language: Language;
}

const CATEGORY_BADGES: Record<RoutineSlotCategory, string> = {
  ventilation: 'border-emerald-300 bg-emerald-50 text-emerald-950',
  outing: 'border-teal-300 bg-teal-50 text-teal-950',
  commute: 'border-sky-300 bg-sky-50 text-sky-950',
  seal: 'border-red-300 bg-red-50 text-red-950',
  indoor: 'border-amber-300 bg-amber-50 text-amber-950',
};

export function RoutinePlanner({
  profile,
  cpcbAqi,
  safestWindow,
  worstWindow,
  cityName,
  language,
}: RoutinePlannerProps) {
  const [horizon, setHorizon] = useState<RoutineHorizon>('1d');
  const [exported, setExported] = useState(false);

  const t = TRANSLATIONS[language].routine;
  const routineInput = {
    profile,
    cpcbAqi,
    safestWindow,
    worstWindow,
    cityName,
    language,
  };

  const plans = generateHouseholdRoutine(routineInput, horizon);

  function handleExportIcs(): void {
    const icsPayload = buildRoutineIcs(routineInput, horizon);
    const blob = new Blob([icsPayload], {
      type: 'text/calendar;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeCity = cityName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    link.href = url;
    link.download = `vayupath-${safeCity}-${horizon}-routine.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 4000);
  }

  return (
    <section
      aria-labelledby="routine-planner-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3
            id="routine-planner-heading"
            className="text-base font-bold text-slate-950 sm:text-lg"
          >
            {t.heading}
          </h3>
          <p className="text-xs text-slate-700 sm:text-sm">{t.subheading}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label={t.heading}
            className="inline-flex rounded-lg border border-slate-300 bg-slate-100 p-0.5"
          >
            <button
              type="button"
              aria-pressed={horizon === '1d'}
              onClick={() => setHorizon('1d')}
              className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-slate-950 ${
                horizon === '1d'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-800 hover:bg-slate-200'
              }`}
            >
              {t.oneDayTab}
            </button>
            <button
              type="button"
              aria-pressed={horizon === '7d'}
              onClick={() => setHorizon('7d')}
              className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-slate-950 ${
                horizon === '7d'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-800 hover:bg-slate-200'
              }`}
            >
              {t.sevenDayTab}
            </button>
          </div>

          <button
            type="button"
            onClick={handleExportIcs}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-emerald-800 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 sm:text-sm"
          >
            {exported ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{t.exportIcsButton}</span>
          </button>
        </div>
      </div>

      {exported && (
        <p
          role="status"
          aria-live="polite"
          className="mt-2 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-950"
        >
          {t.exportedNotice}
        </p>
      )}

      <div className="mt-4 space-y-4">
        {plans.map((day) => (
          <div
            key={day.dateIso}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
              <div>
                <span className="text-sm font-extrabold text-slate-950">
                  {day.dayLabel}
                </span>
                <span className="ml-2 font-mono text-xs text-slate-600">
                  {day.dateIso}
                </span>
              </div>
              <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-xs font-bold text-slate-900">
                {day.theme}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {day.slots.map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-lg border border-slate-200 bg-white p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-sm font-bold text-slate-950">
                      {slot.title}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold tabular-nums ${CATEGORY_BADGES[slot.category]}`}
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {slot.timeWindow}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-800">
                    {slot.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
