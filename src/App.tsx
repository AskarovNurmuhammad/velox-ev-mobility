import React, { useState, useEffect } from 'react';
import {
  Zap,
  BatteryCharging,
  Scale,
  Plug,
  Sun,
  Moon,
  Heart,
  CalendarCheck,
  ExternalLink,
} from 'lucide-react';
import { EV_FLEET, CHARGING_STATIONS } from './data/mockData';
import type { TestDriveBooking } from './types';
import { EVShowcase } from './components/EVShowcase';
import { RangeCalculator } from './components/RangeCalculator';
import { CompareEVs } from './components/CompareEVs';
import { ChargingHub } from './components/ChargingHub';

type Tab = 'showcase' | 'range' | 'compare' | 'stations';

export default function App() {
  const [tab, setTab] = useState<Tab>('showcase');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    const s = localStorage.getItem('velox_favs');
    return s ? JSON.parse(s) : ['ev-zeekr-001'];
  });

  const [compareIds, setCompareIds] = useState<string[]>(() => {
    const s = localStorage.getItem('velox_compare');
    return s ? JSON.parse(s) : ['ev-zeekr-001', 'ev-tesla-m3'];
  });

  const [bookings, setBookings] = useState<TestDriveBooking[]>(() => {
    const s = localStorage.getItem('velox_bookings');
    return s ? JSON.parse(s) : [];
  });

  useEffect(() => { localStorage.setItem('velox_favs', JSON.stringify(favoriteIds)); }, [favoriteIds]);
  useEffect(() => { localStorage.setItem('velox_compare', JSON.stringify(compareIds)); }, [compareIds]);
  useEffect(() => { localStorage.setItem('velox_bookings', JSON.stringify(bookings)); }, [bookings]);

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const isDark = theme === 'dark';

  const navItems: { id: Tab; label: string; icon: any; badge?: string }[] = [
    { id: 'showcase', label: 'EV Katalog', icon: Zap },
    { id: 'range', label: 'Masofa & Zaryad', icon: BatteryCharging },
    { id: 'compare', label: 'Taqqoslash', icon: Scale, badge: `${compareIds.length}` },
    { id: 'stations', label: 'Zaryad Stansiyalari', icon: Plug },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-200 ${isDark ? 'bg-[#060b14] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <header className={`sticky top-0 z-40 backdrop-blur-xl border-b ${isDark ? 'bg-[#060b14]/85 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div onClick={() => setTab('showcase')} className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-black tracking-tight flex items-center gap-1.5">
                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                  Velox EV
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  MOBILITY
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">Electric Vehicles & Charging Hub</p>
            </div>
          </div>

          <nav className={`hidden md:flex items-center gap-1 p-1.5 rounded-2xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    active ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/25' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] px-1.5 rounded-full font-bold ${active ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-300'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
              <span className="flex items-center gap-1 text-rose-400">
                <Heart className="w-3.5 h-3.5 fill-rose-400" /> {favoriteIds.length}
              </span>
              <span className="text-slate-600">|</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <CalendarCheck className="w-3.5 h-3.5" /> {bookings.length}
              </span>
            </div>

            <button
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              className={`p-2 rounded-xl border cursor-pointer ${isDark ? 'bg-slate-900/80 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'}`}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-500" />}
            </button>
          </div>
        </div>

        <div className="md:hidden flex overflow-x-auto px-4 py-2 gap-2 border-t border-slate-800/70">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs whitespace-nowrap font-semibold cursor-pointer ${
                  tab === item.id ? 'bg-cyan-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {tab === 'showcase' && (
          <EVShowcase
            vehicles={EV_FLEET}
            favoriteIds={new Set(favoriteIds)}
            compareIds={new Set(compareIds)}
            onToggleFavorite={toggleFavorite}
            onToggleCompare={toggleCompare}
            onBookTestDrive={(b) => setBookings((prev) => [{ ...b, id: `td-${Date.now()}` }, ...prev])}
            isDark={isDark}
          />
        )}

        {tab === 'range' && <RangeCalculator vehicles={EV_FLEET} isDark={isDark} />}

        {tab === 'compare' && (
          <CompareEVs
            vehicles={EV_FLEET}
            compareIds={new Set(compareIds)}
            onRemoveCompare={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
            isDark={isDark}
          />
        )}

        {tab === 'stations' && <ChargingHub stations={CHARGING_STATIONS} isDark={isDark} />}
      </main>

      <footer className="mt-16 border-t border-slate-800/70 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">Velox EV Mobility</span>
            <span>—</span>
            <span>Elektromobillar, masofa simulyatori va tezkor quvvatlash tarmog'i</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/AskarovNurmuhammad/velox-ev-mobility"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
            >
              Askarov Nurmuhammad <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <span>React 19 + TypeScript + Tailwind v4</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
