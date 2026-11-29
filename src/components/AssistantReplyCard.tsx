'use client';

import { CheckCircle2, Sparkles } from 'lucide-react';
import type { AssistantStructuredResponse } from '@/types/assistant';
import type { AppTranslations } from '@/types/i18n';

interface AssistantReplyCardProps {
  reply: AssistantStructuredResponse;
  isSending: boolean;
  onSelectFollowUp: (question: string) => void;
  t: AppTranslations['assistant'];
}

export function AssistantReplyCard({
  reply,
  isSending,
  onSelectFollowUp,
  t,
}: AssistantReplyCardProps) {
  return (
    <div
      aria-live="polite"
      className="mt-5 space-y-4 rounded-xl border border-slate-300 bg-slate-50 p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-xs font-bold text-slate-900">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {reply.mode === 'gemini' ? t.modeGeminiLabel : t.modeFallbackLabel}
        </span>
      </div>

      <p className="text-sm leading-relaxed font-medium text-slate-950">
        {reply.answer}
      </p>

      <div>
        <h4 className="text-xs font-bold tracking-wide text-slate-800 uppercase">
          {t.actionItemsTitle}
        </h4>
        <ul className="mt-2 space-y-2">
          {reply.actionItems.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-xs leading-relaxed text-slate-900 sm:text-sm"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-800">{t.citationsTitle}:</span>
        {reply.citations.map((src) => (
          <span
            key={src}
            className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 font-semibold text-slate-800"
          >
            {src}
          </span>
        ))}
      </div>

      {reply.suggestedQuestions.length > 0 && (
        <div className="border-t border-slate-200 pt-3">
          <p className="mb-1.5 text-xs font-bold text-slate-700">
            {t.followUpsTitle}
          </p>
          <div className="flex flex-wrap gap-2">
            {reply.suggestedQuestions.map((followUp) => (
              <button
                key={followUp}
                type="button"
                disabled={isSending}
                onClick={() => onSelectFollowUp(followUp)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-left text-xs font-semibold text-slate-900 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-slate-950"
              >
                {followUp}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs font-semibold text-amber-950">{reply.disclaimer}</p>
    </div>
  );
}
