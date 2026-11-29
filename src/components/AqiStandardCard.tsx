'use client';

import type { PollutantKey } from '@/types/aqi';
import type { AppTranslations, SemanticTone } from '@/types/i18n';

interface AqiStandardCardProps {
  headingId: string;
  title: string;
  subtitle: string;
  aqi: number | null;
  categoryLabel: string | null;
  guidance: string | null;
  dominantPollutant: PollutantKey | null;
  tone: SemanticTone | null;
  t: AppTranslations;
}

export function AqiStandardCard({
  headingId,
  title,
  subtitle,
  aqi,
  categoryLabel,
  guidance,
  dominantPollutant,
  tone,
  t,
}: AqiStandardCardProps) {
  return (
    <article
      aria-labelledby={headingId}
      className={`overflow-hidden rounded-2xl border bg-white shadow-xs ${
        tone ? tone.cardBorder : 'border-slate-200'
      }`}
    >
      <div
        className={`h-2 w-full ${tone ? tone.accentBar : 'bg-slate-400'}`}
        aria-hidden="true"
      />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id={headingId}
              className="text-base font-bold text-slate-950 sm:text-lg"
            >
              {title}
            </h2>
            <p className="text-xs font-medium text-slate-700">{subtitle}</p>
          </div>
          {categoryLabel && tone && (
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${tone.badgeBg} ${tone.badgeText} ${tone.badgeBorder}`}
            >
              {categoryLabel}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-baseline gap-3">
          <p className="text-5xl font-extrabold tracking-tight text-slate-950 tabular-nums">
            {aqi !== null ? aqi : t.unavailable}
          </p>
          {dominantPollutant && (
            <p className="text-sm font-medium text-slate-700">
              {t.dominantPollutantLabel}:{' '}
              <strong className="font-bold text-slate-950">
                {t.pollutants[dominantPollutant].short}
              </strong>
            </p>
          )}
        </div>

        {guidance && (
          <p className="mt-3 text-sm leading-relaxed text-slate-800">
            {guidance}
          </p>
        )}
      </div>
    </article>
  );
}
