/**
 * Low-emission routine planner constants and 7-day themes.
 */

import type { Language } from '@/types/i18n';

export const SEVERE_CPCB_THRESHOLD = 300;
export const POOR_CPCB_THRESHOLD = 200;
export const ICS_PRODUCT_ID = '-//VayuPath//Urban Air Quality Assistant//EN';
export const DEFAULT_ICS_DTSTAMP = '20261127T063000Z';

export const SEVEN_DAY_THEMES: Record<
  Language,
  readonly { title: string; bonusTip: string }[]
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
