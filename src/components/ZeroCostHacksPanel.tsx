'use client';

import { ZERO_COST_INDOOR_HACKS } from '@/constants/indoor';
import { pickLocalized } from '@/lib/i18n';
import type { Language } from '@/types/i18n';

interface ZeroCostHacksPanelProps {
  language: Language;
}

export function ZeroCostHacksPanel({ language }: ZeroCostHacksPanelProps) {
  return (
    <div
      id="indoor-panel-hacks"
      role="tabpanel"
      aria-labelledby="indoor-tab-hacks"
      className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2"
    >
      {ZERO_COST_INDOOR_HACKS.map((hack) => (
        <article
          key={hack.id}
          className="rounded-xl border border-slate-200 bg-slate-50 p-4"
        >
          <span className="inline-block rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-900">
            {pickLocalized(hack.tagEn, hack.tagHi, language)}
          </span>
          <h4 className="mt-2 text-sm font-bold text-slate-950">
            {pickLocalized(hack.titleEn, hack.titleHi, language)}
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-800 sm:text-sm">
            {pickLocalized(hack.detailEn, hack.detailHi, language)}
          </p>
        </article>
      ))}
    </div>
  );
}
