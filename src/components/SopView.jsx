import React, { useState } from 'react';
import {
  ChevronDown,
  PhoneCall,
  Radio,
  ShieldAlert,
  Flame,
  Navigation,
  BookOpenCheck,
} from 'lucide-react';
import { sopsData } from '../data/mockData';
import { RiskBadge } from './ui/Badges';
import { useK3L } from '../context/K3LContext';

export function SopView() {
  const { openEmergencyReport } = useK3L();
  const [openId, setOpenId] = useState(sopsData[0].id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Informasi & Prosedur Tanggap Darurat (SOP)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Panduan cepat berstandar tinggi untuk situasi darurat kebakaran, titik panas, paparan asap, dan evakuasi di TPA Suwung.
          </p>
        </div>
        <button
          onClick={() =>
            openEmergencyReport({
              kategori: 'Kebakaran',
              lokasi: 'Zona Timbunan Selatan',
            })
          }
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold shadow-md transition-colors"
        >
          <Flame className="w-4 h-4" />
          Lapor Darurat Sekarang
        </button>
      </div>

      {/* Quick Emergency Contacts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-brand-950 text-white p-4 border border-brand-900 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-600/30 border border-emerald-500/40 flex items-center justify-center shrink-0">
            <Radio className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <p className="text-[11px] uppercase font-bold text-emerald-300 tracking-wider">
              Radio HT Internal
            </p>
            <p className="text-lg font-extrabold">Channel 1 (Darurat)</p>
            <p className="text-xs text-emerald-100/75">Pos Pengawas • Operator • MTA</p>
          </div>
        </div>
        <div className="rounded-2xl bg-red-600 text-white p-4 border border-red-700 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <PhoneCall className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-[11px] uppercase font-bold text-red-100 tracking-wider">
              Damkar Denpasar / Bali
            </p>
            <p className="text-lg font-extrabold">113 / (0361) 484013</p>
            <p className="text-xs text-red-100">Siaga 24 Jam</p>
          </div>
        </div>
        <div className="rounded-2xl bg-white text-slate-900 p-4 border border-slate-200 shadow-sm flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-[11px] uppercase font-bold text-slate-500 tracking-wider">
              BPBD & Medis Darurat
            </p>
            <p className="text-lg font-extrabold">112 / (0361) 251177</p>
            <p className="text-xs text-slate-500">Evakuasi & Ambulans</p>
          </div>
        </div>
      </div>

      {/* Accordion SOP List */}
      <div className="space-y-3">
        {sopsData.map((sop, idx) => {
          const isOpen = openId === sop.id;
          return (
            <div
              key={sop.id}
              className={`bg-white rounded-2xl border overflow-hidden transition-all shadow-sm ${
                isOpen ? 'border-brand-800 ring-1 ring-brand-800/15' : 'border-slate-200'
              }`}
            >
              <button
                onClick={() => setOpenId(isOpen ? null : sop.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 ${
                      sop.tingkat === 'Kritis'
                        ? 'bg-red-600 text-white'
                        : sop.tingkat === 'Tinggi'
                        ? 'bg-amber-500 text-white'
                        : 'bg-brand-900 text-white'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-[11px] font-bold text-slate-500">
                        {sop.kode}
                      </span>
                      <RiskBadge level={sop.tingkat} />
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                      {sop.judul}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                      {sop.ringkasan}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-brand-900' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/60">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                    <BookOpenCheck className="w-4 h-4 text-emerald-700" />
                    Langkah Pelaksanaan
                  </p>
                  <ol className="space-y-2.5">
                    {sop.langkah.map((step, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-slate-200 text-sm text-slate-800 leading-relaxed"
                      >
                        <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Schematic Evacuation Map Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-3">
          <Navigation className="w-5 h-5 text-emerald-700" />
          <h3 className="text-base font-extrabold text-slate-900">
            Skema Arah Evakuasi & Titik Kumpul (Ilustrasi)
          </h3>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 overflow-x-auto">
          <svg
            viewBox="0 0 720 260"
            className="w-full min-w-[540px] h-auto"
            role="img"
            aria-label="Skema Jalur Evakuasi TPA Suwung"
          >
            {/* Background zones */}
            <rect x="20" y="20" width="210" height="100" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <text x="125" y="65" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="700">Zona Timbunan Barat</text>
            <text x="125" y="84" textAnchor="middle" fill="#475569" fontSize="11">(Waspada Asap)</text>

            <rect x="250" y="20" width="210" height="100" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <text x="355" y="65" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="700">Zona Timbunan Utara</text>
            <text x="355" y="84" textAnchor="middle" fill="#475569" fontSize="11">(Aktivitas Alat Berat)</text>

            <rect x="20" y="140" width="280" height="100" rx="12" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
            <text x="160" y="182" textAnchor="middle" fill="#991b1b" fontSize="13" fontWeight="800">Zona Timbunan Selatan</text>
            <text x="160" y="201" textAnchor="middle" fill="#b91c1c" fontSize="11" fontWeight="600">(Rawan Titik Panas / Gas Metana)</text>

            {/* Main Operational Road */}
            <path d="M 320 190 L 520 190 L 520 100" fill="none" stroke="#047857" strokeWidth="6" strokeDasharray="10 6" />
            <polygon points="520,88 511,105 529,105" fill="#047857" />
            <path d="M 465 70 L 510 70" fill="none" stroke="#047857" strokeWidth="5" strokeDasharray="8 5" />
            <polygon points="518,70 503,62 503,78" fill="#047857" />

            <text x="415" y="213" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="700">
              Jalan Operasional Utama →
            </text>

            {/* Assembly Point */}
            <rect x="520" y="26" width="180" height="104" rx="14" fill="#065f46" stroke="#022c22" strokeWidth="2" />
            <text x="610" y="64" textAnchor="middle" fill="#d1fae5" fontSize="11" fontWeight="700">TITIK KUMPUL AMAN</text>
            <text x="610" y="84" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">Lapangan Pos Induk</text>
            <text x="610" y="102" textAnchor="middle" fill="#a7f3d0" fontSize="11">(Dekat Jembatan Timbang)</text>

            {/* Bengkel */}
            <rect x="520" y="155" width="180" height="80" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="610" y="191" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="700">Pool Alat Berat & Bengkel</text>
            <text x="610" y="209" textAnchor="middle" fill="#92400e" fontSize="11">(Siaga MTA-02 & APAR)</text>
          </svg>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          Catatan: Ilustrasi skematis untuk membantu pemahaman arah evakuasi. Selalu ikuti instruksi langsung dari Pengawas K3L dan perhatikan arah angin.
        </p>
      </div>
    </div>
  );
}
