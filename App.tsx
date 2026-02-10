
import React, { useState, useEffect } from 'react';
import { 
  Menu as MenuIcon,
  ChevronLeft
} from 'lucide-react';
import { AppTab, AppSettings, PrayerTimes } from './types';
import Dashboard from './components/Dashboard';
import QuranModule from './components/QuranModule';
import HadithModule from './components/HadithModule';
import DuaModule from './components/DuaModule';
import ToolsModule from './components/ToolsModule';
import SettingsModal from './components/SettingsModal';
import Onboarding from './components/Onboarding';
import { getGeolocation, fetchPrayerTimes } from './services/api';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [subTool, setSubTool] = useState<'tasbih' | 'qibla' | 'calendar'>('tasbih');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [backAction, setBackAction] = useState<(() => void) | null>(null);
  const [headerTitle, setHeaderTitle] = useState<string | null>(null);
  
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('al_mubin_settings_v3');
    if (saved) return JSON.parse(saved);
    return {
      userName: '',
      language: 'bn',
      calculationMethod: 2,
      location: { lat: 23.8103, lng: 90.4125, city: 'Dhaka' },
      qari: 'ar.alafasy',
      theme: 'system',
      fontSize: 'medium',
      audioQuality: 'high',
      notifications: true
    };
  });

  useEffect(() => {
    localStorage.setItem('al_mubin_settings_v3', JSON.stringify(settings));
    if (settings.theme === 'dark' || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    const sizeMap = { small: '14px', medium: '16px', large: '18px' };
    document.documentElement.style.fontSize = sizeMap[settings.fontSize];

    if (settings.userName) loadPrayerTimes();
  }, [settings]);

  useEffect(() => {
    setBackAction(null);
    setHeaderTitle(null);
  }, [activeTab]);

  const loadPrayerTimes = async () => {
    try {
      const times = await fetchPrayerTimes(settings.location.lat, settings.location.lng, settings.calculationMethod);
      setPrayerTimes(times);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBack = () => {
    if (backAction) {
      backAction();
    } else {
      setActiveTab('home');
    }
  };

  const navigateTo = (tab: AppTab, specificTool?: 'tasbih' | 'qibla' | 'calendar') => {
    setActiveTab(tab);
    if (specificTool) setSubTool(specificTool);
    setIsMenuOpen(false);
  };

  if (!settings.userName) return <Onboarding onComplete={(name) => setSettings(prev => ({ ...prev, userName: name }))} />;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 transition-all duration-300">
      <header className="sticky top-0 z-[60] bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <button 
            onClick={handleBack}
            className={`p-2 rounded-xl transition-all active:scale-90 ${
              (backAction || activeTab !== 'home') ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : 'bg-emerald-600/10 text-emerald-600'
            }`}
          >
            {(backAction || activeTab !== 'home') ? <ChevronLeft size={20} strokeWidth={3} /> : <span className="font-bold text-lg px-1">M</span>}
          </button>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white truncate max-w-[180px]">
            {headerTitle || (activeTab === 'home' ? 'Al-Mubin' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1))}
          </h1>
        </div>

        <button 
          onClick={() => setIsMenuOpen(true)}
          className={`p-2.5 rounded-xl transition-all active:scale-90 ${isMenuOpen ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}
        >
          <MenuIcon size={22} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar">
        <div className="max-w-3xl mx-auto p-4 space-y-6">
          {activeTab === 'home' && <Dashboard prayerTimes={prayerTimes} settings={settings} onLocationUpdate={() => {}} />}
          {activeTab === 'quran' && <QuranModule settings={settings} setBackAction={setBackAction} setHeaderTitle={setHeaderTitle} />}
          {activeTab === 'hadith' && <HadithModule settings={settings} setBackAction={setBackAction} setHeaderTitle={setHeaderTitle} />}
          {activeTab === 'dua' && <DuaModule settings={settings} />}
          {activeTab === 'tools' && <ToolsModule settings={settings} initialTool={subTool} />}
        </div>
      </main>

      <SettingsModal 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        settings={settings}
        setSettings={setSettings}
        activeTab={activeTab}
        onNavigate={navigateTo}
      />
    </div>
  );
};

export default App;
