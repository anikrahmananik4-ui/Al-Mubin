
export interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Imsak: string;
  Midnight: string;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean;
  translation?: string;
  audio?: string;
}

export interface Hadith {
  id: number;
  collection: string;
  bookNumber: string;
  hadithNumber: string;
  hadithArabic: string;
  hadithEnglish: string;
  hadithBangla: string;
  source: string;
  grade: string;
}

export interface Dua {
  id: number;
  category: string;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  reference: string;
  audioUrl?: string;
}

export type AppTab = 'home' | 'quran' | 'hadith' | 'dua' | 'tools' | 'menu';

export interface AppSettings {
  userName: string;
  language: 'en' | 'bn';
  calculationMethod: number;
  location: {
    lat: number;
    lng: number;
    city: string;
  };
  qari: string;
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  audioQuality: 'low' | 'high';
  notifications: boolean;
}
