import type { CpcbCategoryId, PollutantKey, UsEpaCategoryId } from './aqi';

export type Language = 'en' | 'hi';

export interface Translations {
  appTitle: string;
  appSubtitle: string;
  skipToMain: string;
  languageLabel: string;
  disclaimerBanner: string;
  citySelectorHeading: string;
  searchPlaceholder: string;
  searchButton: string;
  searching: string;
  noCitiesFound: string;
  searchError: string;
  quickCitiesLabel: string;
  refreshButton: string;
  loadingAirQuality: string;
  offlineTitle: string;
  offlineDescription: string;
  errorTitle: string;
  errorDescription: string;
  retryButton: string;
  modeledDataNote: string;
  localTimeLabel: string;
  cpcbCardTitle: string;
  cpcbCardSubtitle: string;
  usEpaCardTitle: string;
  usEpaCardSubtitle: string;
  dominantPollutantLabel: string;
  pollutantBreakdownHeading: string;
  subIndexLabel: string;
  unavailable: string;
  explainerToggleTitle: string;
  explainerIntro: string;
  explainerPoints: Array<{ title: string; body: string }>;
  explainerDisclaimer: string;
  rhythmHeading: string;
  rhythmSubheading: string;
  safestWindowTitle: string;
  safestWindowHint: string;
  worstWindowTitle: string;
  worstWindowHint: string;
  avgPm25Label: string;
  cpcbLabel: string;
  usEpaLabel: string;
  chartInstruction: string;
  chartSummaryTitle: string;
  chartBarAriaPrefix: string;
  selectedHourLabel: string;
  dataSourceFooter: string;
  cpcbCategories: Record<CpcbCategoryId, { label: string; guidance: string }>;
  usEpaCategories: Record<UsEpaCategoryId, { label: string; guidance: string }>;
  pollutants: Record<PollutantKey, { short: string; name: string }>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appTitle: 'VayuPath',
    appSubtitle: 'Urban Air Quality Planner',
    skipToMain: 'Skip to main content',
    languageLabel: 'Select language',
    disclaimerBanner:
      'For awareness and daily planning only — not medical advice.',
    citySelectorHeading: 'Choose or search an Indian city',
    searchPlaceholder: 'Search city (e.g., Jaipur, Gurugram, Noida)...',
    searchButton: 'Search',
    searching: 'Searching...',
    noCitiesFound: 'No matching cities found. Try another spelling.',
    searchError: 'Could not search cities right now.',
    quickCitiesLabel: 'Quick-select cities',
    refreshButton: 'Refresh data',
    loadingAirQuality: 'Loading live hourly air quality...',
    offlineTitle: 'You appear to be offline',
    offlineDescription:
      'Reconnect to the internet to fetch live hourly Open-Meteo air quality data.',
    errorTitle: 'Unable to load air quality data',
    errorDescription:
      'The Open-Meteo service could not be reached right now. Please try again.',
    retryButton: 'Try again',
    modeledDataNote: 'Modeled outdoor hourly data (Open-Meteo CAMS)',
    localTimeLabel: 'Current local hour',
    cpcbCardTitle: 'India CPCB AQI',
    cpcbCardSubtitle: '6-pollutant NAQI scale (0–500)',
    usEpaCardTitle: 'US EPA AQI',
    usEpaCardSubtitle: '2024 PM2.5 & PM10 scale (0–500)',
    dominantPollutantLabel: 'Dominant pollutant',
    pollutantBreakdownHeading: 'Hourly pollutant levels & CPCB sub-indices',
    subIndexLabel: 'Sub-index',
    unavailable: 'N/A',
    explainerToggleTitle: 'Why do CPCB and US EPA numbers differ?',
    explainerIntro:
      'Both cards measure the exact same outdoor air concentrations, but apply different national breakpoint scales and pollutant sets.',
    explainerPoints: [
      {
        title: 'Stricter US EPA PM2.5 thresholds (2024)',
        body: 'At 60 µg/m³ PM2.5, India CPCB rates air as 100 (Satisfactory), whereas the 2024 US EPA scale rates the same 60 µg/m³ as ~154 (Unhealthy).',
      },
      {
        title: 'Pollutant coverage',
        body: 'India CPCB checks 6 pollutants (PM2.5, PM10, NO₂, SO₂, CO, O₃) and reports the highest sub-index; this US EPA card tracks PM2.5 and PM10.',
      },
      {
        title: 'Modeled outdoor data vs. health advice',
        body: 'Hourly values come from Open-Meteo atmospheric modeling, not a personal sensor or clinical diagnosis. Always consult a doctor for medical symptoms.',
      },
    ],
    explainerDisclaimer:
      'Note: Official 24-hour regulatory AQI uses 24-hour rolling averages; hourly values here support day-to-day ventilation planning.',
    rhythmHeading: '24-Hour Air Rhythm & Ventilation Window',
    rhythmSubheading:
      'Hourly PM2.5 forecast for the next 24 hours showing when outdoor air is cleanest or heaviest.',
    safestWindowTitle: 'Safest 2-Hour Window',
    safestWindowHint: 'Best slot to open windows for cross-ventilation or step out.',
    worstWindowTitle: 'Peak-Smog 2-Hour Window',
    worstWindowHint: 'Keep windows closed and avoid strenuous outdoor activity.',
    avgPm25Label: 'Avg PM2.5',
    cpcbLabel: 'CPCB',
    usEpaLabel: 'US EPA',
    chartInstruction:
      'Hover, tap, or tab across any hour bar to inspect exact PM2.5, CPCB, and US EPA values.',
    chartSummaryTitle: '24-hour accessible summary',
    chartBarAriaPrefix: 'Hour',
    selectedHourLabel: 'Selected hour details',
    dataSourceFooter:
      'Live hourly atmospheric data via Open-Meteo Air Quality & Geocoding APIs. CPCB NAQI (2014) and US EPA (2024) formulas.',
    cpcbCategories: {
      good: {
        label: 'Good',
        guidance: 'Minimal impact — suitable for normal outdoor activities.',
      },
      satisfactory: {
        label: 'Satisfactory',
        guidance: 'Acceptable outdoor air for most families.',
      },
      moderate: {
        label: 'Moderate',
        guidance: 'Prefer shorter outdoor exertion; ventilate during cleanest window.',
      },
      poor: {
        label: 'Poor',
        guidance: 'Limit prolonged outdoor exertion; keep doors shut during peak smog.',
      },
      very_poor: {
        label: 'Very Poor',
        guidance: 'Stay indoors during peak hours; use well-fitted N95/N99 outdoors.',
      },
      severe: {
        label: 'Severe',
        guidance: 'Avoid outdoor exertion; keep indoor spaces sealed until cleaner hours.',
      },
    },
    usEpaCategories: {
      good: {
        label: 'Good',
        guidance: 'Air quality poses little or no risk.',
      },
      moderate: {
        label: 'Moderate',
        guidance: 'Acceptable; unusually sensitive people should pace exertion.',
      },
      usg: {
        label: 'Sensitive Groups',
        guidance: 'Children, seniors, and sensitive adults should reduce outdoor time.',
      },
      unhealthy: {
        label: 'Unhealthy',
        guidance: 'Everyone should shorten vigorous outdoor activity.',
      },
      very_unhealthy: {
        label: 'Very Unhealthy',
        guidance: 'Move exercise indoors and ventilate only in the cleanest window.',
      },
      hazardous: {
        label: 'Hazardous',
        guidance: 'Stay indoors with filtered air and keep outdoor exposure minimal.',
      },
    },
    pollutants: {
      pm2_5: { short: 'PM2.5', name: 'Fine Particulate Matter' },
      pm10: { short: 'PM10', name: 'Coarse Particulate Matter' },
      no2: { short: 'NO₂', name: 'Nitrogen Dioxide' },
      so2: { short: 'SO₂', name: 'Sulphur Dioxide' },
      co: { short: 'CO', name: 'Carbon Monoxide' },
      o3: { short: 'O₃', name: 'Ozone' },
    },
  },
  hi: {
    appTitle: 'VayuPath (वायुपथ)',
    appSubtitle: 'शहरी वायु गुणवत्ता सहायक',
    skipToMain: 'मुख्य सामग्री पर जाएं',
    languageLabel: 'भाषा चुनें',
    disclaimerBanner:
      'केवल जागरूकता और दैनिक योजना के लिए — चिकित्सीय सलाह नहीं।',
    citySelectorHeading: 'भारतीय शहर चुनें या खोजें',
    searchPlaceholder: 'शहर खोजें (जैसे जयपुर, गुरुग्राम, नोएडा)...',
    searchButton: 'खोजें',
    searching: 'खोज जारी है...',
    noCitiesFound: 'कोई शहर नहीं मिला। कृपया सही नाम लिखकर पुनः प्रयास करें।',
    searchError: 'अभी शहर खोजना संभव नहीं है।',
    quickCitiesLabel: 'प्रमुख शहर',
    refreshButton: 'डेटा रीफ़्रेश करें',
    loadingAirQuality: 'ताज़ा प्रति-घंटा वायु गुणवत्ता लोड हो रही है...',
    offlineTitle: 'इंटरनेट कनेक्शन उपलब्ध नहीं है',
    offlineDescription:
      'Open-Meteo से लाइव प्रति-घंटा वायु गुणवत्ता डेटा पाने के लिए इंटरनेट से जुड़ें।',
    errorTitle: 'वायु गुणवत्ता डेटा लोड नहीं हो सका',
    errorDescription:
      'अभी Open-Meteo सेवा से संपर्क नहीं हो पा रहा है। कृपया पुनः प्रयास करें।',
    retryButton: 'पुनः प्रयास करें',
    modeledDataNote: 'मॉडल आधारित बाहरी प्रति-घंटा डेटा (Open-Meteo CAMS)',
    localTimeLabel: 'वर्तमान स्थानीय समय',
    cpcbCardTitle: 'भारत CPCB AQI',
    cpcbCardSubtitle: '6-प्रदूषक NAQI पैमाना (0–500)',
    usEpaCardTitle: 'US EPA AQI',
    usEpaCardSubtitle: '2024 PM2.5 और PM10 पैमाना (0–500)',
    dominantPollutantLabel: 'प्रमुख प्रदूषक',
    pollutantBreakdownHeading: 'प्रति-घंटा प्रदूषक स्तर और CPCB उप-सूचकांक',
    subIndexLabel: 'उप-सूचकांक',
    unavailable: 'उपलब्ध नहीं',
    explainerToggleTitle: 'CPCB और US EPA के अंक अलग क्यों होते हैं?',
    explainerIntro:
      'दोनों कार्ड एक ही बाहरी हवा की मात्रा को मापते हैं, लेकिन अलग-अलग राष्ट्रीय मानक और प्रदूषक सूची लागू करते हैं।',
    explainerPoints: [
      {
        title: 'US EPA (2024) के अधिक सख्त PM2.5 मानक',
        body: '60 µg/m³ PM2.5 पर भारत CPCB इसे 100 (संतोषजनक) मानता है, जबकि 2024 US EPA पैमाना उसी हवा को ~154 (अस्वास्थ्यकर) दिखाता है।',
      },
      {
        title: 'प्रदूषकों की संख्या में अंतर',
        body: 'CPCB 6 प्रदूषकों (PM2.5, PM10, NO₂, SO₂, CO, O₃) में से सबसे अधिक उप-सूचकांक चुनता है; यह US EPA कार्ड PM2.5 और PM10 पर आधारित है।',
      },
      {
        title: 'मॉडल डेटा बनाम चिकित्सीय सलाह',
        body: 'ये प्रति-घंटा मान Open-Meteo वायुमंडलीय मॉडल पर आधारित हैं, न कि व्यक्तिगत सेंसर या चिकित्सकीय जांच पर। स्वास्थ्य समस्या में डॉक्टर से सलाह लें।',
      },
    ],
    explainerDisclaimer:
      'नोट: आधिकारिक 24-घंटे का AQI 24-घंटे के औसत पर बनता है; यहाँ प्रति-घंटा मान दैनिक वेंटिलेशन योजना के लिए हैं।',
    rhythmHeading: '24-घंटे की वायु लय और वेंटिलेशन समय',
    rhythmSubheading:
      'अगले 24 घंटों का प्रति-घंटा PM2.5 पूर्वानुमान — कब हवा सबसे साफ़ और कब सबसे भारी रहेगी।',
    safestWindowTitle: 'सबसे सुरक्षित 2-घंटे का समय',
    safestWindowHint:
      'क्रॉस-वेंटिलेशन के लिए खिड़कियाँ खोलने या बाहर निकलने का सबसे उपयुक्त समय।',
    worstWindowTitle: 'चरम धुंध (पीक-स्मॉग) 2-घंटे',
    worstWindowHint:
      'इस समय खिड़कियाँ बंद रखें और बाहर कठिन शारीरिक गतिविधि से बचें।',
    avgPm25Label: 'औसत PM2.5',
    cpcbLabel: 'CPCB',
    usEpaLabel: 'US EPA',
    chartInstruction:
      'सटीक PM2.5, CPCB और US EPA मान देखने के लिए किसी भी घंटे के बार पर होवर, टैप या Tab करें।',
    chartSummaryTitle: '24-घंटे का सुलभ सारांश',
    chartBarAriaPrefix: 'घंटा',
    selectedHourLabel: 'चयनित घंटे का विवरण',
    dataSourceFooter:
      'Open-Meteo वायु गुणवत्ता और जियोकोडिंग API से लाइव डेटा। CPCB NAQI (2014) व US EPA (2024) सूत्र।',
    cpcbCategories: {
      good: {
        label: 'अच्छा',
        guidance: 'न्यूनतम प्रभाव — सामान्य बाहरी गतिविधियों के लिए उपयुक्त।',
      },
      satisfactory: {
        label: 'संतोषजनक',
        guidance: 'अधिकांश परिवारों के लिए बाहरी हवा स्वीकार्य है।',
      },
      moderate: {
        label: 'मध्यम',
        guidance: 'बाहरी समय सीमित रखें; सबसे साफ़ 2-घंटे में ही हवा बदलें।',
      },
      poor: {
        label: 'खराब',
        guidance: 'लंबे समय तक बाहर व्यायाम न करें; पीक-स्मॉग में दरवाजे बंद रखें।',
      },
      very_poor: {
        label: 'बहुत खराब',
        guidance: 'पीक समय में अंदर रहें; बाहर जाने पर सही फिट वाला N95/N99 पहनें।',
      },
      severe: {
        label: 'गंभीर',
        guidance: 'बाहरी श्रम से बचें; साफ़ समय आने तक घर को बंद रखें।',
      },
    },
    usEpaCategories: {
      good: {
        label: 'अच्छा',
        guidance: 'वायु गुणवत्ता का जोखिम न के बराबर है।',
      },
      moderate: {
        label: 'मध्यम',
        guidance: 'स्वीकार्य; अति संवेदनशील लोग श्रम की गति धीमी रखें।',
      },
      usg: {
        label: 'संवेदनशील समूह',
        guidance: 'बच्चों, बुजुर्गों और संवेदनशील वयस्कों को बाहर कम समय रहना चाहिए।',
      },
      unhealthy: {
        label: 'अस्वास्थ्यकर',
        guidance: 'सभी लोग बाहर की कठिन गतिविधि कम करें।',
      },
      very_unhealthy: {
        label: 'बहुत अस्वास्थ्यकर',
        guidance: 'व्यायाम घर के अंदर करें और केवल सबसे साफ़ समय में वेंटिलेशन करें।',
      },
      hazardous: {
        label: 'खतरनाक',
        guidance: 'फ़िल्टर की गई हवा के साथ घर के अंदर रहें और बाहर जाना टालें।',
      },
    },
    pollutants: {
      pm2_5: { short: 'PM2.5', name: 'सूक्ष्म कण' },
      pm10: { short: 'PM10', name: 'मोटे कण' },
      no2: { short: 'NO₂', name: 'नाइट्रोजन डाइऑक्साइड' },
      so2: { short: 'SO₂', name: 'सल्फर डाइऑक्साइड' },
      co: { short: 'CO', name: 'कार्बन मोनोऑक्साइड' },
      o3: { short: 'O₃', name: 'ओज़ोन' },
    },
  },
};

