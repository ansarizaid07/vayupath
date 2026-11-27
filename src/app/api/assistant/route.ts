import { GoogleGenAI, Type, type Schema } from '@google/genai';
import { NextResponse } from 'next/server';
import {
  generateFallbackAssistantResponse,
  type AssistantRequestContext,
  type AssistantStructuredResponse,
} from '@/lib/fallbackAssistant';
import { DEFAULT_HOUSEHOLD_PROFILE, sanitizeHouseholdProfile } from '@/lib/household';
import type { Language } from '@/lib/i18n';
import { KNOWLEDGE_BASE_ENTRIES } from '@/lib/knowledgeBase';

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    answer: {
      type: Type.STRING,
      description:
        'Concise, practical, grounded answer tailored to the user city, live AQI, safest window, and household profile.',
    },
    actionItems: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '2 to 4 concrete, actionable steps.',
    },
    citations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        'Authoritative source names referenced from the local knowledge base (e.g., CPCB India, US EPA, WHO, Berkeley Earth).',
    },
    disclaimer: {
      type: Type.STRING,
      description:
        'Non-medical awareness-only disclaimer in the requested language.',
    },
    suggestedQuestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '2 to 3 short follow-up questions in the requested language.',
    },
  },
  required: [
    'answer',
    'actionItems',
    'citations',
    'disclaimer',
    'suggestedQuestions',
  ],
};

function sanitizeContext(body: Partial<AssistantRequestContext>): AssistantRequestContext {
  const language: Language = body.language === 'hi' ? 'hi' : 'en';
  const question =
    typeof body.question === 'string' && body.question.trim().length > 0
      ? body.question.trim().slice(0, 500)
      : language === 'hi'
        ? 'आज के लिए सबसे सुरक्षित वेंटिलेशन और यात्रा योजना क्या है?'
        : 'What is the safest ventilation and commute plan today?';

  return {
    question,
    language,
    cityName:
      typeof body.cityName === 'string' && body.cityName.trim()
        ? body.cityName.trim().slice(0, 80)
        : 'Delhi',
    cpcbAqi: Number.isFinite(body.cpcbAqi) ? Math.round(Number(body.cpcbAqi)) : 180,
    usEpaAqi: Number.isFinite(body.usEpaAqi) ? Math.round(Number(body.usEpaAqi)) : 205,
    pm25: Number.isFinite(body.pm25) ? Number(Number(body.pm25).toFixed(1)) : 84,
    safestWindowRange:
      typeof body.safestWindowRange === 'string' && body.safestWindowRange.trim()
        ? body.safestWindowRange.trim().slice(0, 40)
        : '2 PM – 4 PM',
    worstWindowRange:
      typeof body.worstWindowRange === 'string' && body.worstWindowRange.trim()
        ? body.worstWindowRange.trim().slice(0, 40)
        : '7 AM – 9 AM',
    profile: sanitizeHouseholdProfile(body.profile ?? DEFAULT_HOUSEHOLD_PROFILE),
  };
}

export async function POST(request: Request) {
  let rawBody: Partial<AssistantRequestContext> = {};
  try {
    rawBody = (await request.json()) as Partial<AssistantRequestContext>;
  } catch {
    rawBody = {};
  }

  const ctx = sanitizeContext(rawBody);
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json(generateFallbackAssistantResponse(ctx));
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const kbDigest = KNOWLEDGE_BASE_ENTRIES.map(
      (e) =>
        `- [${e.sourceLabel}] ${e.titleEn}: ${e.summaryEn} Key facts: ${e.factsEn.join(' ')}`,
    ).join('\n');

    const systemInstruction = [
      'You are VayuPath, an urban air quality awareness and daily planning assistant for families in Indian cities.',
      'STRICT RULES:',
      '1. Ground every recommendation ONLY in the provided Knowledge Base and live context below.',
      '2. NEVER give medical diagnoses, prescriptions, or clinical advice. Always frame guidance as awareness & daily planning only.',
      `3. Respond completely in ${ctx.language === 'hi' ? 'Hindi (Devanagari script)' : 'English'}.`,
      '4. Reference exact live numbers (CPCB AQI, US EPA AQI, safest 2h window, worst 2h window) when relevant.',
      '',
      'KNOWLEDGE BASE:',
      kbDigest,
    ].join('\n');

    const userPrompt = JSON.stringify({
      city: ctx.cityName,
      liveCpcbAqi: ctx.cpcbAqi,
      liveUsEpaAqi: ctx.usEpaAqi,
      livePm25UgM3: ctx.pm25,
      safest2HourVentilationWindow: ctx.safestWindowRange,
      peakSmog2HourWindow: ctx.worstWindowRange,
      householdProfile: ctx.profile,
      language: ctx.language,
      userQuestion: ctx.question,
    });

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Gemini request timeout')), 12000),
    );

    const response = await Promise.race([
      ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
          temperature: 0.2,
        },
      }),
      timeoutPromise,
    ]);

    const text = response.text;
    if (!text) {
      return NextResponse.json(generateFallbackAssistantResponse(ctx));
    }

    const parsed = JSON.parse(text) as Omit<AssistantStructuredResponse, 'mode'>;
    if (
      typeof parsed.answer !== 'string' ||
      !Array.isArray(parsed.actionItems)
    ) {
      return NextResponse.json(generateFallbackAssistantResponse(ctx));
    }

    const structured: AssistantStructuredResponse = {
      answer: parsed.answer,
      actionItems: parsed.actionItems.slice(0, 5),
      citations:
        Array.isArray(parsed.citations) && parsed.citations.length > 0
          ? parsed.citations
          : ['CPCB India', 'WHO Air Quality Guidelines (2021)'],
      disclaimer:
        typeof parsed.disclaimer === 'string' && parsed.disclaimer.trim()
          ? parsed.disclaimer
          : ctx.language === 'hi'
            ? 'केवल जागरूकता और दैनिक योजना के लिए — चिकित्सीय सलाह नहीं।'
            : 'For awareness and daily planning only — not medical advice.',
      suggestedQuestions:
        Array.isArray(parsed.suggestedQuestions) &&
        parsed.suggestedQuestions.length > 0
          ? parsed.suggestedQuestions.slice(0, 3)
          : generateFallbackAssistantResponse(ctx).suggestedQuestions,
      mode: 'gemini',
    };

    return NextResponse.json(structured);
  } catch {
    // Rate limit, invalid key, network block, or JSON parse failure -> deterministic fallback
    return NextResponse.json(generateFallbackAssistantResponse(ctx));
  }
}
