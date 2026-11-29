import type { AppTranslations } from '@/types/i18n';

export const HI_TRANSLATIONS: AppTranslations = {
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
  boundaryErrorTitle: 'VayuPath प्रदर्शित करने में अस्थायी समस्या आई',
  boundaryErrorDescription:
    'एक तकनीकी त्रुटि हुई है। आपका सहेजा गया पारिवारिक प्रोफ़ाइल इस डिवाइस पर सुरक्षित है।',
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
      guidance:
        'बच्चों, बुजुर्गों और संवेदनशील वयस्कों को बाहर कम समय रहना चाहिए।',
    },
    unhealthy: {
      label: 'अस्वास्थ्यकर',
      guidance: 'सभी लोग बाहर की कठिन गतिविधि कम करें।',
    },
    very_unhealthy: {
      label: 'बहुत अस्वास्थ्यकर',
      guidance:
        'व्यायाम घर के अंदर करें और केवल सबसे साफ़ समय में वेंटिलेशन करें।',
    },
    hazardous: {
      label: 'खतरनाक',
      guidance:
        'फ़िल्टर की गई हवा के साथ घर के अंदर रहें और बाहर जाना टालें।',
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
    invalidDimensions:
      'ACH की गणना के लिए सही लंबाई, चौड़ाई, ऊँचाई और CADR दर्ज करें।',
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
        equation:
          'I = ((I_Hi − I_Lo) / (BP_Hi − BP_Lo)) × (C − BP_Lo) + I_Lo',
        note: 'अधिकतम उप-सूचकांक ही समग्र AQI है। CPCB के लिए Open-Meteo CO (µg/m³) को 1,000 से विभाजित कर mg/m³ में बदला जाता है।',
      },
      {
        name: 'कमरे का ACH व 80% PM2.5 कमी',
        equation:
          'ACH = CADR (m³/h) / Volume (m³);  t_80% = ln(5) / ACH × 60 मिनट',
        note: 'समान रूप से मिश्रित इनडोर हवा के प्रथम-क्रम क्षय मॉडल पर आधारित।',
      },
      {
        name: 'अनुमानित श्वसन व Berkeley Earth समतुल्य',
        equation: 'सिगरेट समतुल्य = 24-घंटे प्रभावी PM2.5 (µg/m³) / 22',
        note: 'इनडोर रिसाव, रसोई ईंधन और यात्रा अवधि का शैक्षणिक अनुमान।',
      },
      {
        name: 'कॉलोनी व RWA उत्सर्जन बचत',
        equation:
          'CO₂ (kg) = परिवार × साप्ताहिक ट्रिप × 4.33 × 12 km × 0.145 kg/km',
        note: 'स्थानीय टेलपाइप PM2.5 बचत के लिए 0.045 g/km कारक उपयोग होता है।',
      },
    ],
  },
};
