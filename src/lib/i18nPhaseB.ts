import type { CommuteMode, CookingFuel, ExposureRiskTier } from './household';
import type { AchRating } from './indoor';
import type { Language } from './i18n';

export interface PhaseBTranslations {
  workbenchHeading: string;
  workbenchSubheading: string;
  methodologyButton: string;
  tabs: {
    profileRoutine: string;
    indoorHub: string;
    community: string;
    assistant: string;
  };
  profiler: {
    heading: string;
    savedNote: string;
    resetButton: string;
    adultsLabel: string;
    childrenLabel: string;
    seniorsLabel: string;
    sensitivityLabel: string;
    sensitivityHint: string;
    purifierLabel: string;
    yesLabel: string;
    noLabel: string;
    cookingLabel: string;
    cookingOptions: Record<CookingFuel, string>;
    commuteLabel: string;
    commuteOptions: Record<CommuteMode, string>;
    estimateHeading: string;
    effective24hLabel: string;
    indoorPmLabel: string;
    dailyMassLabel: string;
    cigaretteEqLabel: string;
    whoRatioLabel: string;
    riskTierLabel: string;
    riskTiers: Record<ExposureRiskTier, string>;
    educationalDisclaimer: string;
  };
  routine: {
    heading: string;
    subheading: string;
    oneDayTab: string;
    sevenDayTab: string;
    exportIcsButton: string;
    exportedNotice: string;
  };
  indoor: {
    heading: string;
    tabSizer: string;
    tabHacks: string;
    unitLabel: string;
    unitFt: string;
    unitM: string;
    lengthLabel: string;
    widthLabel: string;
    heightLabel: string;
    deviceLabel: string;
    customCfmLabel: string;
    achResultLabel: string;
    timeTo80Label: string;
    minutesUnit: string;
    roomVolumeLabel: string;
    targetAchHint: string;
    invalidDimensions: string;
    ratings: Record<AchRating, string>;
  };
  community: {
    heading: string;
    subheading: string;
    familiesLabel: string;
    familiesUnit: string;
    tripsLabel: string;
    tripsUnit: string;
    co2SavedLabel: string;
    pm25AvoidedLabel: string;
    tripsAvoidedLabel: string;
    formulaTitle: string;
    alertCardTitle: string;
    copyAlertButton: string;
    copiedAlertButton: string;
    shareAlertButton: string;
  };
  assistant: {
    heading: string;
    subheading: string;
    inputLabel: string;
    inputPlaceholder: string;
    sendButton: string;
    sending: string;
    quickPromptsLabel: string;
    quickPrompts: string[];
    actionItemsTitle: string;
    citationsTitle: string;
    followUpsTitle: string;
    modeGeminiLabel: string;
    modeFallbackLabel: string;
  };
  methodology: {
    title: string;
    subtitle: string;
    closeButton: string;
    formulasHeading: string;
    sourcesHeading: string;
    formulas: Array<{ name: string; equation: string; note: string }>;
  };
}

