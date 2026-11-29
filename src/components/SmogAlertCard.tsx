'use client';

import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import type { AppTranslations } from '@/types/i18n';

interface SmogAlertCardProps {
  cityNameEn: string;
  alertMessage: string;
  t: AppTranslations['community'];
}

export function SmogAlertCard({
  cityNameEn,
  alertMessage,
  t,
}: SmogAlertCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyAlert(): Promise<void> {
    try {
      await navigator.clipboard.writeText(alertMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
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

  async function handleWebShare(): Promise<void> {
    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function'
    ) {
      try {
        await navigator.share({
          title: `VayuPath Alert — ${cityNameEn}`,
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
    <div className="rounded-xl border border-slate-300 bg-slate-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-slate-950">{t.alertCardTitle}</h4>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void handleCopyAlert()}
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
            onClick={() => void handleWebShare()}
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
  );
}
