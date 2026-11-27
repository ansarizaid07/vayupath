/**
 * Pure 1-day and 7-day low-emission routine planner + RFC 5545 .ics calendar exporter.
 */

import { formatHourLabel, type VentilationWindow } from './aqi';
import type { HouseholdProfile } from './household';
import type { Language } from './i18n';

export type RoutineHorizon = '1d' | '7d';

export interface RoutineSlot {
  id: string;
  timeWindow: string;
  category: 'ventilation' | 'outing' | 'commute' | 'indoor' | 'seal';
  title: string;
  detail: string;
}

export interface RoutineDayPlan {
  dayIndex: number;
  dateIso: string;
  dayLabel: string;
  theme: string;
  slots: RoutineSlot[];
}

export interface RoutineGeneratorInput {
  profile: HouseholdProfile;
  cpcbAqi: number;
  safestWindow: VentilationWindow;
  worstWindow: VentilationWindow;
  cityName: string;
  language: Language;
  /** Optional YYYY-MM-DD override for deterministic testing */
  startDateIso?: string;
}

const SEVEN_DAY_THEMES: Record<
  Language,
  Array<{ title: string; bonusTip: string }>
> = {
  en: [
    {
      title: 'Baseline Clean-Window & Filter Reset',
      bonusTip:
        'Check window gaps and run wet-mop cleanup before opening doors in the safest 2-hour window.',
    },
    {
      title: 'Commute Swap & Peak-Hour Shield',
      bonusTip:
        'Test a lower-exposure commute (metro, carpool, or shifted start time) to skip morning traffic plumes.',
    },
    {
      title: 'Low-Fume Kitchen & Cross-Ventilation',
      bonusTip:
        'Keep kitchen exhaust active while cooking and avoid incense/dhoop indoors.',
    },
    {
      title: 'Mid-Week Indoor Play & Active Recovery',
      bonusTip:
        'Schedule stretching, yoga, or indoor games for children during peak smog hours.',
    },
    {
      title: 'Zero-Emission Friday & Carpool Check',
      bonusTip:
        'Combine errands into one trip or coordinate a neighbour carpool/metro ride.',
    },
    {
      title: 'Weekend Family Outing in Cleanest Slot',
      bonusTip:
        'Time errands or park visits strictly inside the safest 2-hour window when CPCB AQI allows.',
    },
    {
      title: 'Weekly Review & RWA Community Share',
      bonusTip:
        'Clean fan/purifier pre-filters and share next week’s safest window habits with your colony group.',
    },
  ],
  hi: [
    {
      title: 'साफ़ समय और घर रीसेट दिवस',
      bonusTip:
        'सबसे साफ़ 2-घंटे में खिड़कियाँ खोलने से पहले गीला पोंछा लगाएं और दरवाज़ों की दरारें जांचें।',
    },
    {
      title: 'यात्रा बदलाव और पीक-स्मॉग बचाव',
      bonusTip:
        'सुबह के ट्रैफ़िक धुएं से बचने के लिए मेट्रो, कारपूल या बदले हुए समय की यात्रा अपनाएं।',
    },
    {
      title: 'कम धुएं वाली रसोई और क्रॉस-वेंटिलेशन',
      bonusTip:
        'खाना बनाते समय एग्ज़ॉस्ट चलाएं और घर में अगरबत्ती/धूप से बचें।',
    },
    {
      title: 'मध्य-सप्ताह इनडोर खेल और व्यायाम',
      bonusTip:
        'पीक-स्मॉग के घंटों में बच्चों के लिए घर के अंदर खेल, योग या स्ट्रेचिंग रखें।',
    },
    {
      title: 'कम-उत्सर्जन शुक्रवार और कारपूल',
      bonusTip:
        'बाहर के काम एक ही ट्रिप में निपटाएं या पड़ोसियों के साथ कारपूल/मेट्रो चुनें।',
    },
    {
      title: 'सप्ताहांत सुरक्षित समय में परिवार सैर',
      bonusTip:
        'CPCB AQI अनुमति दे तो बाहर के काम केवल सबसे साफ़ 2-घंटे के स्लॉट में ही रखें।',
    },
    {
      title: 'साप्ताहिक समीक्षा और RWA साझा दिवस',
      bonusTip:
        'पंखे/प्यूरीफ़ायर का प्री-फ़िल्टर साफ़ करें और कॉलोनी ग्रुप में अगले सप्ताह की आदतें साझा करें।',
    },
  ],
};

