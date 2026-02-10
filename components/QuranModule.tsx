
import React, { useState, useEffect, useRef } from 'react';
import { Search, Play, Pause, Bookmark, Volume2, Headphones } from 'lucide-react';
import { Surah, Ayah, AppSettings } from '../types';
import { fetchSurahs, fetchSurahDetail } from '../services/api';

interface QuranModuleProps {
  settings: AppSettings;
  setBackAction: (action: (() => void) | null) => void;
  setHeaderTitle: (title: string | null) => void;
}

const QuranModule: React.FC<QuranModuleProps> = ({ settings, setBackAction, setHeaderTitle }) => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [isFullSurahPlaying, setIsFullSurahPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    loadSurahs();
  }, []);

  // Update Global Header when Surah selection changes
  useEffect(() => {
    if (selectedSurah) {
      setBackAction(() => () => {
        setSelectedSurah(null);
        setBackAction(null);
        setHeaderTitle(null);
        stopAudio();
      });
      setHeaderTitle(selectedSurah.englishName);
    } else {
      setBackAction(null);
      setHeaderTitle(null);
    }
  }, [selectedSurah]);

  const loadSurahs = async () => {
    setLoading(true);
    const data = await fetchSurahs();
    setSurahs(data);
    setLoading(false);
  };

  const loadSurahDetail = async (surah: Surah) => {
    setSelectedSurah(surah);
    setLoading(true);
    try {
      const data = await fetchSurahDetail(surah.number, settings.qari);
      setAyahs(data);
      const scrollContainer = document.querySelector('main');
      if (scrollContainer) scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingAyah(null);
    setIsFullSurahPlaying(false);
  };

  const playAyahAudio = (url: string, ayahNumber: number) => {
    if (playingAyah === ayahNumber) {
      stopAudio();
    } else {
      stopAudio();
      setAudioUrl(url);
      setPlayingAyah(ayahNumber);
    }
  };

  const playFullSurah = () => {
    if (isFullSurahPlaying) {
      stopAudio();
    } else {
      stopAudio();
      // Use the standard Al Quran Cloud Surah-level audio format (MP3)
      // Format: https://cdn.islamic.network/quran/audio-surah/128/{qari}/{surahNumber}.mp3
      const fullAudioUrl = `https://cdn.islamic.network/quran/audio-surah/128/${settings.qari}/${selectedSurah?.number}.mp3`;
      setAudioUrl(fullAudioUrl);
      setIsFullSurahPlaying(true);
    }
  };

  const filteredSurahs = surahs.filter(s => 
    s.englishName.toLowerCase().includes(search.toLowerCase()) || 
    s.number.toString().includes(search)
  );

  if (selectedSurah) {
    return (
      <div className="animate-in fade-in slide-in-from-right-4">
        <div className="space-y-6">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Surah Header with Full Audio Option */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600">
                    <Headphones size={32} />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{selectedSurah.englishName}</h2>
                <p className="text-sm text-slate-500 mb-6 uppercase tracking-widest font-bold">{selectedSurah.englishNameTranslation}</p>
                
                <button 
                  onClick={playFullSurah}
                  className={`flex items-center space-x-3 mx-auto px-8 py-4 rounded-2xl font-bold transition-all transform active:scale-95 shadow-lg ${
                    isFullSurahPlaying 
                    ? 'bg-rose-500 text-white shadow-rose-500/20' 
                    : 'bg-emerald-600 text-white shadow-emerald-600/20 hover:bg-emerald-500'
                  }`}
                >
                  {isFullSurahPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                  <span>{isFullSurahPlaying ? 'Stop Surah' : 'Play Full Surah'}</span>
                </button>
              </div>

              <div className="text-center py-10">
                <h3 className="font-arabic text-4xl mb-4 text-emerald-800 dark:text-emerald-500">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</h3>
                <p className="text-xs text-slate-400 italic font-medium">In the name of Allah, the Entirely Merciful, the Especially Merciful.</p>
              </div>

              {ayahs.map((ayah) => (
                <div key={ayah.number} className="group relative space-y-6 pb-10 border-b border-slate-100 dark:border-slate-800 last:border-0">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center text-xs font-bold border border-slate-200 dark:border-slate-700">
                      {ayah.numberInSurah}
                    </span>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => ayah.audio && playAyahAudio(ayah.audio, ayah.number)}
                        className={`p-3 rounded-2xl transition-all shadow-sm ${playingAyah === ayah.number ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-400 hover:text-emerald-600 border border-slate-100 dark:border-slate-700'}`}
                      >
                        {playingAyah === ayah.number ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                      </button>
                      <button className="p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl text-slate-400 hover:text-rose-500 shadow-sm transition-all">
                        <Bookmark size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-arabic text-3xl leading-[2.4] text-slate-800 dark:text-slate-100 mb-6" dir="rtl">
                      {ayah.text}
                    </p>
                  </div>

                  <div className="space-y-4 pl-4 border-l-4 border-emerald-500/30">
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 italic font-medium">
                      {ayah.translation}
                    </p>
                    <p className="text-[15px] leading-relaxed font-bangla text-emerald-700 dark:text-emerald-400 font-medium">
                      {(ayah as any).banglaTranslation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <audio 
          ref={audioRef}
          src={audioUrl || ''} 
          autoPlay 
          onEnded={() => {
            setPlayingAyah(null);
            setIsFullSurahPlaying(false);
          }}
          hidden
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* STABLE SEARCH BAR */}
      <div className="sticky top-[-16px] z-30 -mx-4 px-4 py-4 bg-slate-50/98 dark:bg-slate-950/98 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/50 shadow-sm">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search Surah (e.g. Baqarah, 1)..." 
            className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
          </div>
        ) : (
          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {filteredSurahs.map((surah) => (
              <button 
                key={surah.number}
                onClick={() => loadSurahDetail(surah)}
                className="w-full flex items-center p-5 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center font-bold mr-4 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm border border-slate-100 dark:border-slate-700">
                  {surah.number}
                </div>
                <div className="flex-1 text-left">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-lg">{surah.englishName}</h4>
                  <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">{surah.englishNameTranslation}</p>
                </div>
                <div className="text-right">
                  <p className="font-arabic text-2xl text-emerald-700 dark:text-emerald-500 mb-0.5">{surah.name}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{surah.numberOfAyahs} Ayahs</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuranModule;
