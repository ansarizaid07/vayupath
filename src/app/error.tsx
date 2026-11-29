'use client';

import { AlertCircle } from 'lucide-react';
import { TRANSLATIONS } from '@/lib/i18n';

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ reset }: ErrorBoundaryProps) {
  const t = TRANSLATIONS.en;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-4 py-12">
      <div
        role="alert"
        className="w-full rounded-2xl border border-red-300 bg-red-50 p-6 text-red-950 shadow-xs"
      >
        <div className="flex items-start gap-3">
          <AlertCircle
            className="mt-0.5 h-6 w-6 shrink-0 text-red-800"
            aria-hidden="true"
          />
          <div>
            <h1 className="text-lg font-bold">{t.boundaryErrorTitle}</h1>
            <p className="mt-1 text-sm text-red-900">
              {t.boundaryErrorDescription}
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-4 min-h-[40px] rounded-lg bg-red-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
            >
              {t.retryButton}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
