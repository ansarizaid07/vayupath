export interface CityOption {
  id: string;
  nameEn: string;
  nameHi: string;
  stateEn: string;
  stateHi: string;
  latitude: number;
  longitude: number;
  country: string;
}

export const QUICK_CITIES: readonly CityOption[] = [
  {
    id: 'delhi',
    nameEn: 'Delhi',
    nameHi: 'दिल्ली',
    stateEn: 'Delhi NCR',
    stateHi: 'दिल्ली एनसीआर',
    latitude: 28.6139,
    longitude: 77.209,
    country: 'India',
  },
  {
    id: 'mumbai',
    nameEn: 'Mumbai',
    nameHi: 'मुंबई',
    stateEn: 'Maharashtra',
    stateHi: 'महाराष्ट्र',
    latitude: 19.076,
    longitude: 72.8777,
    country: 'India',
  },
  {
    id: 'bengaluru',
    nameEn: 'Bengaluru',
    nameHi: 'बेंगलुरु',
    stateEn: 'Karnataka',
    stateHi: 'कर्नाटक',
    latitude: 12.9716,
    longitude: 77.5946,
    country: 'India',
  },
  {
    id: 'kolkata',
    nameEn: 'Kolkata',
    nameHi: 'कोलकाता',
    stateEn: 'West Bengal',
    stateHi: 'पश्चिम बंगाल',
    latitude: 22.5726,
    longitude: 88.3639,
    country: 'India',
  },
  {
    id: 'lucknow',
    nameEn: 'Lucknow',
    nameHi: 'लखनऊ',
    stateEn: 'Uttar Pradesh',
    stateHi: 'उत्तर प्रदेश',
    latitude: 26.8467,
    longitude: 80.9462,
    country: 'India',
  },
  {
    id: 'patna',
    nameEn: 'Patna',
    nameHi: 'पटना',
    stateEn: 'Bihar',
    stateHi: 'बिहार',
    latitude: 25.5941,
    longitude: 85.1376,
    country: 'India',
  },
];
