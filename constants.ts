
export const API_PRAYER_TIMES = 'https://api.aladhan.com/v1/timings';
export const API_QURAN_LIST = 'https://api.alquran.cloud/v1/surah';
export const API_QURAN_AYAH = 'https://api.alquran.cloud/v1/surah'; 
export const API_HIJRI_DATE = 'https://api.aladhan.com/v1/gToH';
export const API_HADITH_ROOT = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions';

export const PRAYER_METHODS = [
  { id: 1, name: 'University of Islamic Sciences, Karachi' },
  { id: 2, name: 'Islamic Society of North America (ISNA)' },
  { id: 3, name: 'Muslim World League (MWL)' },
  { id: 4, name: 'Umm al-Qura University, Makkah' },
  { id: 5, name: 'Egyptian General Authority of Survey' },
  { id: 8, name: 'Gulf Region' },
  { id: 9, name: 'Kuwait' },
  { id: 10, name: 'Qatar' },
  { id: 11, name: 'Majlis Ugama Islam Singapura, Singapore' },
  { id: 12, name: 'Union Organization islamic de France' },
  { id: 13, name: 'Diyanet İşleri Başkanlığı, Turkey' },
];

export const RECITERS = [
  { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy' },
  { id: 'ar.abdulsamad', name: 'Abdul Basit Abdus Samad' },
  { id: 'ar.ahmedajamy', name: 'Ahmed Al-Ajmy' },
  { id: 'ar.mahermuaiqly', name: 'Maher Al-Muaiqly' },
];

export const HADITH_BOOKS = [
  { id: 'bukhari', name: 'Sahih al-Bukhari', banglaName: 'সহীহ বুখারী', slug: 'ben-bukhari', engSlug: 'eng-bukhari' },
  { id: 'muslim', name: 'Sahih Muslim', banglaName: 'সহীহ মুসলিম', slug: 'ben-muslim', engSlug: 'eng-muslim' },
  { id: 'abudawud', name: 'Sunan Abu Dawood', banglaName: 'সুনানে আবু দাউদ', slug: 'ben-abudawud', engSlug: 'eng-abudawud' },
  { id: 'tirmidhi', name: 'Jami` at-Tirmidhi', banglaName: 'জামি আত-তিরমিজি', slug: 'ben-tirmidhi', engSlug: 'eng-tirmidhi' },
  { id: 'nasai', name: 'Sunan an-Nasa\'i', banglaName: 'সুনানে আন-নাসায়ী', slug: 'ben-nasai', engSlug: 'eng-nasai' },
  { id: 'ibnmajah', name: 'Sunan Ibn Majah', banglaName: 'সুনানে ইবনে মাজাহ', slug: 'ben-ibnmajah', engSlug: 'eng-ibnmajah' },
];

export const MOCK_HADITHS = []; // No longer used, fetching live data

export const MOCK_DUAS = [
  {
    id: 1,
    category: 'Morning',
    title: 'After Waking Up',
    arabic: 'الْحَمْدُ للهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: 'Alhamdu lillahil-ladhi ahyana ba\'da ma amatana wa ilayhin-nushur',
    translation: 'All praise be to Allah who has given us life after death and to Him is the return.',
    reference: 'Sahih al-Bukhari 6312'
  },
  {
    id: 2,
    category: 'Protection',
    title: 'Seeking Protection',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُৱהু হুৱাস্-সামিউল-আলিম',
    transliteration: 'Bismillāhilladhi lā yaḍurru ma\'asmihi shay\'un fil-arḍi wa lā fis-samā\'i wa huwas-samī\'ul-\'alīm',
    translation: 'In the Name of Allah, Who with His Name nothing can cause harm in the earth nor in the heavens, and He is the All-Hearing, the All-Knowing.',
    reference: 'Abu Dawud 4/323'
  }
];
