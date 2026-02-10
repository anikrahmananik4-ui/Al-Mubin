
import React from 'react';
import { 
  X, Globe, Sun, Type, Bell, Compass, 
  Activity, Calendar, Heart, Share2, Info,
  BookOpen, MessageSquare, Home, Settings as SettingsIcon
} from 'lucide-react';
import { AppSettings, AppTab } from '../types';
import { RECITERS } from '../constants';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  activeTab: AppTab;
  onNavigate: (tab: AppTab, specificTool?: 'tasbih' | 'qibla' | 'calendar') => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ 
  isOpen, onClose, settings, setSettings, activeTab, onNavigate 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-t-[3rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-full sm:zoom-in-95 duration-300 border-t border-slate-200 dark:border-slate-800">
        
        <div className="flex items-center justify-between p-7 border-b border-slate-50 dark:border-slate-800">
          <div>
            <h2 className="text-2xl font-black text-emerald-600 dark:text-emerald-500 italic">Menu Hub</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Explore Features & Settings</p>
          </div>
          <button onClick={onClose} className="p-3 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 rounded-2xl transition-all active:scale-90">
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-8 max-h-[80vh] overflow-y-auto no-scrollbar pb-12">
          
          <section className="space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-4 px-2">Main Features</h3>
            <div className="grid grid-cols-2 gap-3">
               <NavCard 
                 active={activeTab === 'home'} 
                 icon={<Home size={24} />} 
                 label="Home" 
                 sub="Dashboard" 
                 onClick={() => onNavigate('home')} 
               />
               <NavCard 
                 active={activeTab === 'quran'} 
                 icon={<BookOpen size={24} />} 
                 label="Quran" 
                 sub="Read & Listen" 
                 onClick={() => onNavigate('quran')} 
               />
               <NavCard 
                 active={activeTab === 'hadith'} 
                 icon={<MessageSquare size={24} />} 
                 label="Hadith" 
                 sub="Narrations" 
                 onClick={() => onNavigate('hadith')} 
               />
               <NavCard 
                 active={activeTab === 'dua'} 
                 icon={<Heart size={24} />} 
                 label="Dua" 
                 sub="Supplications" 
                 onClick={() => onNavigate('dua')} 
               />
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 px-2">Quick Tools</h3>
            <div className="grid grid-cols-3 gap-3">
               <ToolIconCard icon={<Compass size={22} />} label="Qibla" onClick={() => onNavigate('tools', 'qibla')} />
               <ToolIconCard icon={<Activity size={22} />} label="Tasbih" onClick={() => onNavigate('tools', 'tasbih')} />
               <ToolIconCard icon={<Calendar size={22} />} label="Hijri" onClick={() => onNavigate('tools', 'calendar')} />
            </div>
          </section>

          <section className="space-y-5 bg-slate-50/50 dark:bg-slate-800/20 p-5 rounded-[2rem] border border-slate-100 dark:border-slate-800">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-500 flex items-center space-x-2">
              <SettingsIcon size={14} /> <span>App Preferences</span>
            </h3>
            
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 ml-1">Theme Mode</label>
              <div className="bg-white dark:bg-slate-900 p-1.5 rounded-2xl flex border border-slate-100 dark:border-slate-800">
                {['light', 'dark', 'system'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setSettings(prev => ({ ...prev, theme: t as any }))}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold capitalize transition-all ${
                      settings.theme === t ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                <Type size={18} />
                <span className="text-sm font-bold">Font Scale</span>
              </div>
              <div className="flex space-x-2">
                {['small', 'medium', 'large'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSettings(prev => ({ ...prev, fontSize: s as any }))}
                    className={`w-9 h-9 rounded-xl text-[10px] font-bold border transition-all ${
                      settings.fontSize === s ? 'bg-emerald-600 text-white border-emerald-600' : 'border-slate-200 dark:border-slate-700 text-slate-500'
                    }`}
                  >
                    {s[0].toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl text-emerald-600">
                  <Bell size={18} />
                </div>
                <span className="text-sm font-bold">Notifications</span>
              </div>
              <button 
                onClick={() => setSettings(prev => ({ ...prev, notifications: !prev.notifications }))}
                className={`w-12 h-6 rounded-full transition-all relative ${settings.notifications ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.notifications ? 'left-7' : 'left-1'}`} />
              </button>
            </div>

            <div className="space-y-2">
               <label className="text-xs font-bold text-slate-500 ml-1">Quran Reciter</label>
               <select
                value={settings.qari}
                onChange={(e) => setSettings(prev => ({ ...prev, qari: e.target.value }))}
                className="w-full p-4 bg-white dark:bg-slate-900 rounded-2xl text-sm border border-slate-100 dark:border-slate-800 focus:ring-2 focus:ring-emerald-500/20 outline-none appearance-none font-bold text-slate-700 dark:text-slate-200"
              >
                {RECITERS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
            </div>
          </section>

          <section className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setSettings(prev => ({ ...prev, language: 'en' }))}
                className={`p-4 rounded-2xl border font-bold text-sm transition-all ${settings.language === 'en' ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}
               >
                 English
               </button>
               <button 
                onClick={() => setSettings(prev => ({ ...prev, language: 'bn' }))}
                className={`p-4 rounded-2xl border font-bold text-sm transition-all ${settings.language === 'bn' ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}
               >
                 বাংলা
               </button>
          </section>

          <div className="pt-8 flex flex-col items-center space-y-5">
            <div className="flex space-x-8">
               <Share2 size={22} className="text-slate-400 hover:text-emerald-600 cursor-pointer transition-colors" />
               <Heart size={22} className="text-slate-400 hover:text-rose-600 cursor-pointer transition-colors" />
               <Info size={22} className="text-slate-400 hover:text-blue-600 cursor-pointer transition-colors" />
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-[0.3em]">Al-Mubin Professional</p>
              <p className="text-[9px] text-slate-400 font-bold mt-1 opacity-50">V 3.0.1 • AUTHENTIC COMPANION</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-800/50">
          <button 
            onClick={onClose}
            className="w-full py-4.5 bg-emerald-600 text-white rounded-[1.5rem] font-bold shadow-xl shadow-emerald-600/20 hover:bg-emerald-500 transition-all active:scale-95"
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
};

const NavCard: React.FC<{ active: boolean; icon: React.ReactNode; label: string; sub: string; onClick: () => void }> = ({ active, icon, label, sub, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center p-4 rounded-[1.8rem] border transition-all text-left group ${
      active 
      ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
      : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-800 text-slate-600 hover:border-emerald-200'
    }`}
  >
    <div className={`mr-3 p-2 rounded-xl ${active ? 'bg-white/20' : 'bg-slate-50 dark:bg-slate-700 text-emerald-600'}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-bold leading-tight">{label}</p>
      <p className={`text-[9px] font-bold uppercase tracking-widest opacity-60 ${active ? 'text-white' : 'text-slate-400'}`}>{sub}</p>
    </div>
  </button>
);

const ToolIconCard: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void }> = ({ icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center justify-center p-5 bg-white dark:bg-slate-800 rounded-[1.8rem] border border-slate-100 dark:border-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all group active:scale-95"
  >
    <div className="text-slate-400 dark:text-slate-500 group-hover:text-emerald-600 mb-2 transition-colors">
      {icon}
    </div>
    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-emerald-600">{label}</span>
  </button>
);

export default SettingsModal;
