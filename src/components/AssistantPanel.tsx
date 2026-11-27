'use client';

import { useState } from 'react';
import { Bot, CheckCircle2, Send, Sparkles } from 'lucide-react';
import { formatHourLabel, type VentilationWindow } from '@/lib/aqi';
import type { AssistantStructuredResponse } from '@/lib/fallbackAssistant';
import type { HouseholdProfile } from '@/lib/household';
import type { Language } from '@/lib/i18n';
import { PHASE_B_TRANSLATIONS } from '@/lib/i18nPhaseB';

interface AssistantPanelProps {
  cityName: string;
  cpcbAqi: number;
  usEpaAqi: number;
  pm25: number;
  safestWindow: VentilationWindow;
  worstWindow: VentilationWindow;
  profile: HouseholdProfile;
  language: Language;
}

export function AssistantPanel({
  cityName,
  cpcbAqi,
  usEpaAqi,
  pm25,
  safestWindow,
  worstWindow,
  profile,
  language,
}: AssistantPanelProps) {
  const [question, setQuestion] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [reply, setReply] = useState<AssistantStructuredResponse | null>(null);

  const t = PHASE_B_TRANSLATIONS[language].assistant;
  const safestRange = `${formatHourLabel(safestWindow.startTime)} – ${formatHourLabel(safestWindow.windowEndLabelTime)}`;
  const worstRange = `${formatHourLabel(worstWindow.startTime)} – ${formatHourLabel(worstWindow.windowEndLabelTime)}`;

  async function askAssistant(promptText: string) {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    setIsSending(true);
    setQuestion(trimmed);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          language,
          cityName,
          cpcbAqi,
          usEpaAqi,
          pm25,
          safestWindowRange: safestRange,
          worstWindowRange: worstRange,
          profile,
        }),
      });
      const data = (await response.json()) as AssistantStructuredResponse;
      setReply(data);
    } catch {
      // Even if the network itself is offline, degrade locally via fallback
      const { generateFallbackAssistantResponse } = await import(
        '@/lib/fallbackAssistant'
      );
      setReply(
        generateFallbackAssistantResponse({
          question: trimmed,
          language,
          cityName,
          cpcbAqi,
          usEpaAqi,
          pm25,
          safestWindowRange: safestRange,
          worstWindowRange: worstRange,
          profile,
        }),
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      aria-labelledby="assistant-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
    >
      <div className="flex items-start gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
          <Bot className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 id="assistant-heading" className="text-lg font-bold text-slate-950">
            {t.heading}
          </h3>
          <p className="text-xs text-slate-700 sm:text-sm">{t.subheading}</p>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="mt-4">
        <p className="mb-2 text-xs font-bold text-slate-700 uppercase">
          {t.quickPromptsLabel}
        </p>
        <div className="flex flex-wrap gap-2">
          {t.quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isSending}
              onClick={() => void askAssistant(prompt)}
              className="min-h-[36px] rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 text-left text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-200 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-slate-950"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Question Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void askAssistant(question);
        }}
        className="mt-4 flex flex-col gap-2 sm:flex-row"
      >
        <label htmlFor="assistant-question-input" className="sr-only">
          {t.inputLabel}
        </label>
        <input
          id="assistant-question-input"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t.inputPlaceholder}
          className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-950 placeholder:text-slate-600 focus:bg-white focus:outline-2 focus:outline-slate-950"
        />
        <button
          type="submit"
          disabled={isSending || question.trim().length === 0}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{isSending ? t.sending : t.sendButton}</span>
        </button>
      </form>

      {/* Structured Response */}
      {reply && (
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
                    onClick={() => void askAssistant(followUp)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-left text-xs font-semibold text-slate-900 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-slate-950"
                  >
                    {followUp}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="text-xs font-semibold text-amber-950">
            {reply.disclaimer}
          </p>
        </div>
      )}
    </section>
  );
}
