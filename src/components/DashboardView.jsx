import React from 'react';
import {
  FileWarning,
  ShieldAlert,
  Wrench,
  CalendarClock,
  Flame,
  ArrowRight,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle2,
  BookOpenCheck,
} from 'lucide-react';
import { useK3L } from '../context/K3LContext';
import { StatusBadge, CategoryBadge, RiskBadge } from './ui/Badges';

function formatWaktu(iso) {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function DashboardView() {
  const {
    role,
    reports,
    hazards,
    equipment,
    apd,
    schedules,
    setActiveTab,
    openEmergencyReport,
  } = useK3L();

  const emergencyPending = reports.filter(
    (r) =>
      (r.kategori === 'Kebakaran' || r.kategori === 'Titik Panas') &&
      r.status !== 'Selesai'
  );
  const activeReports = reports.filter((r) => r.status !== 'Selesai');
  const highRisks = hazards.filter((h) => h.risiko === 'Tinggi').length;
  const layakCount = equipment.filter((e) => e.status === 'Layak').length;
  const perluPerbaikanCount = equipment.length - layakCount;
  const apdNeedRestock = apd.filter((a) => a.kondisi === 'Perlu Restock').length;

  const kpis = [
    {
      title: 'Total Laporan Insiden',
      value: reports.length,
      sub: `${reports.filter((r) => r.status === 'Menunggu').length} menunggu • ${
        reports.filter((r) => r.status === 'Ditindaklanjuti').length
      } ditangani`,
      icon: FileWarning,
      accent: 'text-brand-800 bg-emerald-50 border-emerald-200',
      onClick: () => setActiveTab('laporan'),
    },
    {
      title: 'Kondisi Berbahaya Aktif',
      value: activeReports.length,
      sub: `${highRisks} titik risiko tinggi terpetakan`,
      icon: ShieldAlert,
      accent:
        emergencyPending.length > 0
          ? 'text-red-700 bg-red-50 border-red-200'
          : 'text-amber-700 bg-amber-50 border-amber-200',
      onClick: () => setActiveTab('bahaya'),
    },
    {
      title: 'Kelayakan Peralatan',
      value: `${layakCount} / ${equipment.length}`,
      sub: `${layakCount} Layak • ${perluPerbaikanCount} Perlu Perbaikan`,
      icon: Wrench,
      accent:
        perluPerbaikanCount > 0
          ? 'text-amber-800 bg-amber-50 border-amber-200'
          : 'text-emerald-800 bg-emerald-50 border-emerald-200',
      onClick: () => setActiveTab('peralatan'),
    },
    {
      title: 'Jadwal Kegiatan K3L',
      value: schedules.length,
      sub: schedules[0]
        ? `Terdekat: ${schedules[0].tanggal}`
        : 'Belum ada jadwal',
      icon: CalendarClock,
      accent: 'text-slate-700 bg-slate-100 border-slate-200',
      onClick: () => setActiveTab('edukasi'),
    },
  ];

  const riskCounts = {
    Tinggi: hazards.filter((h) => h.risiko === 'Tinggi').length,
    Sedang: hazards.filter((h) => h.risiko === 'Sedang').length,
    Rendah: hazards.filter((h) => h.risiko === 'Rendah').length,
  };

  return (
    <div className="space-y-6">
      {/* Emergency Alert Banner */}
      {emergencyPending.length > 0 && (
        <div className="rounded-2xl bg-red-600 text-white p-4 sm:p-5 shadow-lg border border-red-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-white text-red-700">
                  Peringatan Darurat
                </span>
                <span className="text-xs text-red-100">
                  {emergencyPending.length} laporan prioritas belum selesai
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold mt-1">
                {emergencyPending[0].kategori} di {emergencyPending[0].lokasi}
              </h2>
              <p className="text-xs sm:text-sm text-red-50 mt-0.5 line-clamp-2">
                {emergencyPending[0].id} — {emergencyPending[0].keterangan}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveTab('sop')}
              className="px-3.5 py-2 rounded-xl bg-red-800/80 hover:bg-red-900 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              Lihat SOP
            </button>
            <button
              onClick={() => setActiveTab('laporan')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-red-50 text-red-700 text-xs sm:text-sm font-extrabold shadow-sm transition-colors"
            >
              Tangani Sekarang
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Header Greeting & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Dashboard Keselamatan & Kesehatan Kerja (K3L)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {role === 'pengawas'
              ? 'Ringkasan operasional, status kesiapan peralatan, dan laporan insiden TPA Regional Sarbagita Suwung.'
              : 'Akses cepat kondisi rawan, pelaporan lapangan, dan prosedur tanggap darurat hari ini.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              openEmergencyReport({
                kategori: 'Titik Panas',
                lokasi: 'Zona Timbunan Selatan',
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-900 hover:bg-brand-800 text-white text-sm font-bold shadow-sm transition-colors"
          >
            <FileWarning className="w-4 h-4" />
            Buat Laporan Baru
          </button>
          <button
            onClick={() => setActiveTab('sop')}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-semibold transition-colors"
          >
            <BookOpenCheck className="w-4 h-4 text-brand-800" />
            SOP
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.title}
              onClick={kpi.onClick}
              className="text-left bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all group"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    {kpi.title}
                  </p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-2">
                    {kpi.value}
                  </p>
                </div>
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${kpi.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>{kpi.sub}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Middle Section: Recent Reports + Sidebar Summaries */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Reports Table */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Laporan Insiden & Kondisi Berbahaya Terbaru
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Klik "Lihat Semua" untuk menindaklanjuti atau melihat detail laporan
              </p>
            </div>
            <button
              onClick={() => setActiveTab('laporan')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900 whitespace-nowrap"
            >
              Lihat Semua →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3">Laporan</th>
                  <th className="px-4 py-3">Lokasi / Zona</th>
                  <th className="px-4 py-3 hidden sm:table-cell">Waktu</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {reports.slice(0, 5).map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => setActiveTab('laporan')}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-slate-500">
                          {r.id}
                        </span>
                        <CategoryBadge kategori={r.kategori} />
                      </div>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                        {r.keterangan}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                        <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        {r.lokasi}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{r.pelapor}</p>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap hidden sm:table-cell">
                      <div className="flex items-center gap-1 text-xs text-slate-600">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {formatWaktu(r.waktu)}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusBadge status={r.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Summary Stack */}
        <div className="space-y-5">
          {/* Risk Distribution Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900">
                Peta Tingkat Risiko Area
              </h3>
              <button
                onClick={() => setActiveTab('bahaya')}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                Detail
              </button>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Risiko Tinggi', count: riskCounts.Tinggi, color: 'bg-red-600', badge: 'Tinggi' },
                { label: 'Risiko Sedang', count: riskCounts.Sedang, color: 'bg-amber-500', badge: 'Sedang' },
                { label: 'Risiko Rendah', count: riskCounts.Rendah, color: 'bg-emerald-600', badge: 'Rendah' },
              ].map((item) => {
                const pct = hazards.length
                  ? Math.round((item.count / hazards.length) * 100)
                  : 0;
                return (
                  <div key={item.label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <RiskBadge level={item.badge} />
                      <span className="font-bold text-slate-700">
                        {item.count} area ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {apdNeedRestock > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-start gap-2.5 text-xs bg-amber-50 rounded-xl p-3 border border-amber-200">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-amber-900">
                    {apdNeedRestock} jenis APD perlu restock
                  </p>
                  <button
                    onClick={() => setActiveTab('peralatan')}
                    className="text-amber-800 underline font-semibold mt-0.5"
                  >
                    Cek stok APD →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Upcoming K3L Schedules */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">
                Jadwal Kegiatan K3L Mendatang
              </h3>
              <CalendarClock className="w-4 h-4 text-brand-800" />
            </div>
            <div className="space-y-3">
              {schedules.slice(0, 4).map((s) => (
                <div
                  key={s.id}
                  className="flex items-start gap-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0"
                >
                  <div className="px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-center shrink-0 min-w-[54px]">
                    <p className="text-[10px] font-bold text-emerald-800 uppercase">
                      {s.tanggal.slice(5, 7)}/{s.tanggal.slice(2, 4)}
                    </p>
                    <p className="text-sm font-extrabold text-brand-950 leading-tight">
                      {s.tanggal.slice(8, 10)}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 leading-snug">
                      {s.kegiatan}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {s.jam} WITA • {s.lokasi}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Readiness Strip */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700" />
            <h3 className="text-sm font-bold text-slate-900">
              Status Kesiapan Armada Utama & Pemadam
            </h3>
          </div>
          <button
            onClick={() => setActiveTab('peralatan')}
            className="text-xs font-bold text-emerald-700 hover:underline self-start sm:self-auto"
          >
            Kelola Peralatan & APD →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {equipment.slice(0, 4).map((eq) => (
            <div
              key={eq.id}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-brand-900 text-white">
                  {eq.kode}
                </span>
                <StatusBadge status={eq.status} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 line-clamp-1">
                  {eq.nama}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{eq.lokasi}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
