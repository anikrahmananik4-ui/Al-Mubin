
import { API_PRAYER_TIMES, API_QURAN_LIST, API_QURAN_AYAH, API_HADITH_ROOT, API_HIJRI_DATE } from '../constants';
import { Surah, Ayah, PrayerTimes, Hadith } from '../types';

export async function fetchPrayerTimes(lat: number, lng: number, method: number): Promise<PrayerTimes> {
  const response = await fetch(`${API_PRAYER_TIMES}?latitude=${lat}&longitude=${lng}&method=${method}`);
  const data = await response.json();
  return data.data.timings;
}

export async function fetchHijriDate(date: string = new Date().toLocaleDateString('en-GB').split('/').join('-')): Promise<any> {
  const response = await fetch(`https://api.aladhan.com/v1/gToH/${date}`);
  const data = await response.json();
  return data.data.hijri;
}

export async function fetchSurahs(): Promise<Surah[]> {
  const response = await fetch(API_QURAN_LIST);
  const data = await response.json();
  return data.data;
}

export async function fetchSurahDetail(surahNumber: number, qari: string): Promise<Ayah[]> {
  const response = await fetch(`${API_QURAN_AYAH}/${surahNumber}/editions/quran-simple,en.sahih,bn.bengali,${qari}`);
  const data = await response.json();
  
  const arabic = data.data[0].ayahs;
  const english = data.data[1].ayahs;
  const bangla = data.data[2].ayahs;
  const audio = data.data[3].ayahs;

  return arabic.map((ayah: any, index: number) => ({
    ...ayah,
    translation: english[index].text,
    banglaTranslation: bangla[index].text,
    audio: audio[index].audio
  }));
}

export async function fetchHadiths(bookSlug: string): Promise<any[]> {
  const response = await fetch(`${API_HADITH_ROOT}/${bookSlug}.json`);
  const data = await response.json();
  return data.hadiths;
}

export function getGeolocation(): Promise<{lat: number, lng: number}> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => reject(err)
    );
  });
}

export function calculateQibla(lat: number, lng: number): number {
  const kaabaLat = 21.4225;
  const kaabaLng = 39.8262;
  
  const φ1 = lat * (Math.PI / 180);
  const λ1 = lng * (Math.PI / 180);
  const φ2 = kaabaLat * (Math.PI / 180);
  const λ2 = kaabaLng * (Math.PI / 180);

  const y = Math.sin(λ2 - λ1);
  const x = Math.cos(φ1) * Math.tan(φ2) - Math.sin(φ1) * Math.cos(λ2 - λ1);
  
  let qibla = Math.atan2(y, x) * (180 / Math.PI);
  return (qibla + 360) % 360;
}
