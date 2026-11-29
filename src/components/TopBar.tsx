'use client';

import { ShieldAlert, Wind } from 'lucide-react';
import type { AppTranslations, Language } from '@/types/i18n';

interface TopBarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: AppTranslations;
}

export function TopBar({ language, onLanguageChange, t }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white"
          >
            <Wind className="h-5 w-5" />
          </span>
          <div>
            <p className="text-lg font-bold tracking-tight text-slate-950 leading-tight">
              {t.appTitle}
            </p>
            <p className="text-xs font-medium text-slate-700 leading-tight">
              {t.appSubtitle}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label={t.languageLabel}
          className="inline-flex rounded-lg border border-slate-300 bg-slate-100 p-0.5"
        >
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            aria-pressed={language === 'en'}
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 ${
              language === 'en'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-800 hover:bg-slate-200'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange('hi')}
            aria-pressed={language === 'hi'}
            lang="hi"
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 ${
              language === 'hi'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-800 hover:bg-slate-200'
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>

      <div
        role="note"
        aria-label={t.disclaimerBanner}
        className="border-t border-amber-300 bg-amber-50 px-4 py-2 text-amber-950 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-2 text-center text-xs font-semibold sm:text-sm">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
          <span>{t.disclaimerBanner}</span>
        </div>
      </div>
    </header>
  );
}
