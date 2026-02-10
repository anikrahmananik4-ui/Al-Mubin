
import React, { useState, useEffect } from 'react';
import { Search, Quote, Share2, Heart, ExternalLink, Library } from 'lucide-react';
import { HADITH_BOOKS } from '../constants';
import { AppSettings } from '../types';
import { fetchHadiths } from '../services/api';

interface HadithModuleProps {
  settings: AppSettings;
  setBackAction?: (action: (() => void) | null) => void;
  setHeaderTitle?: (title: string | null) => void;
}

const HadithModule: React.FC<HadithModuleProps> = ({ settings, setBackAction, setHeaderTitle }) => {
  const [selectedBook, setSelectedBook] = useState(HADITH_BOOKS[0]);
  const [hadiths, setHadiths] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [displayCount, setDisplayCount] = useState(20);

  useEffect(() => {
    loadBookData();
    if (setHeaderTitle) setHeaderTitle(selectedBook.name);
  }, [selectedBook]);

  const loadBookData = async () => {
    setLoading(true);
    try {
      const [bnData, enData] = await Promise.all([
        fetchHadiths(selectedBook.slug),
        fetchHadiths(selectedBook.engSlug)
      ]);
      
      const combined = bnData.map((h, i) => ({
        id: i,
        arabic: h.haditharabic,
        bangla: h.text,
        english: enData[i]?.text || '',
        reference: `${selectedBook.name} ${h.hadithnumber || i+1}`,
        grade: 'Sahih'
      }));
      
      setHadiths(combined);
      setDisplayCount(20);
      const scrollContainer = document.querySelector('main');
      if (scrollContainer) scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Failed to load hadiths", err);
    }
    setLoading(false);
  };

  const filteredHadiths = hadiths.filter(h => 
    h.bangla?.toLowerCase().includes(search.toLowerCase()) || 
    h.english?.toLowerCase().includes(search.toLowerCase()) ||
    h.reference?.toLowerCase().includes(search.toLowerCase())
  );

  const visibleHadiths = filteredHadiths.slice(0, displayCount);

  return (
    <div className="relative">
      {/* 
        ULTRA-STABLE CONTROLS SECTION 
        Locked at the top of the main container.
      */}
      <div className="sticky top-[-16px] z-40 -mx-4 px-4 py-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Book Selection Slider */}
          <div className="flex overflow-x-auto space-x-2 pb-1 no-scrollbar">
            {HADITH_BOOKS.map((book) => (
              <button
                key={book.id}
                onClick={() => setSelectedBook(book)}
                className={`px-4 py-2.5 rounded-2xl text-[11px] font-bold whitespace-nowrap transition-all border ${
                  selectedBook.id === book.id 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 border-emerald-600' 
                    : 'bg-white dark:bg-slate-900 text-slate-500 hover:bg-slate-50 border-slate-200 dark:border-slate-800 shadow-sm'
                }`}
              >
                <div className="flex flex-col items-center">
                  <span>{book.name}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Solid Stable Search Bar */}
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={`Search in ${selectedBook.name}...`} 
              className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Hadith List Content */}
      <div className="space-y-6 mt-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
            <p className="text-sm text-slate-500 animate-pulse">Fetching narrations...</p>
          </div>
        ) : visibleHadiths.length > 0 ? (
          <>
            {visibleHadiths.map((hadith) => (
              <div key={hadith.id} className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.06] transition-opacity pointer-events-none">
                  <Quote size={100} />
                </div>
                
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold uppercase rounded-full border border-emerald-100 dark:border-emerald-800">
                    {hadith.grade}
                  </span>
                  <div className="flex space-x-1">
                    <button className="p-2 text-slate-300 hover:text-rose-500 transition-all"><Heart size={20} /></button>
                    <button className="p-2 text-slate-300 hover:text-emerald-500 transition-all"><Share2 size={20} /></button>
                  </div>
                </div>

                <div className="space-y-6">
                  <p className="font-arabic text-2xl md:text-3xl leading-[2] text-right text-slate-800 dark:text-slate-100 tracking-wide" dir="rtl">
                    {hadith.arabic}
                  </p>
                  
                  <div className="space-y-4">
                    <p className="text-[15px] leading-relaxed font-bangla text-slate-900 dark:text-slate-200 bg-slate-50/50 dark:bg-slate-800/30 p-5 rounded-2xl border-l-4 border-emerald-600 shadow-inner">
                      {hadith.bangla}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 italic px-2">
                      "{hadith.english}"
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      {hadith.reference}
                    </div>
                    <button className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-500 text-[10px] font-bold uppercase hover:underline">
                      <Library size={12} />
                      <span>Verified</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {displayCount < filteredHadiths.length && (
              <button 
                onClick={() => setDisplayCount(prev => prev + 20)}
                className="w-full py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm active:scale-[0.98]"
              >
                Load More Hadiths
              </button>
            )}
          </>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 font-medium">No results found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HadithModule;
