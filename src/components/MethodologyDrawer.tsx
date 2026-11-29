'use client';

import { useEffect } from 'react';
import { BookOpen, ExternalLink, X } from 'lucide-react';
import { METHODOLOGY_SOURCES } from '@/constants/knowledgeBase';
import { pickLocalized, TRANSLATIONS } from '@/lib/i18n';
import type { Language } from '@/types/i18n';

interface MethodologyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export function MethodologyDrawer({
  isOpen,
  onClose,
  language,
}: MethodologyDrawerProps) {
  const t = TRANSLATIONS[language].methodology;

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent): void {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="methodology-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-slate-200 bg-white p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-start gap-2.5">
            <BookOpen
              className="mt-0.5 h-5 w-5 shrink-0 text-slate-900"
              aria-hidden="true"
            />
            <div>
              <h2
                id="methodology-drawer-title"
                className="text-lg font-bold text-slate-950"
              >
                {t.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-700 sm:text-sm">
                {t.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeButton}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-900 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-slate-950"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{t.closeButton}</span>
          </button>
        </div>

        <div className="mt-5 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-950">
              {t.formulasHeading}
            </h3>
            <div className="mt-2.5 space-y-2.5">
              {t.formulas.map((f) => (
                <div
                  key={f.name}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <p className="text-xs font-bold text-slate-950">{f.name}</p>
                  <p className="mt-1 rounded border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900">
                    {f.equation}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-700">{f.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-950">
              {t.sourcesHeading}
            </h3>
            <ul className="mt-2.5 space-y-3">
              {METHODOLOGY_SOURCES.map((src) => (
                <li
                  key={src.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold tracking-wide text-slate-950 uppercase">
                      {src.organization}
                    </span>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-900 underline hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-slate-950"
                    >
                      <span>
                        {pickLocalized(src.titleEn, src.titleHi, language)}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-800">
                    {pickLocalized(
                      src.formulaSummaryEn,
                      src.formulaSummaryHi,
                      language,
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