function addDaysIso(baseDateIso: string, offsetDays: number): string {
  const [y, m, d] = baseDateIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + offsetDays));
  const yyyy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function getCommuteAdvice(
  profile: HouseholdProfile,
  cpcbAqi: number,
  language: Language,
): { title: string; detail: string } {
  const highSmog = cpcbAqi > 200;
  if (language === 'hi') {
    switch (profile.commuteMode) {
      case 'two_wheeler':
        return {
          title: 'दोपहिया यात्रा में बदलाव / सुरक्षा',
          detail: highSmog
            ? 'खराब/गंभीर AQI पर दोपहिया की जगह मेट्रो या कारपूल अपनाएं; अनिर्वाय होने पर सही फिट वाला N95/N99 पहनें।'
            : 'भीड़भाड़ वाली सड़कों की जगह संभव हो तो मेट्रो/कारपूल लें और N95 मास्क साथ रखें।',
        };
      case 'car':
        return {
          title: 'कार यात्रा व रीसर्कुलेशन मोड',
          detail:
            'ट्रैफ़िक में कार के एसी को "रीसर्कुलेट" पर रखें और सप्ताह में 2–3 ट्रिप मेट्रो/कारपूल या WFH से बदलें।',
        };
      case 'walk_cycle':
        return {
          title: 'पैदल / साइकिल समय समायोजन',
          detail: highSmog
            ? 'भारी स्मॉग में बाहर तेज़ चलना/साइकिल टालें और घर के अंदर हल्का व्यायाम करें।'
            : 'पैदल या साइकिल यात्रा को सबसे साफ़ 2-घंटे के स्लॉट के पास रखें।',
        };
      case 'public_transit':
        return {
          title: 'मेट्रो / सार्वजनिक परिवहन योजना',
          detail:
            'एसी मेट्रो को प्राथमिकता दें; खुले बस स्टॉप पर प्रतीक्षा के समय N95 मास्क का उपयोग करें।',
        };
      case 'wfh':
        return {
          title: 'घर से काम (WFH) — शून्य यात्रा उत्सर्जन',
          detail:
            'यात्रा न करके आप व्यक्तिगत और स्थानीय उत्सर्जन दोनों बचा रहे हैं; बाहर के काम सबसे साफ़ समय में करें।',
        };
    }
  }

  switch (profile.commuteMode) {
    case 'two_wheeler':
      return {
        title: 'Two-Wheeler Commute Swap / Shield',
        detail: highSmog
          ? 'Swap two-wheeler rides for Metro or carpool on Poor+ AQI days; if unavoidable, wear a sealed N95/N99 mask.'
          : 'Prefer Metro or carpool along main arterial corridors and keep a well-fitted N95 mask handy.',
      };
    case 'car':
      return {
        title: 'Car Cabin Recirculation & Trip Swap',
        detail:
          'Set cabin AC to recirculate in traffic and replace 2–3 weekly car trips with Metro, carpool, or WFH.',
      };
    case 'walk_cycle':
      return {
        title: 'Active Commute Shift',
        detail: highSmog
          ? 'Pause outdoor cycling/brisk walking during Poor+ AQI and move cardio indoors.'
          : 'Schedule walks or cycling near the safest 2-hour window to minimize inhaled dose.',
      };
    case 'public_transit':
      return {
        title: 'Low-Emission Transit Shield',
        detail:
          'Favor enclosed Metro coaches over roadside waiting; use a snug N95 mask at open transit stops.',
      };
    case 'wfh':
      return {
        title: 'Work From Home — Zero Commute Emissions',
        detail:
          'Keeping work remote avoids peak roadside PM2.5; batch essential errands into the cleanest window.',
      };
  }
}

