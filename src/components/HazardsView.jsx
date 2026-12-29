import React, { useState } from 'react';
import {
  MapPin,
  ShieldAlert,
  Flame,
  Wind,
  Mountain,
  AlertOctagon,
  Truck,
  Calendar,
  Flag,
} from 'lucide-react';
import { useK3L } from '../context/K3LContext';
import { KATEGORI_BAHAYA, ZONA_TPA } from '../data/mockData';
import { RiskBadge } from './ui/Badges';

const HAZARD_ICON = {
  'Titik Rawan Kebakaran': Flame,
  'Paparan Asap': Wind,
  'Kondisi Timbunan Sampah': Mountain,
  'Permukaan Kerja Tidak Rata': AlertOctagon,
  'Aktivitas Alat Berat': Truck,
};

export function HazardsView() {
  const { hazards, openEmergencyReport } = useK3L();
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [filterZona, setFilterZona] = useState('Semua');
  const [filterRisiko, setFilterRisiko] = useState('Semua');

  const filtered = hazards.filter((h) => {
    if (filterKategori !== 'Semua' && h.kategori !== filterKategori) return false;
    if (filterZona !== 'Semua' && h.zona !== filterZona) return false;
    if (filterRisiko !== 'Semua' && h.risiko !== filterRisiko) return false;
    return true;
  });

  const usedZones = Array.from(new Set([...hazards.map((h) => h.zona), ...ZONA_TPA]));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Monitoring Bahaya & Risiko Area TPA
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pemetaan titik rawan di kawasan TPA Regional Sarbagita Suwung beserta tingkat risiko dan langkah pengendaliannya.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 border border-red-200">
            Tinggi: {hazards.filter((h) => h.risiko === 'Tinggi').length}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
            Sedang: {hazards.filter((h) => h.risiko === 'Sedang').length}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
            Rendah: {hazards.filter((h) => h.risiko === 'Rendah').length}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
            Kategori Bahaya
          </label>
          <select
            value={filterKategori}
            onChange={(e) => setFilterKategori(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="Semua">Semua Kategori Bahaya</option>
            {KATEGORI_BAHAYA.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
            Zona TPA
          </label>
          <select
            value={filterZona}
            onChange={(e) => setFilterZona(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="Semua">Semua Zona TPA</option>
            {usedZones.map((z) => (
              <option key={z} value={z}>
                {z}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
            Tingkat Risiko
          </label>
          <div className="grid grid-cols-4 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            {['Semua', 'Tinggi', 'Sedang', 'Rendah'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setFilterRisiko(lvl)}
                className={`py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  filterRisiko === lvl
                    ? 'bg-brand-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hazard Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          Tidak ada titik rawan pada kombinasi filter ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((h) => {
            const Icon = HAZARD_ICON[h.kategori] || ShieldAlert;
            const mapKategori =
              h.kategori === 'Titik Rawan Kebakaran'
                ? 'Titik Panas'
                : 'Kondisi Berbahaya Lainnya';
            return (
              <div
                key={h.id}
                className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between gap-4 ${
                  h.risiko === 'Tinggi'
                    ? 'border-t-4 border-t-red-600 border-slate-200'
                    : h.risiko === 'Sedang'
                    ? 'border-t-4 border-t-amber-500 border-slate-200'
                    : 'border-t-4 border-t-emerald-600 border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          h.risiko === 'Tinggi'
                            ? 'bg-red-50 text-red-600'
                            : h.risiko === 'Sedang'
                            ? 'bg-amber-50 text-amber-600'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                          {h.kategori}
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                          {h.nama}
                        </h3>
                      </div>
                    </div>
                    <RiskBadge level={h.risiko} />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {h.deskripsi}
                  </p>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
                    <p className="font-bold text-brand-950 mb-1">
                      Tindakan Pengendalian / Mitigasi:
                    </p>
                    <p className="text-slate-700 leading-relaxed">{h.mitigasi}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                      <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                      {h.zona}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Cek: {h.lastChecked}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      openEmergencyReport({
                        kategori: mapKategori,
                        lokasi: h.zona,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-brand-900 text-white text-xs font-bold transition-colors"
                  >
                    <Flag className="w-3 h-3" />
                    Laporkan Area Ini
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
