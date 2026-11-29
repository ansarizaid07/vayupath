/**
 * Deterministic rule-based grounded assistant engine.
 * Guarantees rich, accurate, bilingual structured JSON responses even when
 * GEMINI_API_KEY is missing, invalid, or rate-limited.
 */

import { KNOWLEDGE_BASE_ENTRIES } from '@/constants/knowledgeBase';
import type {
  AssistantRequestContext,
  AssistantStructuredResponse,
  KnowledgeTopic,
} from '@/types/assistant';
import type { Language } from '@/types/i18n';

export type {
  AssistantRequestContext,
  AssistantStructuredResponse,
} from '@/types/assistant';

/**
 * Classifies a user question (English or Hindi) into a grounded knowledge topic.
 *
 * @param question - User question string.
 * @returns Matched knowledge topic or `'general'`.
 */
export function detectTopic(question: string): KnowledgeTopic | 'general' {
  const q = question.toLowerCase();

  if (/(mask|n95|n99|ffp2|respirator|cloth|scarf|मास्क|एन95|कपड़ा)/.test(q)) {
    return 'mask_fit';
  }
  if (
    /(ventilat|window|open|safest|timing|hour|morning|afternoon|खिड़की|वेंटिलेशन|समय|खोल)/.test(
      q,
    )
  ) {
    return 'ventilation_timing';
  }
  if (
    /(kid|child|school|senior|elder|asthma|breath|parent|baby|बच्च|बुजुर्ग|अस्थमा|सांस)/.test(
      q,
    )
  ) {
    return 'kids_seniors';
  }
  if (
    /(purifier|ach|corsi|rosenthal|merv|box fan|room|mop|incense|dhoop|प्यूरीफायर|कमरा|पोंछा|धूप|अगरबत्ती)/.test(
      q,
    )
  ) {
    return 'indoor_diy';
  }
  if (
    /(commute|metro|carpool|scooter|bike|wfh|rwa|colony|cooking|lpg|यात्रा|मेट्रो|स्कूटर|कारपूल|रसोई)/.test(
      q,
    )
  ) {
    return 'low_emission_swaps';
  }
  if (/(cpcb|epa|differ|scale|aqi|band|score|अंतर|पैमाना|मानक)/.test(q)) {
    return 'cpcb_bands';
  }
  return 'general';
}

function getSuggestedQuestions(language: Language): string[] {
  if (language === 'hi') {
    return [
      'आज घर की खिड़कियाँ कब खोलना सबसे सुरक्षित है?',
      'बच्चों और बुजुर्गों के लिए आज कौन-सी सावधानी रखें?',
      'N95 मास्क पहनते समय सही सील कैसे जांचें?',
    ];
  }
  return [
    'When is it safest to open windows today?',
    'How should kids and seniors plan outdoors today?',
    'How do I check N95 mask fit and seal?',
  ];
}

/**
 * Generates a deterministic, knowledge-base-grounded response tailored to the
 * live city AQI, safest/worst windows, and household profile.
 *
 * @param ctx - Sanitized assistant request context.
 * @returns Structured bilingual response with `mode: 'fallback'`.
 */
export function generateFallbackAssistantResponse(
  ctx: AssistantRequestContext,
): AssistantStructuredResponse {
  const topic = detectTopic(ctx.question);
  const isHi = ctx.language === 'hi';

  const disclaimer = isHi
    ? 'केवल जागरूकता और दैनिक योजना के लिए — चिकित्सीय सलाह नहीं।'
    : 'For awareness and daily planning only — not medical advice.';

  const sensitiveCount =
    ctx.profile.childrenUnder12 + ctx.profile.seniors60Plus;
  const hasSensitivity =
    sensitiveCount > 0 || ctx.profile.asthmaOrRespiratorySensitivity;

  if (topic === 'general') {
    const answer = isHi
      ? `${ctx.cityName} में वर्तमान CPCB AQI ${ctx.cpcbAqi} (US EPA ${ctx.usEpaAqi}, PM2.5 ~${ctx.pm25} µg/m³) है। आज क्रॉस-वेंटिलेशन और ज़रूरी बाहरी कामों के लिए सबसे साफ़ 2-घंटे का समय ${ctx.safestWindowRange} है, जबकि ${ctx.worstWindowRange} में घर बंद रखना बेहतर रहेगा।`
      : `In ${ctx.cityName}, live CPCB AQI is ${ctx.cpcbAqi} (US EPA ${ctx.usEpaAqi}, PM2.5 ~${ctx.pm25} µg/m³). Today's safest 2-hour window for brief cross-ventilation or errands is ${ctx.safestWindowRange}, while ${ctx.worstWindowRange} is peak smog to seal doors.`;

    const actionItems = isHi
      ? [
          `खिड़कियाँ केवल ${ctx.safestWindowRange} में 20–30 मिनट खोलें; ${ctx.worstWindowRange} में बंद रखें।`,
          hasSensitivity
            ? 'आपके परिवार में बच्चे/बुजुर्ग/संवेदनशील सदस्य हैं — AQI > 200 पर बाहर कठिन गतिविधि टालें।'
            : 'बाहर जाते समय नाक पर सही फिट वाला N95/N99 मास्क पहनें।',
          'घर में सूखी झाड़ू की जगह गीला पोंछा लगाएं और धूप/अगरबत्ती बंद रखें।',
        ]
      : [
          `Open windows for 20–30 mins strictly in ${ctx.safestWindowRange}; keep sealed during ${ctx.worstWindowRange}.`,
          hasSensitivity
            ? 'Because your profile includes children, seniors, or respiratory sensitivity, move exercise indoors when CPCB AQI > 200.'
            : 'Use a snug N95/N99 respirator outdoors during Poor+ AQI hours.',
          'Wet-mop floors instead of dry-sweeping and pause incense or dhoop indoors.',
        ];

    return {
      answer,
      actionItems,
      citations: [
        'Central Pollution Control Board (CPCB India)',
        'Open-Meteo CAMS & WHO Air Quality Guidelines (2021)',
      ],
      disclaimer,
      suggestedQuestions: getSuggestedQuestions(ctx.language),
      mode: 'fallback',
    };
  }

  const entry =
    KNOWLEDGE_BASE_ENTRIES.find((item) => item.id === topic) ??
    KNOWLEDGE_BASE_ENTRIES[0];

  const baseSummary = isHi ? entry.summaryHi : entry.summaryEn;
  const facts = isHi ? entry.factsHi : entry.factsEn;

  const contextSuffix = isHi
    ? ` (${ctx.cityName} लाइव CPCB AQI ${ctx.cpcbAqi} | सबसे साफ़ समय: ${ctx.safestWindowRange})`
    : ` (${ctx.cityName} live CPCB AQI ${ctx.cpcbAqi} | safest window: ${ctx.safestWindowRange})`;

  const extraAction = isHi
    ? `पीक-स्मॉग (${ctx.worstWindowRange}) में दरवाज़ों की दरारें गीले तौलिए से बंद रखें।`
    : `Keep exterior doors sealed with damp draft towels during peak smog (${ctx.worstWindowRange}).`;

  return {
    answer: `${baseSummary}${contextSuffix}`,
    actionItems: [...facts, extraAction],
    citations: [entry.sourceLabel, 'CPCB India & WHO 2021 Guidelines'],
    disclaimer,
    suggestedQuestions: getSuggestedQuestions(ctx.language),
    mode: 'fallback',
  };
}
