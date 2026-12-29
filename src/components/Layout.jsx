import React, { useState, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  FileWarning,
  ShieldAlert,
  Wrench,
  BookOpenCheck,
  GraduationCap,
  Bell,
  Flame,
  HardHat,
  UserCheck,
  RotateCcw,
  CheckCheck,
  AlertTriangle,
  CalendarClock,
  Info,
  X,
} from 'lucide-react';
import { useK3L } from '../context/K3LContext';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard K3L', short: 'Beranda', icon: LayoutDashboard },
  { id: 'laporan', label: 'Laporan Insiden', short: 'Lapor', icon: FileWarning },
  { id: 'bahaya', label: 'Monitoring Risiko', short: 'Risiko', icon: ShieldAlert },
  { id: 'peralatan', label: 'Peralatan & APD', short: 'Alat', icon: Wrench },
  { id: 'sop', label: 'SOP Tanggap Darurat', short: 'SOP', icon: BookOpenCheck },
  { id: 'edukasi', label: 'Edukasi & Pelatihan', short: 'Edukasi', icon: GraduationCap },
];

export function Layout({ children }) {
  const {
    role,
    setRole,
    activeTab,
    setActiveTab,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    openEmergencyReport,
    resetDemoData,
    toast,
    setToast,
    reports,
  } = useK3L();

  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.dibaca).length;
  const activeEmergencyCount = reports.filter(
    (r) =>
      (r.kategori === 'Kebakaran' || r.kategori === 'Titik Panas') &&
      r.status !== 'Selesai'
  ).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const notifIcon = (tipe) => {
    if (tipe === 'darurat') return <Flame className="w-4 h-4 text-red-600 shrink-0" />;
    if (tipe === 'peringatan') return <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />;
    if (tipe === 'jadwal') return <CalendarClock className="w-4 h-4 text-emerald-700 shrink-0" />;
    return <Info className="w-4 h-4 text-slate-600 shrink-0" />;
  };

  return (
    <div className="min-h-screen flex bg-slate-100 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-brand-950 text-white border-r border-brand-900 z-30">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-brand-900/80">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-inner shrink-0">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm font-extrabold tracking-tight leading-tight text-white">
              K3L TPA Suwung
            </h1>
            <p className="text-[11px] text-emerald-200/80 truncate">
              Sarbagita • DKLH Prov. Bali
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-emerald-100/80 hover:bg-brand-900 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3 truncate">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === 'laporan' && activeEmergencyCount > 0 && (
                  <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-red-600 text-white">
                    {activeEmergencyCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-brand-900/80 space-y-2.5">
          <button
            onClick={() => openEmergencyReport({ kategori: 'Kebakaran', lokasi: 'Zona Timbunan Selatan' })}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold shadow-md transition-colors animate-emergency-pulse"
          >
            <Flame className="w-4 h-4" />
            Lapor Darurat
          </button>

          <button
            onClick={resetDemoData}
            className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-emerald-200/75 hover:text-white hover:bg-brand-900 transition-colors"
            title="Kembalikan seluruh data ke kondisi awal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Data Demo
          </button>

          <div className="px-2 pt-1 text-[10px] leading-relaxed text-emerald-200/60">
            UPTD Pengelolaan Sampah<br />
            Dinas Kehutanan & LH Prov. Bali
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="flex items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 h-16">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="lg:hidden w-9 h-9 rounded-lg bg-brand-900 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5 text-emerald-300" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold text-brand-950 truncate leading-tight">
                  Sistem Informasi K3L – TPA Regional Sarbagita Suwung
                </p>
                <p className="hidden sm:block text-[11px] text-slate-500 truncate">
                  UPTD Pengelolaan Sampah • Dinas Kehutanan dan Lingkungan Hidup Provinsi Bali
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Role Switcher */}
              <div
                className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200"
                role="group"
                aria-label="Pilih Peran Pengguna"
              >
                <button
                  onClick={() => setRole('pengawas')}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    role === 'pengawas'
                      ? 'bg-brand-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Pengawas</span>
                  <span className="sm:hidden">Pgw</span>
                </button>
                <button
                  onClick={() => setRole('petugas')}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    role === 'petugas'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <HardHat className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Petugas Lapangan</span>
                  <span className="sm:hidden">Ptg</span>
                </button>
              </div>

              {/* Notifications Dropdown */}
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => setNotifOpen((v) => !v)}
                  className="relative p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors"
                  aria-label="Notifikasi"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-red-600 text-white text-[10px] font-bold">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="fixed sm:absolute right-3 sm:right-0 left-3 sm:left-auto top-[68px] sm:top-auto sm:mt-2 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-40">
                    <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          Notifikasi & Pengingat
                        </h4>
                        <p className="text-[11px] text-slate-500">
                          {unreadCount} belum dibaca
                        </p>
                      </div>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllNotificationsRead}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900"
                        >
                          <CheckCheck className="w-3.5 h-3.5" />
                          Tandai semua
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                      {notifications.map((n) => (
                        <button
                          key={n.id}
                          onClick={() => {
                            markNotificationRead(n.id);
                            if (n.tipe === 'darurat') {
                              setActiveTab('laporan');
                              setNotifOpen(false);
                            }
                          }}
                          className={`w-full text-left flex items-start gap-3 px-4 py-3 hover:bg-slate-50 transition-colors ${
                            !n.dibaca ? 'bg-emerald-50/40' : 'bg-white'
                          }`}
                        >
                          <div className="mt-0.5">{notifIcon(n.tipe)}</div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p
                                className={`text-xs font-bold truncate ${
                                  n.tipe === 'darurat'
                                    ? 'text-red-700'
                                    : 'text-slate-900'
                                }`}
                              >
                                {n.judul}
                              </p>
                              {!n.dibaca && (
                                <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                              {n.pesan}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-1">{n.waktu}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Role Context Strip */}
          <div
            className={`px-4 sm:px-6 py-1.5 text-[11px] sm:text-xs font-medium flex items-center justify-between border-t ${
              role === 'pengawas'
                ? 'bg-brand-950/5 border-emerald-200/70 text-brand-900'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  role === 'pengawas' ? 'bg-brand-800' : 'bg-emerald-500'
                }`}
              />
              Mode Aktif:{' '}
              <strong>
                {role === 'pengawas'
                  ? 'Pengawas K3L (Akses penuh tindak lanjut, inspeksi & pelatihan)'
                  : 'Petugas Lapangan (Akses cepat pelaporan, risiko, APD & SOP)'}
              </strong>
            </span>
            <span className="hidden md:inline text-slate-500">
              Data tersimpan otomatis di browser (localStorage)
            </span>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6 pb-28 lg:pb-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 shadow-[0_-4px_12px_rgba(15,23,42,0.08)] pb-safe"
        aria-label="Navigasi Mobile"
      >
        <div className="grid grid-cols-5 items-end h-16 px-1">
          {[NAV_ITEMS[0], NAV_ITEMS[2]].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 h-full text-[11px] font-semibold transition-colors ${
                  active ? 'text-brand-800' : 'text-slate-500'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.short}</span>
              </button>
            );
          })}

          {/* Center Quick Emergency Button */}
          <div className="flex flex-col items-center justify-end pb-1.5 relative">
            <button
              onClick={() =>
                openEmergencyReport({
                  kategori: 'Kebakaran',
                  lokasi: 'Zona Timbunan Selatan',
                })
              }
              className="-mt-6 w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg border-4 border-white flex items-center justify-center animate-emergency-pulse"
              aria-label="Lapor Darurat"
            >
              <Flame className="w-6 h-6" />
            </button>
            <span className="text-[10px] font-extrabold text-red-700 mt-0.5 leading-none">
              Darurat
            </span>
          </div>

          {[NAV_ITEMS[3], NAV_ITEMS[4]].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 h-full text-[11px] font-semibold transition-colors ${
                  active ? 'text-brand-800' : 'text-slate-500'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.short}</span>
              </button>
            );
          })}
        </div>
        {/* Secondary tiny strip for Edukasi & Laporan list on mobile */}
        <div className="flex items-center justify-around bg-slate-50 border-t border-slate-100 py-1 px-2 text-[11px]">
          <button
            onClick={() => setActiveTab('laporan')}
            className={`px-3 py-0.5 rounded-full font-semibold ${
              activeTab === 'laporan'
                ? 'bg-brand-900 text-white'
                : 'text-slate-600'
            }`}
          >
            Daftar Laporan ({reports.length})
          </button>
          <button
            onClick={() => setActiveTab('edukasi')}
            className={`px-3 py-0.5 rounded-full font-semibold ${
              activeTab === 'edukasi'
                ? 'bg-brand-900 text-white'
                : 'text-slate-600'
            }`}
          >
            Edukasi & Pelatihan
          </button>
        </div>
      </nav>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-4 left-4 sm:left-auto sm:w-96 z-50">
          <div
            className={`flex items-start gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-red-700 text-white border-red-800'
                : toast.type === 'info'
                ? 'bg-slate-900 text-white border-slate-800'
                : 'bg-emerald-800 text-white border-emerald-900'
            }`}
          >
            <div className="flex-1">{toast.message}</div>
            <button
              onClick={() => setToast(null)}
              className="opacity-80 hover:opacity-100"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
