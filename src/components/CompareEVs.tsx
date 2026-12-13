import React from 'react';
import type { ElectricVehicle } from '../types';
import { Scale, Trash2 } from 'lucide-react';

interface CompareEVsProps {
  vehicles: ElectricVehicle[];
  compareIds: Set<string>;
  onRemoveCompare: (id: string) => void;
  isDark: boolean;
}

export const CompareEVs: React.FC<CompareEVsProps> = ({
  vehicles,
  compareIds,
  onRemoveCompare,
  isDark,
}) => {
  const selected = vehicles.filter((v) => compareIds.has(v.id));

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className={`p-6 rounded-3xl border ${isDark ? 'bg-slate-900/75 border-slate-800' : 'bg-white border-slate-200'}`}>
        <h2 className={`text-xl font-black flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          <Scale className="w-5 h-5 text-indigo-400" />
          Elektromobillarni Taqqoslash ({selected.length}/3)
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Katalogdagi tarozi (⚖️) tugmasi orqali 3 tagacha avtomobilni yonma-yon solishtiring.
        </p>
      </div>

      {selected.length === 0 ? (
        <div className={`text-center py-16 rounded-3xl border ${isDark ? 'bg-slate-900/40 border-slate-800 text-slate-500' : 'bg-white border-slate-200 text-slate-500'}`}>
          Taqqoslash uchun avtomobillar tanlanmagan.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {selected.map((v) => (
            <div
              key={v.id}
              className={`rounded-3xl border overflow-hidden flex flex-col ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}
            >
              <div className="relative h-44">
                <img src={v.images[0]} alt={v.model} className="w-full h-full object-cover" />
                <button
                  onClick={() => onRemoveCompare(v.id)}
                  className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/75 text-rose-400 hover:bg-rose-500 hover:text-white cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 space-y-2.5 text-xs">
                <div>
                  <span className="text-[11px] font-bold text-cyan-400">{v.brand}</span>
                  <h3 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{v.model}</h3>
                </div>
                <div className="divide-y divide-slate-800/50 space-y-2">
                  <div className="flex justify-between pt-2"><span className="text-slate-400">Narxi:</span><strong className="text-emerald-400">${v.priceUsd.toLocaleString()}</strong></div>
                  <div className="flex justify-between pt-2"><span className="text-slate-400">Masofa:</span><strong>{v.rangeKm} km</strong></div>
                  <div className="flex justify-between pt-2"><span className="text-slate-400">0–100 km/s:</span><strong className="text-amber-400">{v.zeroToHundredSec} s</strong></div>
                  <div className="flex justify-between pt-2"><span className="text-slate-400">Quvvat:</span><strong>{v.horsepower} ot kuchi</strong></div>
                  <div className="flex justify-between pt-2"><span className="text-slate-400">Batareya:</span><strong>{v.batteryKwh} kWh</strong></div>
                  <div className="flex justify-between pt-2"><span className="text-slate-400">Maks. Zaryad:</span><strong className="text-cyan-400">{v.fastChargeMaxKw} kW</strong></div>
                  <div className="flex justify-between pt-2"><span className="text-slate-400">Maks. Tezlik:</span><strong>{v.topSpeedKmh} km/soat</strong></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
