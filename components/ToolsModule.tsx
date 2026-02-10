
import React, { useState, useEffect } from 'react';
import { Compass, Repeat, Calendar, RotateCcw, Plus } from 'lucide-react';
import { AppSettings } from '../types';
import { calculateQibla, fetchHijriDate } from '../services/api';

interface ToolsModuleProps {
  settings: AppSettings;
  initialTool?: 'tasbih' | 'qibla' | 'calendar';
}

const ToolsModule: React.FC<ToolsModuleProps> = ({ settings, initialTool = 'tasbih' }) => {
  const [activeTool, setActiveTool] = useState<'qibla' | 'tasbih' | 'calendar'>(initialTool);
  const [tasbihCount, setTasbihCount] = useState(() => {
    const saved = localStorage.getItem('al_mubin_tasbih');
    return saved ? parseInt(saved) : 0;
  });
  const [qiblaAngle, setQiblaAngle] = useState(0);
  const [hijriData, setHijriData] = useState<any>(null);

  useEffect(() => {
    setActiveTool(initialTool);
  }, [initialTool]);

  useEffect(() => {
    localStorage.setItem('al_mubin_tasbih', tasbihCount.toString());
  }, [tasbihCount]);

  useEffect(() => {
    setQiblaAngle(calculateQibla(settings.location.lat, settings.location.lng));
    loadHijri();
  }, [settings]);

  const loadHijri = async () => {
    const data = await fetchHijriDate();
    setHijriData(data);
  };

  const TabButton: React.FC<{ tool: any; icon: any; label: string }> = ({ tool, icon: Icon, label }) => (
    <button
      onClick={() => setActiveTool(tool)}
      className={`flex-1 flex flex-col items-center py-4 space-y-1 transition-all border-b-4 ${
        activeTool === tool 
          ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/10' 
          : 'border-transparent text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
      }`}
    >
      <Icon size={22} />
      <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 flex">
        <TabButton tool="tasbih" icon={Repeat} label="Tasbih" />
        <TabButton tool="qibla" icon={Compass} label="Qibla" />
        <TabButton tool="calendar" icon={Calendar} label="Hijri" />
      </div>

      <div className="min-h-[450px]">
        {activeTool === 'tasbih' && (
          <div className="flex flex-col items-center justify-center space-y-10 py-10">
            <div className="relative group">
              <div className="w-72 h-72 rounded-full border-[16px] border-emerald-50 dark:border-emerald-900/20 flex items-center justify-center bg-white dark:bg-slate-900 shadow-inner">
                <div className="text-center">
                  <p className="text-[11px] uppercase font-black text-slate-300 dark:text-slate-600 tracking-[0.3em] mb-2">Tasbih Count</p>
                  <h2 className="text-8xl font-black tracking-tighter text-emerald-600 dark:text-emerald-500">
                    {tasbihCount}
                  </h2>
                </div>
              </div>
              <button 
                onClick={() => setTasbihCount(0)}
                className="absolute top-2 right-2 p-4 bg-white dark:bg-slate-800 rounded-full shadow-xl text-slate-400 hover:text-rose-500 transition-all active:rotate-180 duration-500"
              >
                <RotateCcw size={22} />
              </button>
            </div>

            <button
              onClick={() => setTasbihCount(prev => prev + 1)}
              className="w-40 h-40 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-emerald-600/40 active:scale-90 transition-all hover:bg-emerald-500 border-[8px] border-emerald-500/30"
            >
              <Plus size={64} strokeWidth={3} />
            </button>
            
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest text-center max-w-[240px]">
              Tap plus to count • reset to zero
            </p>
          </div>
        )}

        {activeTool === 'qibla' && (
          <div className="flex flex-col items-center justify-center space-y-10 py-10">
            <div className="relative w-80 h-80">
              <div className="absolute inset-0 rounded-full border-[20px] border-slate-100 dark:border-slate-800/50 shadow-inner"></div>
              
              <div className="absolute top-4 left-1/2 -translate-x-1/2 text-xs font-black text-slate-400">N</div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-black text-slate-400">S</div>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">W</div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">E</div>

              <div 
                className="absolute inset-0 transition-transform duration-1000 flex items-center justify-center"
                style={{ transform: `rotate(${qiblaAngle}deg)` }}
              >
                <div className="relative h-full flex items-start justify-center pt-8">
                  <div className="w-1.5 h-40 bg-gradient-to-t from-transparent via-emerald-600 to-emerald-400 rounded-full shadow-lg"></div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2">
                    <div className="bg-emerald-600 p-2.5 rounded-xl shadow-2xl animate-bounce">
                       <div className="w-5 h-5 bg-white rounded-sm flex items-center justify-center">
                         <div className="w-3 h-3 bg-slate-900"></div>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Makkah Direction</h4>
              <p className="text-4xl font-black text-emerald-600 dark:text-emerald-500">{Math.round(qiblaAngle)}°</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-4 tracking-widest max-w-[240px]">
                Angle from North for {settings.location.city}
              </p>
            </div>
          </div>
        )}

        {activeTool === 'calendar' && (
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-sm border border-slate-100 dark:border-slate-800">
             {hijriData ? (
               <>
                 <div className="flex items-center justify-between mb-10">
                    <div>
                      <h3 className="text-3xl font-black text-emerald-600 dark:text-emerald-500">{hijriData.month.en}</h3>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mt-1">{hijriData.year} AH • {hijriData.month.ar}</p>
                    </div>
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 p-5 rounded-[1.5rem] text-emerald-600">
                      <Calendar size={32} />
                    </div>
                 </div>

                 <div className="grid grid-cols-7 gap-3 text-center mb-8">
                   {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                     <div key={d} className="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase">{d}</div>
                   ))}
                   {Array.from({length: 30}).map((_, i) => (
                     <div key={i} className={`h-12 flex items-center justify-center rounded-2xl text-sm font-bold transition-all ${
                       parseInt(hijriData.day) === i + 1 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 scale-110' 
                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                     }`}>
                       {i + 1}
                     </div>
                   ))}
                 </div>

                 <div className="space-y-3 pt-6 border-t border-slate-50 dark:border-slate-800">
                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                      <span className="text-xs font-bold text-slate-500">Today's Date</span>
                      <span className="text-sm font-black text-emerald-600">{hijriData.day} {hijriData.month.en}, {hijriData.year}</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                      <span className="text-xs font-bold text-slate-500">Weekday</span>
                      <span className="text-sm font-black text-slate-700 dark:text-slate-300">{hijriData.weekday.en}</span>
                    </div>
                 </div>
               </>
             ) : (
               <div className="flex justify-center py-20">
                 <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ToolsModule;