function getIndoorAlternative(
  profile: HouseholdProfile,
  cpcbAqi: number,
  language: Language,
): { title: string; detail: string } {
  const hasSensitive =
    profile.childrenUnder12 > 0 ||
    profile.seniors60Plus > 0 ||
    profile.asthmaOrRespiratorySensitivity;

  if (language === 'hi') {
    const parts: string[] = [];
    if (profile.childrenUnder12 > 0) {
      parts.push('बच्चों के लिए इनडोर पहेलियाँ, ड्रॉइंग या स्ट्रेचिंग खेल रखें');
    }
    if (profile.seniors60Plus > 0) {
      parts.push('बुजुर्गों के लिए कमरे में हल्की चहलकदमी और प्राणायाम की जगह शांत इनडोर विश्राम रखें');
    }
    if (profile.cookingFuel === 'biomass') {
      parts.push('बायोमास धुएं से बचने के लिए LPG/इंडक्शन पर पकाएं और एग्ज़ॉस्ट चलाएं');
    }
    if (parts.length === 0) {
      parts.push('व्यायाम घर के अंदर करें, गीला पोंछा लगाएं और धूप/अगरबत्ती न जलाएं');
    }
    if (cpcbAqi > 300 && hasSensitive) {
      parts.push('बहुत खराब/गंभीर स्तर पर संवेदनशील सदस्यों को बाहर न भेजें');
    }
    return {
      title: 'इनडोर खेल, व्यायाम और रसोई सुरक्षा',
      detail: `${parts.join('। ')}।`,
    };
  }

  const parts: string[] = [];
  if (profile.childrenUnder12 > 0) {
    parts.push('Host indoor movement games, reading, or stretching for kids');
  }
  if (profile.seniors60Plus > 0) {
    parts.push('Keep senior walks indoors along well-lit corridors');
  }
  if (profile.cookingFuel === 'biomass') {
    parts.push('Transition cooking to LPG/induction with active kitchen exhaust');
  }
  if (parts.length === 0) {
    parts.push('Move workouts indoors, wet-mop floors, and skip incense/dhoop');
  }
  if (cpcbAqi > 300 && hasSensitive) {
    parts.push('Avoid non-essential outdoor trips for sensitive family members');
  }
  return {
    title: 'Indoor Play, Exercise & Home Air Care',
    detail: `${parts.join('. ')}.`,
  };
}

/**
 * Generates a personalized 1-day or 7-day low-emission household routine.
 */
