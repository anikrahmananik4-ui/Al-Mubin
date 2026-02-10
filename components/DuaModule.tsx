
import React, { useState } from 'react';
import { Search, Heart, Share2, Play, Volume2 } from 'lucide-react';
import { MOCK_DUAS } from '../constants';
import { AppSettings } from '../types';

interface DuaModuleProps {
  settings: AppSettings;
}

const DuaModule: React.FC<DuaModuleProps> = ({ settings }) => {
  const [search, setSearch] = useState('');

  const filteredDuas = MOCK_DUAS.filter(d => 
    d.title.toLowerCase().includes(search.toLowerCase()) || 
    d.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search Duas (e.g. morning, travel)..." 
          className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredDuas.map((dua) => (
          <div key={dua.id} className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:shadow-md">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold uppercase tracking-tighter text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full">
                {dua.category}
              </span>
              <div className="flex space-x-1">
                <button className="p-2 text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"><Heart size={18} /></button>
                <button className="p-2 text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"><Volume2 size={18} /></button>
                <button className="p-2 text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"><Share2 size={18} /></button>
              </div>
            </div>

            <h4 className="text-lg font-bold mb-4 text-slate-800 dark:text-slate-100">{dua.title}</h4>
            
            <div className="space-y-4">
              <p className="font-arabic text-2xl leading-loose text-right text-emerald-800 dark:text-emerald-200" dir="rtl">
                {dua.arabic}
              </p>
              
              <div className="space-y-2">
                <p className="text-xs text-slate-400 italic">
                  {dua.transliteration}
                </p>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {dua.translation}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-50 dark:border-slate-800 text-[10px] text-slate-400 font-medium">
                SOURCE: {dua.reference}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DuaModule;
