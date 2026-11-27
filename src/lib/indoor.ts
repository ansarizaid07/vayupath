/**
 * Pure Indoor Air Quality calculations: Room Air Changes per Hour (ACH),
 * DIY Corsi-Rosenthal box sizing, and 80% PM2.5 decay duration.
 */

export type DimensionUnit = 'ft' | 'm';

export type PurifierPresetId =
  | 'diy_cr_box'
  | 'small_hepa'
  | 'medium_hepa'
  | 'large_hepa'
  | 'custom';

export interface PurifierPreset {
  id: PurifierPresetId;
  cadrCfm: number;
  labelEn: string;
  labelHi: string;
  noteEn: string;
  noteHi: string;
}

export const PURIFIER_PRESETS: readonly PurifierPreset[] = [
  {
    id: 'diy_cr_box',
    cadrCfm: 400,
    labelEn: 'DIY Corsi-Rosenthal Box (20" Box Fan + 4× MERV-13)',
    labelHi: 'DIY कोर्सी-रोसेंथल बॉक्स (20" बॉक्स फैन + 4× MERV-13 फ़िल्टर)',
    noteEn: '~400 CFM typical CADR (~680 m³/h)',
    noteHi: '~400 CFM औसत CADR (~680 m³/h)',
  },
  {
    id: 'small_hepa',
    cadrCfm: 150,
    labelEn: 'Compact Bedroom HEPA Purifier (150 CFM)',
    labelHi: 'छोटा बेडरूम HEPA प्यूरीफ़ायर (150 CFM)',
    noteEn: '150 CFM (~255 m³/h)',
    noteHi: '150 CFM (~255 m³/h)',
  },
  {
    id: 'medium_hepa',
    cadrCfm: 250,
    labelEn: 'Medium Living-Room HEPA Purifier (250 CFM)',
    labelHi: 'मध्यम लिविंग-रूम HEPA प्यूरीफ़ायर (250 CFM)',
    noteEn: '250 CFM (~425 m³/h)',
    noteHi: '250 CFM (~425 m³/h)',
  },
  {
    id: 'large_hepa',
    cadrCfm: 350,
    labelEn: 'Large Hall HEPA Purifier (350 CFM)',
    labelHi: 'बड़ा हॉल HEPA प्यूरीफ़ायर (350 CFM)',
    noteEn: '350 CFM (~595 m³/h)',
    noteHi: '350 CFM (~595 m³/h)',
  },
  {
    id: 'custom',
    cadrCfm: 220,
    labelEn: 'Custom Purifier CADR (CFM)',
    labelHi: 'कस्टम प्यूरीफ़ायर CADR (CFM)',
    noteEn: 'Enter your purifier rated CADR in CFM',
    noteHi: 'अपने प्यूरीफ़ायर की CFM दर दर्ज करें',
  },
];

export interface RoomAchInput {
  length: number;
  width: number;
  height: number;
  unit: DimensionUnit;
  cadrCfm: number;
}

export type AchRating = 'low' | 'fair' | 'good' | 'excellent';

export interface RoomAchResult {
  volumeM3: number;
  volumeFt3: number;
  cadrCfm: number;
  cadrM3h: number;
  ach: number;
  /** Time in minutes to reduce indoor PM2.5 by 80% under well-mixed decay: ln(5)/ACH * 60 */
  minutesTo80PercentReduction: number;
  rating: AchRating;
}

const FT_TO_M = 0.3048;
const CFM_TO_M3H = 1.6990108;

/**
 * Computes room volume, Air Changes per Hour (ACH), and time for 80% PM2.5 reduction.
 * Uses well-mixed first-order decay: C(t) = C0 * exp(-ACH * t) => t_80% = ln(5) / ACH.
 */