export function generateHouseholdRoutine(
  input: RoutineGeneratorInput,
  horizon: RoutineHorizon,
): RoutineDayPlan[] {
  const {
    profile,
    cpcbAqi,
    safestWindow,
    worstWindow,
    language,
    startDateIso,
  } = input;

  const baseDate =
    startDateIso ?? safestWindow.startTime.slice(0, 10) ?? '2026-11-27';
  const safestRange = `${formatHourLabel(safestWindow.startTime)} – ${formatHourLabel(safestWindow.windowEndLabelTime)}`;
  const worstRange = `${formatHourLabel(worstWindow.startTime)} – ${formatHourLabel(worstWindow.windowEndLabelTime)}`;
  const severeMode = cpcbAqi > 300;
  const totalDays = horizon === '1d' ? 1 : 7;

  const commute = getCommuteAdvice(profile, cpcbAqi, language);
  const indoor = getIndoorAlternative(profile, cpcbAqi, language);

  const plans: RoutineDayPlan[] = [];

  for (let i = 0; i < totalDays; i++) {
    const dateIso = addDaysIso(baseDate, i);
    const themeObj = SEVEN_DAY_THEMES[language][i];
    const dayLabel =
      language === 'hi'
        ? i === 0
          ? 'आज (दिन 1)'
          : `दिन ${i + 1}`
        : i === 0
          ? 'Today (Day 1)'
          : `Day ${i + 1}`;

    const slots: RoutineSlot[] = [
      {
        id: `d${i}-vent`,
        timeWindow: safestRange,
        category: 'ventilation',
        title:
          language === 'hi'
            ? 'सबसे साफ़ 2-घंटे क्रॉस-वेंटिलेशन'
            : 'Safest 2-Hour Cross-Ventilation',
        detail:
          language === 'hi'
            ? severeMode
              ? `बाहरी हवा गंभीर श्रेणी में है — केवल 15–20 मिनट संक्षिप्त वेंटिलेशन करें या HEPA/CR बॉक्स चलाएं।`
              : `ताज़ी हवा बदलने के लिए विपरीत खिड़कियाँ 20–30 मिनट खोलें (अनुमानित PM2.5 ~${safestWindow.averagePm25} µg/m³)।`
            : severeMode
              ? `Outdoor air is Very Poor/Severe — limit open-window airing to 15–20 mins or keep filtered indoor air running.`
              : `Open opposite windows for 20–30 mins to flush stale indoor air (forecast PM2.5 ~${safestWindow.averagePm25} µg/m³).`,
      },
      {
        id: `d${i}-outing`,
        timeWindow: safestRange,
        category: 'outing',
        title:
          language === 'hi'
            ? severeMode
              ? 'आवश्यक बाहरी काम (मास्क सहित)'
              : 'पसंदीदा बाहरी सैर / काम का समय'
            : severeMode
              ? 'Essential Errands Only (Masked)'
              : 'Preferred Outing & Errands Slot',
        detail:
          language === 'hi'
            ? severeMode
              ? 'केवल ज़रूरी काम इसी समय निपटाएं और बाहर N95/N99 मास्क पहनें।'
              : 'बाज़ार, बच्चों के छोटे बाहरी खेल या सैर को इसी 2-घंटे में रखें।'
            : severeMode
              ? 'Restrict outdoor chores to essentials only in this slot and wear a sealed N95/N99.'
              : 'Schedule quick groceries, sunlight breaks, or light walks during this cleanest slot.',
      },
      {
        id: `d${i}-commute`,
        timeWindow: language === 'hi' ? 'यात्रा समय' : 'Commute Hours',
        category: 'commute',
        title: commute.title,
        detail: commute.detail,
      },
      {
        id: `d${i}-seal`,
        timeWindow: worstRange,
        category: 'seal',
        title:
          language === 'hi'
            ? 'पीक-स्मॉग सील व घर अंदर रहें'
            : 'Peak-Smog Seal & Stay Indoors',
        detail:
          language === 'hi'
            ? `इस समय खिड़कियाँ बंद रखें (अनुमानित PM2.5 ~${worstWindow.averagePm25} µg/m³)। ${themeObj.bonusTip}`
            : `Keep windows/doors shut (forecast PM2.5 ~${worstWindow.averagePm25} µg/m³). ${themeObj.bonusTip}`,
      },
      {
        id: `d${i}-indoor`,
        timeWindow: language === 'hi' ? 'शाम / घर के अंदर' : 'Evening / Indoors',
        category: 'indoor',
        title: indoor.title,
        detail: indoor.detail,
      },
    ];

    plans.push({
      dayIndex: i + 1,
      dateIso,
      dayLabel,
      theme: themeObj.title,
      slots,
    });
  }

  return plans;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function toIcsDateTime(dateIso: string, hourMinuteFromIso: string): string {
  const cleanDate = dateIso.replace(/-/g, '');
  const timePart = (hourMinuteFromIso.split('T')[1] ?? '12:00').slice(0, 5);
  const cleanTime = timePart.replace(':', '') + '00';
  return `${cleanDate}T${cleanTime}`;
}

/**
 * Generates a valid RFC 5545 .ics calendar payload for Google Calendar / Apple / Outlook import
 * with zero OAuth or login required.
 */
export function buildRoutineIcs(
  input: RoutineGeneratorInput,
  horizon: RoutineHorizon,
): string {
  const plans = generateHouseholdRoutine(input, horizon);
  const dtStamp = '20261127T063000Z';
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//VayuPath//Urban Air Quality Assistant//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(`VayuPath Clean-Air Routine (${input.cityName})`)}`,
  ];

  plans.forEach((plan) => {
    const startDt = toIcsDateTime(plan.dateIso, input.safestWindow.startTime);
    const endDt = toIcsDateTime(
      plan.dateIso,
      input.safestWindow.windowEndLabelTime,
    );

    const summary =
      input.language === 'hi'
        ? `VayuPath: सबसे साफ़ वेंटिलेशन व बाहरी समय (${input.cityName})`
        : `VayuPath: Safest Ventilation & Outdoor Slot (${input.cityName})`;

    const description = [
      `${plan.dayLabel} — ${plan.theme}`,
      ...plan.slots.map((s) => `• ${s.title} (${s.timeWindow}): ${s.detail}`),
      '',
      'Awareness and daily planning only — not medical advice.',
    ].join('\n');

    lines.push(
      'BEGIN:VEVENT',
      `UID:vayupath-${plan.dateIso}-day${plan.dayIndex}@vayupath.local`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${startDt}`,
      `DTEND:${endDt}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `LOCATION:${escapeIcsText(input.cityName)}`,
      `DESCRIPTION:${escapeIcsText(description)}`,
      'END:VEVENT',
    );
  });

  lines.push('END:VCALENDAR');
  return lines.join('\r\n') + '\r\n';
}