export interface SemanticTone {
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  accentBar: string;
  cardBorder: string;
  barHex: string;
}

/**
 * WCAG 2.2 AA high-contrast semantic palettes (text vs background >= 4.5:1).
 */
export function getCpcbTone(category: CpcbCategoryId): SemanticTone {
  switch (category) {
    case 'good':
      return {
        badgeBg: 'bg-emerald-50',
        badgeText: 'text-emerald-900',
        badgeBorder: 'border-emerald-300',
        accentBar: 'bg-emerald-700',
        cardBorder: 'border-emerald-200',
        barHex: '#047857',
      };
    case 'satisfactory':
      return {
        badgeBg: 'bg-teal-50',
        badgeText: 'text-teal-900',
        badgeBorder: 'border-teal-300',
        accentBar: 'bg-teal-700',
        cardBorder: 'border-teal-200',
        barHex: '#0f766e',
      };
    case 'moderate':
      return {
        badgeBg: 'bg-amber-50',
        badgeText: 'text-amber-950',
        badgeBorder: 'border-amber-400',
        accentBar: 'bg-amber-700',
        cardBorder: 'border-amber-300',
        barHex: '#b45309',
      };
    case 'poor':
      return {
        badgeBg: 'bg-orange-50',
        badgeText: 'text-orange-950',
        badgeBorder: 'border-orange-400',
        accentBar: 'bg-orange-700',
        cardBorder: 'border-orange-300',
        barHex: '#c2410c',
      };
    case 'very_poor':
      return {
        badgeBg: 'bg-red-50',
        badgeText: 'text-red-950',
        badgeBorder: 'border-red-400',
        accentBar: 'bg-red-700',
        cardBorder: 'border-red-300',
        barHex: '#b91c1c',
      };
    case 'severe':
      return {
        badgeBg: 'bg-fuchsia-50',
        badgeText: 'text-fuchsia-950',
        badgeBorder: 'border-fuchsia-400',
        accentBar: 'bg-fuchsia-900',
        cardBorder: 'border-fuchsia-300',
        barHex: '#701a75',
      };
  }
}

export function getUsEpaTone(category: UsEpaCategoryId): SemanticTone {
  switch (category) {
    case 'good':
      return getCpcbTone('good');
    case 'moderate':
      return getCpcbTone('moderate');
    case 'usg':
      return getCpcbTone('poor');
    case 'unhealthy':
      return getCpcbTone('very_poor');
    case 'very_unhealthy':
      return {
        badgeBg: 'bg-purple-50',
        badgeText: 'text-purple-950',
        badgeBorder: 'border-purple-400',
        accentBar: 'bg-purple-800',
        cardBorder: 'border-purple-300',
        barHex: '#6b21a8',
      };
    case 'hazardous':
      return getCpcbTone('severe');
  }
}
