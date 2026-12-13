import React, { useState } from 'react';
import type { ElectricVehicle } from '../types';
import { BatteryCharging, Thermometer, Gauge, Wind, Fuel } from 'lucide-react';

interface RangeCalculatorProps {
  vehicles: ElectricVehicle[];
  isDark: boolean;
}

export const RangeCalculator: React.FC<RangeCalculatorProps> = ({ vehicles, isDark }) => {
  const [selectedId, setSelectedId] = useState(vehicles[0].id);
  const [tempC, setTempC] = useState(15);
  const [speedKmh, setSpeedKmh] = useState(100);
  const [hvacOn, setHvacOn] = useState(true);
  const [chargerKw, setChargerKw] = useState(180);

  const car = vehicles.find((v) => v.id === selectedId) || vehicles[0];

  // Realistic physics-inspired adjustments
  const tempFactor = tempC < 0 ? 0.74 : tempC < 10 ? 0.86 : tempC > 32 ? 0.90 : 1.0;
  const speedFactor = speedKmh > 120 ? 0.78 : speedKmh > 100 ? 0.91 : 1.05;
  const hvacFactor = hvacOn ? 0.93 : 1.0;

  const realRangeKm = Math.round(car.rangeKm * tempFactor * speedFactor * hvacFactor);

  // 10% -> 80% charging time
  const effectivePower = Math.min(chargerKw, car.fastChargeMaxKw) * 0.85;
  const energyNeeded = car.batteryKwh * 0.70;
  const chargeMinutes = Math.round((energyNeeded / effectivePower) * 60);

  // Annual savings vs petrol (15,000 km/year, AI-95 ~ 13,000 UZS/L @ 9L/100km vs EV ~ 18kWh/100km @ 1,800 UZS)
  const yearlyPetrolUzs = 150 * 9 * 13000;
  const yearlyEvUzs = 150 * 18 * 1800;
  const yearlySavingsUzs = yearlyPetrolUzs - yearlyEvUzs;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className={`p-6 rounded-3xl border ${isDark ? 'bg-slate-900/75 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="text-xs font-bold uppercase text-cyan-400 flex items-center gap-1.5 mb-1">
          <BatteryCharging className="w-4 h-4" /> Real Yurish Masofasi & Zaryad Simulyatori
        </div>
        <h2 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Ob-havo, Tezlik va Zaryad Vaqtini Hisoblang
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-7 p-6 rounded-3xl border space-y-5 ${isDark ? 'bg-slate-900/75 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2">Elektromobil Modeli</label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold outline-none ${isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'}`}
            >
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.brand} {v.model} (Pasport: {v.rangeKm} km)
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-2">
              <span className="text-slate-400 flex items-center gap-1"><Thermometer className="w-3.5 h-3.5 text-amber-400" /> Tashqi Harorat</span>
              <span className="text-amber-400 font-black">{tempC}°C</span>
            </div>
            <input
              type="range" min={-15} max={40} step={1}
              value={tempC} onChange={(e) => setTempC(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-2">
              <span className="text-slate-400 flex items-center gap-1"><Gauge className="w-3.5 h-3.5 text-cyan-400" /> Trassa Tezligi</span>
              <span className="text-cyan-400 font-black">{speedKmh} km/soat</span>
            </div>
            <input
              type="range" min={70} max={150} step={5}
              value={speedKmh} onChange={(e) => setSpeedKmh(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Wind className="w-4 h-4 text-sky-400" /> Konditsioner / Pechka (HVAC)
            </span>
            <button
              onClick={() => setHvacOn(!hvacOn)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${hvacOn ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400'}`}
            >
              {hvacOn ? 'Yoqilgan' : "O'chirilgan"}
            </button>
          </div>

          <div className="pt-3 border-t border-slate-800/60">
            <label className="block text-xs font-semibold text-slate-400 mb-2">Zaryad Stansiyasi Quvvati (10% → 80%)</label>
            <div className="grid grid-cols-4 gap-2">
              {[7, 60, 180, 350].map((kw) => (
                <button
                  key={kw}
                  onClick={() => setChargerKw(kw)}
                  className={`py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                    chargerKw === kw ? 'bg-emerald-600 border-emerald-500 text-white' : isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-100 border-slate-200'
                  }`}
                >
                  {kw} kW
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/60 border border-slate-800 text-white shadow-2xl space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Real Sharoitdagi Masofa</span>
              <div className="text-4xl font-black mt-1">
                {realRangeKm} <span className="text-lg font-normal text-slate-400">km</span>
              </div>
              <div className="text-xs text-slate-400 mt-1">Pasport bo'yicha: {car.rangeKm} km</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">10% → 80% Zaryad Vaqti:</span>
                <strong className="text-emerald-400 text-sm">{chargeMinutes} daqiqa</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Avtomobil Maks. Qabul:</span>
                <strong>{car.fastChargeMaxKw} kW</strong>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-1">
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <Fuel className="w-4 h-4" /> Yillik Benzinga Nisbatan Tejash (15,000 km)
              </div>
              <div className="text-xl font-black text-white">
                ~{(yearlySavingsUzs / 1_000_000).toFixed(1)} mln so'm / yil
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