export function calculateRoomAch(input: RoomAchInput): RoomAchResult | null {
  const { length, width, height, unit, cadrCfm } = input;
  if (
    !Number.isFinite(length) ||
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    !Number.isFinite(cadrCfm) ||
    length <= 0 ||
    width <= 0 ||
    height <= 0 ||
    cadrCfm <= 0
  ) {
    return null;
  }

  const lengthM = unit === 'ft' ? length * FT_TO_M : length;
  const widthM = unit === 'ft' ? width * FT_TO_M : width;
  const heightM = unit === 'ft' ? height * FT_TO_M : height;

  const volumeM3 = lengthM * widthM * heightM;
  const volumeFt3 = volumeM3 / (FT_TO_M * FT_TO_M * FT_TO_M);
  const cadrM3h = cadrCfm * CFM_TO_M3H;
  const ach = cadrM3h / volumeM3;
  const minutesTo80PercentReduction = (Math.log(5) / ach) * 60;

  let rating: AchRating = 'low';
  if (ach >= 6) rating = 'excellent';
  else if (ach >= 4) rating = 'good';
  else if (ach >= 2) rating = 'fair';

  return {
    volumeM3: Number(volumeM3.toFixed(1)),
    volumeFt3: Math.round(volumeFt3),
    cadrCfm: Math.round(cadrCfm),
    cadrM3h: Math.round(cadrM3h),
    ach: Number(ach.toFixed(2)),
    minutesTo80PercentReduction: Math.max(
      1,
      Math.round(minutesTo80PercentReduction),
    ),
    rating,
  };
}

export interface ZeroCostHack {
  id: string;
  titleEn: string;
  titleHi: string;
  detailEn: string;
  detailHi: string;
  tagEn: string;
  tagHi: string;
}

export const ZERO_COST_INDOOR_HACKS: readonly ZeroCostHack[] = [
  {
    id: 'wet-mop',
    titleEn: 'Wet-mopping instead of dry-sweeping',
    titleHi: 'झाड़ू की जगह गीला पोंछा लगाएं',
    detailEn:
      'Dry brooms resuspend settled PM2.5 and coarse dust right back to breathing height. Damp mopping captures fine dust without kicking it airborne.',
    detailHi:
      'सूखी झाड़ू जमीन पर बैठी PM2.5 धूल को फिर से हवा में उड़ा देती है। गीला पोंछा धूल को उड़ने दिए बिना हटाता है।',
    tagEn: 'Dust Control',
    tagHi: 'धूल नियंत्रण',
  },
  {
    id: 'door-towels',
    titleEn: 'Seal door drafts with damp rolled towels',
    titleHi: 'दरवाज़ों के नीचे गीला तौलिया लगाकर गैप सील करें',
    detailEn:
      'During Poor or Severe AQI hours, place a damp rolled towel along bottom gaps of balcony and main doors to slow smog infiltration.',
    detailHi:
      'खराब या गंभीर AQI के समय बालकनी व मुख्य दरवाज़े के नीचे गीला मोड़ा हुआ तौलिया रखने से बाहर का धुआं अंदर आने की रफ़्तार घटती है।',
    tagEn: 'Draft Seal',
    tagHi: 'गैप सील',
  },
  {
    id: 'exhaust-cooking',
    titleEn: 'Time kitchen exhaust during & 15 mins after cooking',
    titleHi: 'खाना बनाते समय और उसके 15 मिनट बाद तक एग्ज़ॉस्ट चलाएं',
    detailEn:
      'Tadka, frying, and stove heat spike indoor ultrafine particles. Run the kitchen exhaust while cooking, then switch it off so it does not pull outdoor smog through window gaps.',
    detailHi:
      'तड़का व तलने से घर में सूक्ष्म कण तेजी से बढ़ते हैं। खाना बनाते समय एग्ज़ॉस्ट चलाएं और उसके 15 मिनट बाद बंद कर दें ताकि बाहरी स्मॉग अंदर न खिंचे।',
    tagEn: 'Kitchen Air',
    tagHi: 'रसोई हवा',
  },
  {
    id: 'no-incense',
    titleEn: 'Pause incense, dhoop & mosquito coils on high-AQI days',
    titleHi: 'अधिक AQI वाले दिनों में अगरबत्ती, धूप और कॉइल न जलाएं',
    detailEn:
      'Burning dhoop, agarbatti, or coils inside a closed room can push indoor PM2.5 several times higher than outdoor smog.',
    detailHi:
      'बंद कमरे में धूप, अगरबत्ती या कॉइल जलाने से घर के अंदर PM2.5 बाहरी हवा से कई गुना अधिक हो सकता है।',
    tagEn: 'Zero Smoke',
    tagHi: 'धूम्र-रहित',
  },
];
