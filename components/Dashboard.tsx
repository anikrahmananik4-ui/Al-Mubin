
import React, { useState, useEffect } from 'react';
import { Clock, MapPin, ChevronRight, Sun, Moon, Wind } from 'lucide-react';
import { PrayerTimes, AppSettings } from '../types';

interface DashboardProps {
  prayerTimes: PrayerTimes | null;
  settings: AppSettings;
  onLocationUpdate: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ prayerTimes, settings, onLocationUpdate }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const prayerNames = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  
  const getNextPrayer = () => {
    if (!prayerTimes) return null;
    const nowHours = currentTime.getHours();
    const nowMinutes = currentTime.getMinutes();
    const nowInMinutes = nowHours * 60 + nowMinutes;

    for (const name of prayerNames) {
      const [hours, minutes] = (prayerTimes as any)[name].split(':').map(Number);
      const prayerInMinutes = hours * 60 + minutes;
      
      if (prayerInMinutes > nowInMinutes) {
        const diff = prayerInMinutes - nowInMinutes;
        return { name, time: (prayerTimes as any)[name], remainingMinutes: diff };
      }
    }
    
    // If after Isha, next is tomorrow's Fajr
    const [fajrHours, fajrMinutes] = prayerTimes.Fajr.split(':').map(Number);
    const fajrInMinutes = fajrHours * 60 + fajrMinutes + (24 * 60); // 24h later
    const diff = fajrInMinutes - nowInMinutes;
    return { name: 'Fajr', time: prayerTimes.Fajr, remainingMinutes: diff };
  };

  const nextPrayer = getNextPrayer();

  const formatRemainingTime = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (settings.language === 'bn') {
      const hText = h > 0 ? `${h} ঘণ্টা ` : '';
      return `${hText}${m} মিনিট বাকি`;
    }
    const hText = h > 0 ? `${h}h ` : '';
    return `${hText}${m}m remaining`;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome & Greeting */}
      <div className="px-1">
        <p className="text-xs font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-widest mb-1">
          {settings.language === 'en' ? 'Assalamu Alaikum' : 'আসসালামু আলাইকুম'}
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Hello, {settings.userName}
        </h2>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-6 text-white shadow-xl shadow-emerald-200 dark:shadow-none">
        <div className="relative z-10 flex flex-col items-center justify-center space-y-3">
          <div className="flex items-center space-x-2 text-emerald-100/80">
            <MapPin size={16} />
            <span className="text-sm font-medium">{settings.location.city}</span>
            <button onClick={onLocationUpdate} className="underline text-[10px] ml-1 opacity-70">Update</button>
          </div>
          
          <div className="text-center">
            <p className="text-emerald-100 text-sm font-medium uppercase tracking-widest mb-1">Next Prayer: {nextPrayer?.name}</p>
            <h2 className="text-6xl font-black tracking-tighter leading-none mb-1">{nextPrayer?.time}</h2>
            {nextPrayer && (
              <p className="text-[13px] font-bold bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full inline-block mt-2 shadow-sm border border-white/10">
                {formatRemainingTime(nextPrayer.remainingMinutes)}
              </p>
            )}
          </div>

          <div className="flex space-x-3 pt-2">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 text-center min-w-[80px]">
              <p className="text-[10px] uppercase font-bold opacity-60">Date</p>
              <p className="text-sm font-bold">{currentTime.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 text-center min-w-[80px]">
              <p className="text-[10px] uppercase font-bold opacity-60">Hijri</p>
              <p className="text-sm font-bold">1446 AH</p>
            </div>
          </div>
        </div>
        
        {/* Abstract background blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-40 h-40 bg-emerald-400/20 rounded-full blur-3xl"></div>
      </section>

      {/* Prayer Times Grid */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-200">Daily Prayer Times</h3>
          <Clock size={18} className="text-emerald-500" />
        </div>
        <div className="grid grid-cols-1 divide-y divide-slate-100 dark:divide-slate-800">
          {prayerNames.map((name) => (
            <div key={name} className={`flex items-center justify-between py-4 ${nextPrayer?.name === name ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-600 dark:text-slate-400'}`}>
              <div className="flex items-center space-x-3">
                {name === 'Fajr' && <Wind size={18} />}
                {name === 'Dhuhr' && <Sun size={18} />}
                {name === 'Asr' && <Sun size={18} className="opacity-50" />}
                {name === 'Maghrib' && <Moon size={18} className="opacity-50" />}
                {name === 'Isha' && <Moon size={18} />}
                <span className="text-lg">{name}</span>
              </div>
              <span className="text-xl font-medium tracking-tight">{(prayerTimes as any)?.[name] || '--:--'}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Content */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-3xl p-5 border border-emerald-100 dark:border-emerald-800">
          <p className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 mb-2">Daily Ayah</p>
          <p className="text-sm text-emerald-800 dark:text-emerald-200 leading-relaxed font-bangla mb-4">
            "নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে।"
          </p>
          <div className="flex items-center justify-between text-[10px] text-emerald-600/70 dark:text-emerald-400/70">
            <span>Surah Ash-Sharh: 6</span>
            <ChevronRight size={14} />
          </div>
        </div>
        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-3xl p-5 border border-amber-100 dark:border-amber-800">
          <p className="text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400 mb-2">Sunnah Action</p>
          <p className="text-sm text-amber-800 dark:text-amber-200 leading-relaxed font-bangla mb-4">
            ঘুমানোর আগে অযু করা।
          </p>
          <div className="flex items-center justify-between text-[10px] text-amber-600/70 dark:text-amber-400/70">
            <span>Sahih Bukhari</span>
            <ChevronRight size={14} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
