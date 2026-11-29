'use client';

import { formatHourLabel } from '@/lib/aqi';
import { getCpcbTone, getUsEpaTone } from '@/lib/i18n';
import type { CpcbAqiResult, UsEpaAqiResult } from '@/types/aqi';
import type { AppTranslations } from '@/types/i18n';
import { AqiExplainerCard } from './AqiExplainerCard';
import { AqiStandardCard } from './AqiStandardCard';
import { PollutantGrid } from './PollutantGrid';

interface DualAqiDashboardProps {
  cpcb: CpcbAqiResult | null;
  usEpa: UsEpaAqiResult | null;
  currentTimeIso: string;
  timezoneLabel: string;
  t: AppTranslations;
}

export function DualAqiDashboard({
  cpcb,
  usEpa,
  currentTimeIso,
  timezoneLabel,
  t,
}: DualAqiDashboardProps) {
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
        <AqiStandardCard
          headingId="cpcb-card-title"
          title={t.cpcbCardTitle}
          subtitle={t.cpcbCardSubtitle}
          aqi={cpcb?.aqi ?? null}
          categoryLabel={cpcb ? t.cpcbCategories[cpcb.category].label : null}
          guidance={cpcb ? t.cpcbCategories[cpcb.category].guidance : null}
          dominantPollutant={cpcb?.dominantPollutant ?? null}
          tone={cpcb ? getCpcbTone(cpcb.category) : null}
          t={t}
        />

        <AqiStandardCard
          headingId="usepa-card-title"
          title={t.usEpaCardTitle}
          subtitle={t.usEpaCardSubtitle}
          aqi={usEpa?.aqi ?? null}
          categoryLabel={usEpa ? t.usEpaCategories[usEpa.category].label : null}
          guidance={usEpa ? t.usEpaCategories[usEpa.category].guidance : null}
          dominantPollutant={usEpa?.dominantPollutant ?? null}
          tone={usEpa ? getUsEpaTone(usEpa.category) : null}
          t={t}
        />
      </div>

      <PollutantGrid cpcb={cpcb} t={t} />
      <AqiExplainerCard t={t} />
    </section>
  );
}