export const PHASE_B_TRANSLATIONS: Record<Language, PhaseBTranslations> = {
  en: {
    workbenchHeading: 'Family Action, Indoor Air & Community Hub',
    workbenchSubheading:
      'Personalize daily low-emission routines, size indoor filtration, simulate colony impact, and ask the grounded assistant.',
    methodologyButton: 'Methodology & Sources',
    tabs: {
      profileRoutine: 'Profile & Routine',
      indoorHub: 'Indoor Air Hub',
      community: 'Community & RWA',
      assistant: 'Ask VayuPath AI',
    },
    profiler: {
      heading: 'Household Risk Profiler',
      savedNote: 'Saved automatically on this device',
      resetButton: 'Reset defaults',
      adultsLabel: 'Adults',
      childrenLabel: 'Children (<12)',
      seniorsLabel: 'Seniors (60+)',
      sensitivityLabel: 'Asthma / Respiratory sensitivity in household',
      sensitivityHint: 'Adjusts exposure tier and indoor-first guidance',
      purifierLabel: 'Air purifier at home',
      yesLabel: 'Yes',
      noLabel: 'No',
      cookingLabel: 'Cooking fuel',
      cookingOptions: {
        lpg_induction: 'LPG / Induction',
        biomass: 'Biomass / Solid fuel',
      },
      commuteLabel: 'Primary daily commute',
      commuteOptions: {
        car: 'Car',
        two_wheeler: 'Two-wheeler',
        public_transit: 'Public Transit (Metro/Bus)',
        walk_cycle: 'Walk / Cycle',
        wfh: 'Work from Home',
      },
      estimateHeading: 'Indicative Daily PM2.5 Inhalation Estimate',
      effective24hLabel: '24h Weighted PM2.5',
      indoorPmLabel: 'Est. Indoor PM2.5',
      dailyMassLabel: 'Indicative Daily Dose',
      cigaretteEqLabel: 'Berkeley Earth Eq.',
      whoRatioLabel: 'vs. WHO 24h (15 µg/m³)',
      riskTierLabel: 'Profile Exposure Tier',
      riskTiers: {
        low: 'Low',
        moderate: 'Moderate',
        elevated: 'Elevated',
        high: 'High',
      },
      educationalDisclaimer:
        'Educational exposure model based on Berkeley Earth (~22 µg/m³ ≈ 1 cigarette/day) and WHO 2021 reference curves — NOT medical advice or a clinical measurement.',
    },
    routine: {
      heading: '1-Day & 7-Day Low-Emission Routine',
      subheading:
        'Anchored to your city’s live safest 2-hour ventilation window and household setup.',
      oneDayTab: '1-Day Plan',
      sevenDayTab: '7-Day Plan',
      exportIcsButton: 'Export to Google Calendar (.ics)',
      exportedNotice: 'Calendar (.ics) downloaded — open to import into Google Calendar.',
    },
    indoor: {
      heading: 'Indoor Air Hub',
      tabSizer: 'Room ACH & DIY CR Box Sizer',
      tabHacks: 'Zero-Cost Indoor Air Hacks',
      unitLabel: 'Room unit',
      unitFt: 'Feet (ft)',
      unitM: 'Meters (m)',
      lengthLabel: 'Length',
      widthLabel: 'Width',
      heightLabel: 'Ceiling Height',
      deviceLabel: 'Purifier or DIY Setup',
      customCfmLabel: 'Custom CADR (CFM)',
      achResultLabel: 'Estimated Air Changes / Hour',
      timeTo80Label: 'Time to Reduce Indoor PM2.5 by 80%',
      minutesUnit: 'mins',
      roomVolumeLabel: 'Room Volume',
      targetAchHint: 'Aim for 4–6 ACH in bedrooms during Poor/Severe smog.',
      invalidDimensions: 'Enter positive room dimensions and CADR to calculate ACH.',
      ratings: {
        low: 'Low (<2 ACH)',
        fair: 'Fair (2–4 ACH)',
        good: 'Good (4–6 ACH)',
        excellent: 'Strong (6+ ACH)',
      },
    },
    community: {
      heading: 'Community & RWA Impact Simulator',
      subheading:
        'Estimate monthly emissions avoided when colony households shift short private vehicle trips.',
      familiesLabel: 'Families in your colony / RWA participating',
      familiesUnit: 'families',
      tripsLabel: 'Weekly car/scooter trips replaced with Metro, carpool, or WFH',
      tripsUnit: 'trips / week / family',
      co2SavedLabel: 'Monthly CO₂ Saved',
      pm25AvoidedLabel: 'Local Tailpipe PM2.5 Avoided',
      tripsAvoidedLabel: 'Monthly Trips Replaced',
      formulaTitle: 'Transparent Formula Breakdown',
      alertCardTitle: 'Bilingual Smog Alert Card (WhatsApp-Ready)',
      copyAlertButton: 'Copy / Share Bilingual Smog Alert Card',
      copiedAlertButton: 'Copied Bilingual Alert!',
      shareAlertButton: 'Share via Device',
    },
    assistant: {
      heading: 'Grounded VayuPath Assistant',
      subheading:
        'Ask about today’s AQI bands, N95 mask seal, ventilation windows, kids/seniors care, or low-emission swaps.',
      inputLabel: 'Ask a planning question',
      inputPlaceholder:
        'e.g., How do I check N95 mask fit, or when should kids go out today?',
      sendButton: 'Ask Assistant',
      sending: 'Thinking...',
      quickPromptsLabel: 'Suggested questions',
      quickPrompts: [
        'When is it safest to ventilate our home today?',
        'How should kids and seniors handle today’s AQI?',
        'How do we check N95/N99 mask fit properly?',
        'What low-emission swaps help most this week?',
      ],
      actionItemsTitle: 'Recommended Daily Actions',
      citationsTitle: 'Grounded Knowledge Sources',
      followUpsTitle: 'Follow-up questions',
      modeGeminiLabel: 'Gemini 3.5 Flash-Lite (Grounded)',
      modeFallbackLabel: 'Deterministic Grounded Engine (Offline-Safe)',
    },
    methodology: {
      title: 'Methodology & Authoritative Sources',
      subtitle:
        'Exact mathematical models and public references powering VayuPath — transparent and educational.',
      closeButton: 'Close',
      formulasHeading: 'Formulas Used in VayuPath',
      sourcesHeading: 'Reference Institutions & Guidelines',
      formulas: [
        {
          name: 'CPCB & US EPA AQI Sub-Index',
          equation: 'I = ((I_Hi − I_Lo) / (BP_Hi − BP_Lo)) × (C − BP_Lo) + I_Lo',
          note: 'Overall AQI is the maximum pollutant sub-index. Open-Meteo CO (µg/m³) is divided by 1,000 to mg/m³ for CPCB.',
        },
        {
          name: 'Room ACH & 80% PM2.5 Decay',
          equation: 'ACH = CADR (m³/h) / Volume (m³);  t_80% = ln(5) / ACH × 60 mins',
          note: 'Assumes well-mixed indoor air under first-order exponential decay.',
        },
        {
          name: 'Indicative Exposure & Berkeley Earth Eq.',
          equation: 'Cigarette Eq. = Effective 24h PM2.5 (µg/m³) / 22',
          note: 'Educational heuristic combining indoor infiltration, cooking fuel, and commute duration.',
        },
        {
          name: 'Community & RWA Emissions Avoided',
          equation: 'CO₂ (kg) = Families × Weekly Trips × 4.33 × 12 km × 0.145 kg/km',
          note: 'Local tailpipe PM2.5 avoided uses 0.045 g/km across the same replaced trip distance.',
        },
      ],
    },
  },
  hi: {
    workbenchHeading: 'परिवार योजना, इनडोर हवा और कॉलोनी केंद्र',
    workbenchSubheading:
      'दैनिक कम-उत्सर्जन दिनचर्या बनाएं, कमरे का ACH जांचें, RWA प्रभाव देखें और ग्राउंडेड सहायक से पूछें।',
    methodologyButton: 'पद्धति और स्रोत',
    tabs: {
      profileRoutine: 'प्रोफ़ाइल और दिनचर्या',
      indoorHub: 'इनडोर एयर हब',
      community: 'कॉलोनी और RWA',
      assistant: 'VayuPath AI सहायक',
    },
    profiler: {
      heading: 'पारिवारिक जोखिम प्रोफ़ाइलर',
      savedNote: 'इस डिवाइस पर स्वतः सहेजा गया',
      resetButton: 'रीसेट करें',
      adultsLabel: 'वयस्क',
      childrenLabel: 'बच्चे (<12)',
      seniorsLabel: 'बुजुर्ग (60+)',
      sensitivityLabel: 'घर में अस्थमा / श्वसन संवेदनशीलता',
      sensitivityHint: 'जोखिम स्तर और इनडोर सलाह को समायोजित करता है',
      purifierLabel: 'घर में एयर प्यूरीफ़ायर उपलब्ध',
      yesLabel: 'हाँ',
      noLabel: 'नहीं',
      cookingLabel: 'रसोई ईंधन',
      cookingOptions: {
        lpg_induction: 'LPG / इंडक्शन',
        biomass: 'बायोमास / ठोस ईंधन',
      },
      commuteLabel: 'दैनिक यात्रा का मुख्य साधन',
      commuteOptions: {
        car: 'कार',
        two_wheeler: 'दोपहिया (स्कूटर/बाइक)',
        public_transit: 'मेट्रो / बस',
        walk_cycle: 'पैदल / साइकिल',
        wfh: 'घर से काम (WFH)',
      },
      estimateHeading: 'अनुमानित दैनिक PM2.5 श्वसन मॉडल',
      effective24hLabel: '24-घंटे भारित PM2.5',
      indoorPmLabel: 'अनुमानित इनडोर PM2.5',
      dailyMassLabel: 'अनुमानित दैनिक मात्रा',
      cigaretteEqLabel: 'Berkeley Earth समतुल्य',
      whoRatioLabel: 'WHO 24h (15 µg/m³) तुलना',
      riskTierLabel: 'प्रोफ़ाइल जोखिम स्तर',
      riskTiers: {
        low: 'कम',
        moderate: 'मध्यम',
        elevated: 'बढ़ा हुआ',
        high: 'उच्च',
      },
      educationalDisclaimer:
        'यह Berkeley Earth (~22 µg/m³ ≈ 1 सिगरेट/दिन) और WHO 2021 संदर्भ वक्र पर आधारित एक शैक्षणिक मॉडल है — चिकित्सीय सलाह नहीं।',
    },
    routine: {
      heading: '1-दिवसीय और 7-दिवसीय कम-उत्सर्जन दिनचर्या',
      subheading:
        'आपके शहर के सबसे साफ़ 2-घंटे के वेंटिलेशन समय और पारिवारिक प्रोफ़ाइल के अनुसार।',
      oneDayTab: '1-दिन योजना',
      sevenDayTab: '7-दिन योजना',
      exportIcsButton: 'Google Calendar में एक्सपोर्ट (.ics)',
      exportedNotice: 'कैलेंडर (.ics) डाउनलोड हो गया — Google Calendar में खोलें।',
    },
    indoor: {
      heading: 'इनडोर एयर हब',
      tabSizer: 'कमरे का ACH और DIY CR बॉक्स कैलकुलेटर',
      tabHacks: 'बिना खर्च वाले इनडोर उपाय',
      unitLabel: 'इकाई चुनें',
      unitFt: 'फ़ीट (ft)',
      unitM: 'मीटर (m)',
      lengthLabel: 'लंबाई',
      widthLabel: 'चौड़ाई',
      heightLabel: 'छत की ऊँचाई',
      deviceLabel: 'प्यूरीफ़ायर या DIY सेटअप',
      customCfmLabel: 'कस्टम CADR (CFM)',
      achResultLabel: 'अनुमानित हवा बदलाव / घंटा (ACH)',
      timeTo80Label: 'इनडोर PM2.5 को 80% घटाने का समय',
      minutesUnit: 'मिनट',
      roomVolumeLabel: 'कमरे का आयतन',
      targetAchHint: 'खराब/गंभीर स्मॉग में बेडरूम के लिए 4–6 ACH का लक्ष्य रखें।',
      invalidDimensions: 'ACH की गणना के लिए सही लंबाई, चौड़ाई, ऊँचाई और CADR दर्ज करें।',
      ratings: {
        low: 'कम (<2 ACH)',
        fair: 'ठीक (2–4 ACH)',
        good: 'अच्छा (4–6 ACH)',
        excellent: 'उत्कृष्ट (6+ ACH)',
      },
    },
    community: {
      heading: 'कॉलोनी और RWA प्रभाव सिम्युलेटर',
      subheading:
        'जब कॉलोनी के परिवार निजी वाहन की छोटी यात्राएँ मेट्रो, कारपूल या WFH से बदलते हैं तो मासिक बचत देखें।',
      familiesLabel: 'सहभागी परिवार (कॉलोनी / RWA)',
      familiesUnit: 'परिवार',
      tripsLabel: 'साप्ताहिक बदली गई कार/स्कूटर यात्राएँ',
      tripsUnit: 'ट्रिप / सप्ताह / परिवार',
      co2SavedLabel: 'मासिक CO₂ बचत',
      pm25AvoidedLabel: 'स्थानीय टेलपाइप PM2.5 बचाव',
      tripsAvoidedLabel: 'मासिक बदली गई यात्राएँ',
      formulaTitle: 'पारदर्शी सूत्र विवरण',
      alertCardTitle: 'द्विभाषी स्मॉग अलर्ट कार्ड (WhatsApp के लिए तैयार)',
      copyAlertButton: 'द्विभाषी स्मॉग अलर्ट कॉपी / शेयर करें',
      copiedAlertButton: 'अलर्ट कॉपी हो गया!',
      shareAlertButton: 'डिवाइस से शेयर करें',
    },
    assistant: {
      heading: 'ग्राउंडेड VayuPath सहायक',
      subheading:
        'आज के AQI, N95 मास्क फिट, वेंटिलेशन समय, बच्चों/बुजुर्गों की सावधानी या कम-उत्सर्जन उपायों के बारे में पूछें।',
      inputLabel: 'दैनिक योजना से जुड़ा प्रश्न लिखें',
      inputPlaceholder:
        'जैसे: आज खिड़कियाँ कब खोलें, या N95 मास्क की सही सील कैसे जांचें?',
      sendButton: 'सहायक से पूछें',
      sending: 'उत्तर तैयार हो रहा है...',
      quickPromptsLabel: 'त्वरित प्रश्न',
      quickPrompts: [
        'आज घर में वेंटिलेशन के लिए सबसे सुरक्षित समय कब है?',
        'आज के AQI में बच्चों और बुजुर्गों के लिए क्या सावधानी रखें?',
        'N95/N99 मास्क की सही फिट और सील कैसे जांचें?',
        'इस सप्ताह कौन-से कम-उत्सर्जन बदलाव सबसे अधिक मदद करेंगे?',
      ],
      actionItemsTitle: 'सुझाए गए दैनिक कदम',
      citationsTitle: 'आधारित ज्ञान स्रोत',
      followUpsTitle: 'अगले प्रश्न',
      modeGeminiLabel: 'Gemini 3.5 Flash-Lite (ग्राउंडेड)',
      modeFallbackLabel: 'निर्णयात्मक ग्राउंडेड इंजन (ऑफ़लाइन-सुरक्षित)',
    },
    methodology: {
      title: 'पद्धति और प्रामाणिक स्रोत',
      subtitle:
        'VayuPath में प्रयुक्त सटीक गणितीय सूत्र और सार्वजनिक संदर्भ — पारदर्शी एवं शैक्षणिक।',
      closeButton: 'बंद करें',
      formulasHeading: 'VayuPath में प्रयुक्त सूत्र',
      sourcesHeading: 'संदर्भ संस्थान और दिशानिर्देश',
      formulas: [
        {
          name: 'CPCB और US EPA उप-सूचकांक',
          equation: 'I = ((I_Hi − I_Lo) / (BP_Hi − BP_Lo)) × (C − BP_Lo) + I_Lo',
          note: 'अधिकतम उप-सूचकांक ही समग्र AQI है। CPCB के लिए Open-Meteo CO (µg/m³) को 1,000 से विभाजित कर mg/m³ में बदला जाता है।',
        },
        {
          name: 'कमरे का ACH व 80% PM2.5 कमी',
          equation: 'ACH = CADR (m³/h) / Volume (m³);  t_80% = ln(5) / ACH × 60 मिनट',
          note: 'समान रूप से मिश्रित इनडोर हवा के प्रथम-क्रम क्षय मॉडल पर आधारित।',
        },
        {
          name: 'अनुमानित श्वसन व Berkeley Earth समतुल्य',
          equation: 'सिगरेट समतुल्य = 24-घंटे प्रभावी PM2.5 (µg/m³) / 22',
          note: 'इनडोर रिसाव, रसोई ईंधन और यात्रा अवधि का शैक्षणिक अनुमान।',
        },
        {
          name: 'कॉलोनी व RWA उत्सर्जन बचत',
          equation: 'CO₂ (kg) = परिवार × साप्ताहिक ट्रिप × 4.33 × 12 km × 0.145 kg/km',
          note: 'स्थानीय टेलपाइप PM2.5 बचत के लिए 0.045 g/km कारक उपयोग होता है।',
        },
      ],
    },
  },
};
