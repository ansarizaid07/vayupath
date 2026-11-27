/**
 * Curated local knowledge base and authoritative methodology citations
 * used to ground both Gemini 3.5 Flash-Lite and the deterministic fallback engine.
 */

export type KnowledgeTopic =
  | 'cpcb_bands'
  | 'mask_fit'
  | 'ventilation_timing'
  | 'kids_seniors'
  | 'low_emission_swaps'
  | 'indoor_diy';

export interface KnowledgeEntry {
  id: KnowledgeTopic;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  factsEn: string[];
  factsHi: string[];
  sourceLabel: string;
}

export interface MethodologySource {
  id: string;
  organization: string;
  titleEn: string;
  titleHi: string;
  formulaSummaryEn: string;
  formulaSummaryHi: string;
  url: string;
}

export const KNOWLEDGE_BASE_ENTRIES: readonly KnowledgeEntry[] = [
  {
    id: 'cpcb_bands',
    titleEn: 'India CPCB NAQI Bands (0–500)',
    titleHi: 'भारत CPCB NAQI श्रेणियाँ (0–500)',
    summaryEn:
      'CPCB computes sub-indices across PM2.5, PM10, NO2, SO2, CO, and O3 and reports the highest sub-index: 0–50 Good, 51–100 Satisfactory, 101–200 Moderate, 201–300 Poor, 301–400 Very Poor, 401–500 Severe.',
    summaryHi:
      'CPCB छह प्रदूषकों (PM2.5, PM10, NO2, SO2, CO, O3) के उप-सूचकांक में से सबसे उच्च मान को AQI मानता है: 0–50 अच्छा, 51–100 संतोषजनक, 101–200 मध्यम, 201–300 खराब, 301–400 बहुत खराब, 401–500 गंभीर।',
    factsEn: [
      'CPCB Good/Satisfactory PM2.5 range goes up to 60 µg/m³, which already maps to ~154 (Unhealthy) on the 2024 US EPA scale.',
      'Above CPCB 200 (Poor), outdoor prolonged exertion should be shortened; above 300 (Very Poor), keep windows shut except brief clean-window airing.',
    ],
    factsHi: [
      'CPCB में 60 µg/m³ PM2.5 तक "संतोषजनक" (AQI 100) माना जाता है, जबकि 2024 US EPA पैमाने पर यही ~154 (अस्वास्थ्यकर) है।',
      'CPCB 200 से ऊपर बाहर कठिन व्यायाम घटाएं; 300 से ऊपर केवल सबसे साफ़ समय में सीमित वेंटिलेशन करें।',
    ],
    sourceLabel: 'Central Pollution Control Board (CPCB India)',
  },
  {
    id: 'mask_fit',
    titleEn: 'N95 / N99 / FFP2 Mask Fit & Seal',
    titleHi: 'N95 / N99 / FFP2 मास्क फिट और सील',
    summaryEn:
      'Surgical masks and cloth gamchas/scarves leave large cheek and nose gaps that let PM2.5 bypass filtration. Use a certified N95, N99, or FFP2 respirator pressed snugly around the nose bridge and chin.',
    summaryHi:
      'कपड़े के स्कार्फ या सर्जिकल मास्क के किनारों से PM2.5 कण अंदर चले जाते हैं। नाक की पट्टी और ठुड्डी पर कसकर बैठने वाला प्रमाणित N95, N99 या FFP2 मास्क ही प्रभावी है।',
    factsEn: [
      'Pinch the metal nose clip with both hands and perform a quick exhale check for air leaks around the eyes/cheeks.',
      'Dual head-strap N95 masks generally seal tighter than ear-loop masks during two-wheeler or metro commutes.',
      'Replace disposable N95 respirators once straps loosen, moisture builds up, or breathing resistance rises.',
    ],
    factsHi: [
      'दोनों हाथों से नाक की मेटल क्लिप दबाएं और सांस छोड़कर जांचें कि आंखों या गालों के पास हवा लीक न हो।',
      'दोपहिया या मेट्रो यात्रा में हेड-स्ट्रैप वाला N95 मास्क ईयर-लूप की तुलना में बेहतर सील देता है।',
      'पट्टियाँ ढीली होने, नमी भरने या सांस लेने में दबाव लगने पर मास्क बदल दें।',
    ],
    sourceLabel: 'US EPA & WHO Mask Guidance',
  },
  {
    id: 'ventilation_timing',
    titleEn: 'Ventilation Timing & Thermal Inversion',
    titleHi: 'वेंटिलेशन समय और तापीय व्युत्क्रमण (Inversion)',
    summaryEn:
      'Winter smog in North Indian cities typically peaks late night and early morning due to shallow boundary layers and low wind, and eases during afternoon mixing hours.',
    summaryHi:
      'सर्दियों में उत्तर भारतीय शहरों में रात व सुबह हवा स्थिर होने से धुंध चरम पर रहती है, जबकि दोपहर में धूप और हवा के मिश्रण से प्रदूषण अक्सर घटता है।',
    factsEn: [
      'Use VayuPath’s 24-hour safest 2-hour window to open opposite windows for 20–30 minutes of cross-ventilation.',
      'Keep balcony and exterior doors closed with damp towel draft blockers during the peak-smog 2-hour window.',
    ],
    factsHi: [
      'सबसे साफ़ 2-घंटे के समय में विपरीत दिशा की खिड़कियाँ 20–30 मिनट खोलकर क्रॉस-वेंटिलेशन करें।',
      'चरम धुंध वाले 2 घंटों में दरवाज़े-खिड़कियाँ बंद रखें और नीचे गीले तौलिए से गैप रोकें।',
    ],
    sourceLabel: 'Open-Meteo CAMS & CPCB',
  },
  {
    id: 'kids_seniors',
    titleEn: 'Precautions for Children (<12), Seniors (60+) & Sensitive Adults',
    titleHi: 'बच्चों (<12), बुजुर्गों (60+) व संवेदनशील लोगों के लिए सावधानियाँ',
    summaryEn:
      'Children breathe faster relative to body weight, and seniors or people with asthma/respiratory sensitivity experience stronger irritation during PM2.5 spikes.',
    summaryHi:
      'बच्चों की सांस लेने की दर अधिक होती है और बुजुर्गों या अस्थमा/श्वसन संवेदनशीलता वाले सदस्यों पर PM2.5 का प्रभाव अधिक दिखता है।',
    factsEn: [
      'Move kids’ playground running and seniors’ morning walks indoors whenever CPCB AQI exceeds 200 (Poor).',
      'Keep rescue inhalers or prescribed routines accessible per your clinician—VayuPath provides daily planning info, not medical advice.',
    ],
    factsHi: [
      'CPCB AQI 200 से अधिक होने पर बच्चों के दौड़-भाग खेल और बुजुर्गों की सुबह की सैर घर के अंदर रखें।',
      'चिकित्सकीय सलाह व दवाओं के लिए हमेशा अपने डॉक्टर के निर्देशों का पालन करें।',
    ],
    sourceLabel: 'WHO Air Quality Guidelines (2021)',
  },
  {
    id: 'low_emission_swaps',
    titleEn: 'Low-Emission Commute & Home Swaps',
    titleHi: 'कम-उत्सर्जन यात्रा और घरेलू उपाय',
    summaryEn:
      'Replacing short private petrol/two-wheeler trips with Metro, carpool, or WFH cuts both personal roadside dose and colony tailpipe PM2.5.',
    summaryHi:
      'छोटी कार/दोपहिया यात्राओं की जगह मेट्रो, कारपूल या WFH चुनने से आपका व्यक्तिगत जोखिम और कॉलोनी का स्थानीय धुआं दोनों घटते हैं।',
    factsEn: [
      'Switch from biomass/chulha cooking to LPG/induction and run kitchen exhaust while frying or tempering.',
      'Use wet mopping instead of dry brooms, and avoid incense/agarbatti/dhoop inside closed rooms on Poor+ AQI days.',
    ],
    factsHi: [
      'लकड़ी/उपले की जगह LPG या इंडक्शन का उपयोग करें और तड़का/तलते समय एग्ज़ॉस्ट फैन चलाएं।',
      'सूखी झाड़ू की जगह गीला पोंछा लगाएं और बंद कमरे में अगरबत्ती/धूप जलाने से बचें।',
    ],
    sourceLabel: 'Berkeley Earth & CPCB',
  },
  {
    id: 'indoor_diy',
    titleEn: 'Room ACH & DIY Corsi-Rosenthal Box Sizing',
    titleHi: 'कमरे का ACH और DIY कोर्सी-रोसेंथल बॉक्स',
    summaryEn:
      'Target 4 to 6 Air Changes per Hour (ACH) in bedrooms during severe smog. A DIY 20-inch box fan taped to 4× MERV-13 filters (~400 CFM) cleans a typical room in ~20–35 minutes.',
    summaryHi:
      'गंभीर स्मॉग में बेडरूम में 4 से 6 ACH (प्रति घंटे हवा बदलाव) का लक्ष्य रखें। 20-इंच बॉक्स फैन और 4× MERV-13 फ़िल्टर से बना DIY कोर्सी-रोसेंथल बॉक्स (~400 CFM) लगभग 20–35 मिनट में 80% PM2.5 घटा सकता है।',
    factsEn: [
      'ACH = CADR (m³/h) ÷ Room Volume (m³); 80% particle decay time = ln(5) / ACH × 60 minutes.',
      'Use MERV-13 (or higher) pleated filters—lower MERV filters let fine PM2.5 pass straight through.',
    ],
    factsHi: [
      'ACH = CADR (m³/h) ÷ कमरे का आयतन (m³); 80% कण कम होने का समय = ln(5) / ACH × 60 मिनट।',
      'कम से कम MERV-13 फ़िल्टर चुनें; साधारण जाली वाले फ़िल्टर बारीक PM2.5 नहीं रोक पाते।',
    ],
    sourceLabel: 'US EPA Clean Air in Buildings',
  },
];

