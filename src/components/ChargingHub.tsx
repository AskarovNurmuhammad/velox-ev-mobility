import React, { useState, useMemo } from 'react';
import type { ChargingStation } from '../types';
import { MapPin, Zap, Clock, CheckCircle2, Plug } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ChargingHubProps {
  stations: ChargingStation[];
  isDark: boolean;
}

export const ChargingHub: React.FC<ChargingHubProps> = ({ stations, isDark }) => {
  const [cityFilter, setCityFilter] = useState('Barchasi');
  const [reservedIds, setReservedIds] = useState<Set<string>>(new Set());

  const cities = ['Barchasi', 'Toshkent', 'Samarqand', "Bo'stonliq"];

  const filtered = useMemo(() => {
    return stations.filter((s) => cityFilter === 'Barchasi' || s.city === cityFilter);
  }, [stations, cityFilter]);

  const handleReserve = (id: string) => {
    setReservedIds((prev) => new Set([...prev, id]));
    confetti({ particleCount: 50, spread: 55, origin: { y: 0.7 } });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className={`p-6 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${isDark ? 'bg-slate-900/75 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div>
          <h2 className={`text-xl font-black flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <Plug className="w-5 h-5 text-emerald-400" />
            Tezkor Quvvatlash Stansiyalari ({filtered.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Bo'sh portlarni jonli kuzating va zaryadlash nuqtasini 15 daqiqaga band qiling.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setCityFilter(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                cityFilter === c
                  ? 'bg-emerald-600 text-white'
                  : isDark
                  ? 'bg-slate-950 text-slate-400 border border-slate-800'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((st) => {
          const isReserved = reservedIds.has(st.id);
          const avail = isReserved ? Math.max(0, st.availablePorts - 1) : st.availablePorts;

          return (
            <div
              key={st.id}
              className={`p-5 rounded-3xl border space-y-4 ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-cyan-500/15 text-cyan-400">
                      {st.powerKw} kW • {st.connectorType}
                    </span>
                    {st.is24h && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> 24/7
                      </span>
                    )}
                  </div>
                  <h3 className={`font-bold text-base mt-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>{st.name}</h3>
                  <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" /> {st.city}, {st.address}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-black text-emerald-400">{avail}/{st.totalPorts}</div>
                  <div className="text-[10px] text-slate-400">Bo'sh port</div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800/50">
                <span className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400" /> {st.pricePerKwhUzs.toLocaleString()} so'm / kWh
                </span>

                {isReserved ? (
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Band qilindi (15 daq)
                  </span>
                ) : (
                  <button
                    onClick={() => handleReserve(st.id)}
                    disabled={avail === 0}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
                  >
                    Portni Band Qilish
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
