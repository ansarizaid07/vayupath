'use client';

import { useState } from 'react';
import { Fan, Sparkles } from 'lucide-react';
import { TRANSLATIONS } from '@/lib/i18n';
import type { Language } from '@/types/i18n';
import { RoomAchSizer } from './RoomAchSizer';
import { ZeroCostHacksPanel } from './ZeroCostHacksPanel';

interface IndoorAirHubProps {
  language: Language;
}

export function IndoorAirHub({ language }: IndoorAirHubProps) {
  const [activeTab, setActiveTab] = useState<'sizer' | 'hacks'>('sizer');
  const t = TRANSLATIONS[language].indoor;

  return (
    <section
      aria-labelledby="indoor-hub-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3
          id="indoor-hub-heading"
          className="text-lg font-bold text-slate-950"
        >
          {t.heading}
        </h3>

        <div
          role="tablist"
          aria-label={t.heading}
          className="inline-flex rounded-xl border border-slate-300 bg-slate-100 p-0.5"
        >
          <button
            type="button"
            role="tab"
            id="indoor-tab-sizer"
            aria-selected={activeTab === 'sizer'}
            aria-controls="indoor-panel-sizer"
            onClick={() => setActiveTab('sizer')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-slate-950 sm:text-sm ${
              activeTab === 'sizer'
                ? 'bg-slate-900 text-white'
                : 'text-slate-800 hover:bg-slate-200'
            }`}
          >
            <Fan className="h-4 w-4" aria-hidden="true" />
            <span>{t.tabSizer}</span>
          </button>
          <button
            type="button"
            role="tab"
            id="indoor-tab-hacks"
            aria-selected={activeTab === 'hacks'}
            aria-controls="indoor-panel-hacks"
            onClick={() => setActiveTab('hacks')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-slate-950 sm:text-sm ${
              activeTab === 'hacks'
                ? 'bg-slate-900 text-white'
                : 'text-slate-800 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t.tabHacks}</span>
          </button>
        </div>
      </div>

      {activeTab === 'sizer' ? (
        <RoomAchSizer language={language} />
      ) : (
        <ZeroCostHacksPanel language={language} />
      )}
    </section>
  );
}