export const METHODOLOGY_SOURCES: readonly MethodologySource[] = [
  {
    id: 'cpcb',
    organization: 'CPCB (India)',
    titleEn: 'National Air Quality Index (NAQI) Breakpoints',
    titleHi: 'राष्ट्रीय वायु गुणवत्ता सूचकांक (NAQI) मानक',
    formulaSummaryEn:
      'Piecewise linear interpolation across PM2.5, PM10, NO₂, SO₂, CO (mg/m³), and O₃; overall AQI equals the maximum pollutant sub-index (0–500).',
    formulaSummaryHi:
      'PM2.5, PM10, NO₂, SO₂, CO (mg/m³) और O₃ पर रैखिक इंटरपोलेशन; समग्र AQI अधिकतम उप-सूचकांक (0–500) होता है।',
    url: 'https://cpcb.nic.in/National-Air-Quality-Index/',
  },
  {
    id: 'usepa',
    organization: 'US EPA',
    titleEn: '2024 Revised PM2.5 & PM10 AQI Standard',
    titleHi: '2024 संशोधित PM2.5 और PM10 AQI मानक',
    formulaSummaryEn:
      'Truncates PM2.5 to 0.1 µg/m³ (Good ≤ 9.0, Moderate ≤ 35.4, USG ≤ 55.4, Unhealthy ≤ 125.4) and PM10 to integer µg/m³ before linear interpolation.',
    formulaSummaryHi:
      'रैखिक गणना से पहले PM2.5 को 0.1 µg/m³ (अच्छा ≤ 9.0) और PM10 को पूर्णांक µg/m³ तक ट्रंकेट किया जाता है।',
    url: 'https://www.airnow.gov/aqi/aqi-basics/',
  },
  {
    id: 'who',
    organization: 'WHO Air Quality Guidelines (2021)',
    titleEn: 'Global Health-Based Reference Levels',
    titleHi: 'वैश्विक स्वास्थ्य-आधारित संदर्भ मानक',
    formulaSummaryEn:
      'Recommends 24-hour PM2.5 ≤ 15 µg/m³ (annual ≤ 5 µg/m³). Used in VayuPath solely as an educational benchmark ratio.',
    formulaSummaryHi:
      '24-घंटे PM2.5 ≤ 15 µg/m³ (वार्षिक ≤ 5 µg/m³) की अनुशंसा। VayuPath में केवल शैक्षणिक तुलना अनुपात के लिए प्रयुक्त।',
    url: 'https://www.who.int/publications/i/item/9789240034228',
  },
  {
    id: 'berkeley',
    organization: 'Berkeley Earth',
    titleEn: 'PM2.5 Cigarette-Equivalence Educational Rule of Thumb',
    titleHi: 'PM2.5 सिगरेट-समतुल्य शैक्षणिक मॉडल',
    formulaSummaryEn:
      'Approximate educational equivalence: ~22 µg/m³ of 24-hour PM2.5 exposure ≈ 1 cigarette/day; paired with Indoor ACH decay t₈₀% = ln(5) / ACH.',
    formulaSummaryHi:
      'शैक्षणिक अनुमान: लगभग 22 µg/m³ (24-घंटे PM2.5) ≈ 1 सिगरेट/दिन; इनडोर 80% कमी समय = ln(5) / ACH।',
    url: 'https://berkeleyearth.org/air-pollution-and-cigarette-equivalence/',
  },
];
