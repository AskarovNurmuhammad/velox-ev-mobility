import React, { useState, useMemo } from 'react';
import type { ElectricVehicle, EVSegment, TestDriveBooking } from '../types';
import {
  Search,
  Zap,
  Gauge,
  BatteryCharging,
  Heart,
  Scale,
  X,
  Calendar,
  CheckCircle2,
  Sparkles,
  Car,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface EVShowcaseProps {
  vehicles: ElectricVehicle[];
  favoriteIds: Set<string>;
  compareIds: Set<string>;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onBookTestDrive: (booking: Omit<TestDriveBooking, 'id'>) => void;
  isDark: boolean;
}

const SEGMENTS: ('Barchasi' | EVSegment)[] = ['Barchasi', 'Sedan', 'Krossover', 'SUV', 'Sport'];

export const EVShowcase: React.FC<EVShowcaseProps> = ({
  vehicles,
  favoriteIds,
  compareIds,
  onToggleFavorite,
  onToggleCompare,
  onBookTestDrive,
  isDark,
}) => {
  const [search, setSearch] = useState('');
  const [segment, setSegment] = useState<'Barchasi' | EVSegment>('Barchasi');
  const [selectedCar, setSelectedCar] = useState<ElectricVehicle | null>(null);
  const [imgIdx, setImgIdx] = useState(0);

  const [driverName, setDriverName] = useState('');
  const [date, setDate] = useState('2026-12-15');
  const [showroom, setShowroom] = useState('Tashkent City Flagship');
  const [booked, setBooked] = useState(false);

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      const q = search.toLowerCase();
      const matchSearch =
        v.brand.toLowerCase().includes(q) ||
        v.model.toLowerCase().includes(q) ||
        v.features.some((f) => f.toLowerCase().includes(q));
      const matchSeg = segment === 'Barchasi' || v.segment === segment;
      return matchSearch && matchSeg;
    });
  }, [vehicles, search, segment]);

  const openModal = (car: ElectricVehicle) => {
    setSelectedCar(car);
    setImgIdx(0);
    setBooked(false);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCar || !driverName.trim()) return;
    onBookTestDrive({
      vehicleId: selectedCar.id,
      vehicleName: `${selectedCar.brand} ${selectedCar.model}`,
      date,
      showroom,
      driverName: driverName.trim(),
    });
    setBooked(true);
    confetti({ particleCount: 75, spread: 60, origin: { y: 0.65 } });
  };

  return (
    <div className="space-y-6">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-cyan-600 via-blue-700 to-slate-900 p-6 sm:p-8 text-white shadow-2xl shadow-cyan-600/20">
        <div className="absolute -right-12 -top-12 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative z-10 max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            2026 Kelajak Harakatchanligi & EV Ekotizimi
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Eng Zamonaviy Elektromobillarni Kashf Eting
          </h1>
          <p className="text-sm text-cyan-100">
            Real ob-havo sharoitidagi yurish masofasi, quvvatlash tezligi, texnik taqqoslash va 1-klikda Test-Drive ga yozilish.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className={`p-4 rounded-3xl border flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between ${isDark ? 'bg-slate-900/75 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Brend, model (Zeekr, Tesla, BYD, Xiaomi) yoki texnologiya..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none ${
              isDark ? 'bg-slate-950 border-slate-800 text-white focus:border-cyan-500' : 'bg-slate-50 border-slate-200'
            }`}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SEGMENTS.map((seg) => (
            <button
              key={seg}
              onClick={() => setSegment(seg)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                segment === seg
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/25'
                  : isDark
                  ? 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {seg}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className={`text-center py-16 rounded-3xl border ${isDark ? 'bg-slate-900/40 border-slate-800 text-slate-500' : 'bg-white border-slate-200 text-slate-500'}`}>
          <Car className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-semibold">Elektromobillar topilmadi</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((car) => {
            const isFav = favoriteIds.has(car.id);
            const isComp = compareIds.has(car.id);
            return (
              <div
                key={car.id}
                onClick={() => openModal(car)}
                className={`group rounded-3xl border overflow-hidden flex flex-col cursor-pointer transition-all hover:-translate-y-1 hover:shadow-2xl ${
                  isDark ? 'bg-slate-900/80 border-slate-800 hover:border-cyan-500/40' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={car.images[0]}
                    alt={car.model}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-cyan-300 text-[11px] font-bold">
                      {car.segment} • {car.drivetrain}
                    </span>
                    {car.isFeatured && (
                      <span className="px-2 py-1 rounded-lg bg-amber-500 text-slate-950 text-[10px] font-black">
                        HIT
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCompare(car.id);
                      }}
                      className={`p-2 rounded-xl backdrop-blur-md border cursor-pointer ${
                        isComp ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-950/70 border-white/15 text-slate-200'
                      }`}
                    >
                      <Scale className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(car.id);
                      }}
                      className={`p-2 rounded-xl backdrop-blur-md border cursor-pointer ${
                        isFav ? 'bg-rose-500 border-rose-400 text-white' : 'bg-slate-950/70 border-white/15 text-slate-200'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <div className="text-xs font-bold text-cyan-300">{car.brand}</div>
                      <h3 className="text-lg font-black">{car.model}</h3>
                    </div>
                    <div className="text-lg font-black text-emerald-400">${car.priceUsd.toLocaleString()}</div>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <p className={`text-xs leading-relaxed line-clamp-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {car.description}
                  </p>

                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800/50 text-xs text-slate-400">
                    <div className="flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-cyan-400" /> {car.rangeKm} km
                    </div>
                    <div className="flex items-center gap-1">
                      <Gauge className="w-3.5 h-3.5 text-amber-400" /> {car.zeroToHundredSec}s
                    </div>
                    <div className="flex items-center gap-1">
                      <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" /> {car.batteryKwh} kWh
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {selectedCar && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className={`rounded-3xl border w-full max-w-4xl overflow-hidden shadow-2xl my-8 ${isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}>
            <div className="relative h-64 sm:h-80 bg-slate-950">
              <img src={selectedCar.images[imgIdx] || selectedCar.images[0]} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => setSelectedCar(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/75 text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              {selectedCar.images.length > 1 && (
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {selectedCar.images.map((im, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIdx(i)}
                      className={`w-14 h-10 rounded-lg overflow-hidden border-2 cursor-pointer ${imgIdx === i ? 'border-cyan-400' : 'border-white/40 opacity-75'}`}
                    >
                      <img src={im} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <span className="text-xs font-bold text-cyan-400 uppercase">{selectedCar.brand} • {selectedCar.segment}</span>
                  <h2 className="text-2xl font-black mt-0.5">{selectedCar.model}</h2>
                  <div className="text-2xl font-black text-emerald-400 mt-1">${selectedCar.priceUsd.toLocaleString()}</div>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div className={`p-3 rounded-2xl border ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-slate-400">Masofa</div>
                    <div className="font-black text-sm mt-0.5">{selectedCar.rangeKm} km</div>
                  </div>
                  <div className={`p-3 rounded-2xl border ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-slate-400">0-100 km/s</div>
                    <div className="font-black text-sm mt-0.5">{selectedCar.zeroToHundredSec}s</div>
                  </div>
                  <div className={`p-3 rounded-2xl border ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-slate-400">Quvvat</div>
                    <div className="font-black text-sm mt-0.5">{selectedCar.horsepower} ot k.</div>
                  </div>
                  <div className={`p-3 rounded-2xl border ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-slate-400">Fast Charge</div>
                    <div className="font-black text-sm mt-0.5">{selectedCar.fastChargeMaxKw} kW</div>
                  </div>
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {selectedCar.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedCar.features.map((f) => (
                    <span key={f} className={`text-xs px-3 py-1.5 rounded-xl font-semibold ${isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800'}`}>
                      ⚡ {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`lg:col-span-5 p-5 rounded-3xl border space-y-4 h-fit ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                {booked ? (
                  <div className="p-5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-center space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                    <div className="font-black text-base text-emerald-300">Test-Drive Band Qilindi! 🎉</div>
                    <p className="text-xs text-slate-300">{date} • {showroom}</p>
                  </div>
                ) : (
                  <form onSubmit={handleBook} className="space-y-3">
                    <h4 className="text-sm font-bold flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-cyan-400" /> Test-Drive ga Yozilish
                    </h4>
                    <input
                      required type="text" placeholder="Ismingiz"
                      value={driverName} onChange={(e) => setDriverName(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200'}`}
                    />
                    <input
                      type="date" value={date} onChange={(e) => setDate(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200'}`}
                    />
                    <select
                      value={showroom} onChange={(e) => setShowroom(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200'}`}
                    >
                      <option value="Tashkent City Flagship">Tashkent City Flagship</option>
                      <option value="Sergeli Avto Hub">Sergeli Avto Hub</option>
                      <option value="Samarqand EV Center">Samarqand EV Center</option>
                    </select>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/20 cursor-pointer"
                    >
                      Test-Drive Band Qilish
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
