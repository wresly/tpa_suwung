import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  initialReports,
  initialHazards,
  initialEquipment,
  initialApd,
  initialTrainings,
  initialSchedules,
  initialNotifications,
} from '../data/mockData';

const STORAGE_KEY = 'k3l_tpa_suwung_state_v1';

const K3LContext = createContext(null);

const getDefaultState = () => ({
  reports: initialReports,
  hazards: initialHazards,
  equipment: initialEquipment,
  apd: initialApd,
  trainings: initialTrainings,
  schedules: initialSchedules,
  notifications: initialNotifications,
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return {
      ...getDefaultState(),
      ...parsed,
    };
  } catch {
    return getDefaultState();
  }
}

export function K3LProvider({ children }) {
  const [role, setRole] = useState('pengawas'); // 'pengawas' | 'petugas'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [reportPrefill, setReportPrefill] = useState(null);
  const [toast, setToast] = useState(null);
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('Gagal menyimpan ke localStorage (mungkin ukuran foto terlalu besar):', err);
    }
  }, [state]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3200 ? null : prev));
    }, 3500);
  }, []);

  const addReport = useCallback(
    (newReport) => {
      const id = `LAP-2026-${String(state.reports.length + 1).padStart(3, '0')}`;
      const isEmergency =
        newReport.kategori === 'Kebakaran' || newReport.kategori === 'Titik Panas';
      const nowIso = new Date().toISOString().slice(0, 16);

      const reportObj = {
        id,
        ...newReport,
        prioritas: isEmergency
          ? 'Darurat'
          : newReport.kategori === 'Kecelakaan Kerja'
          ? 'Tinggi'
          : 'Sedang',
        status: 'Menunggu',
        penangan: '',
        hasilPenanganan: '',
        updatedAt: nowIso,
      };

      const notifObj = {
        id: `NOT-${Date.now()}`,
        judul: isEmergency
          ? `DARURAT: ${newReport.kategori} Dilaporkan`
          : `Laporan Baru: ${newReport.kategori}`,
        pesan: `${id} di ${newReport.lokasi} oleh ${newReport.pelapor}.`,
        waktu: 'Baru saja',
        tipe: isEmergency ? 'darurat' : 'info',
        dibaca: false,
      };

      setState((prev) => ({
        ...prev,
        reports: [reportObj, ...prev.reports],
        notifications: [notifObj, ...prev.notifications],
      }));

      showToast(
        isEmergency
          ? `Laporan darurat ${id} terkirim! Pengawas telah dinotifikasi.`
          : `Laporan ${id} berhasil dikirim.`,
        isEmergency ? 'error' : 'success'
      );
      return reportObj;
    },
    [state.reports.length, showToast]
  );

  const updateReportStatus = useCallback(
    (reportId, { status, penangan, hasilPenanganan }) => {
      const nowIso = new Date().toISOString().slice(0, 16);
      setState((prev) => ({
        ...prev,
        reports: prev.reports.map((r) =>
          r.id === reportId
            ? {
                ...r,
                status,
                penangan: penangan || r.penangan || 'Pengawas K3L',
                hasilPenanganan:
                  hasilPenanganan !== undefined ? hasilPenanganan : r.hasilPenanganan,
                updatedAt: nowIso,
              }
            : r
        ),
        notifications: [
          {
            id: `NOT-${Date.now()}`,
            judul: `Status Diperbarui: ${reportId}`,
            pesan: `Status berubah menjadi "${status}".`,
            waktu: 'Baru saja',
            tipe: status === 'Selesai' ? 'info' : 'jadwal',
            dibaca: false,
          },
          ...prev.notifications,
        ],
      }));
      showToast(`Status laporan ${reportId} diubah menjadi "${status}".`);
    },
    [showToast]
  );

  const addEquipmentInspection = useCallback(
    (equipmentId, { status, petugas, catatan, tanggal }) => {
      const insId = `INS-${Date.now().toString().slice(-5)}`;
      setState((prev) => ({
        ...prev,
        equipment: prev.equipment.map((eq) =>
          eq.id === equipmentId
            ? {
                ...eq,
                status,
                lastInspection: tanggal,
                riwayatInspeksi: [
                  { id: insId, tanggal, petugas, status, catatan },
                  ...eq.riwayatInspeksi,
                ],
              }
            : eq
        ),
        notifications:
          status !== 'Layak'
            ? [
                {
                  id: `NOT-${Date.now()}`,
                  judul: `Alat Perlu Perhatian`,
                  pesan: `Hasil pemeriksaan terbaru menandai unit sebagai "${status}".`,
                  waktu: 'Baru saja',
                  tipe: 'peringatan',
                  dibaca: false,
                },
                ...prev.notifications,
              ]
            : prev.notifications,
      }));
      showToast(`Pemeriksaan baru berhasil dicatat (${status}).`);
    },
    [showToast]
  );

  const updateApdItem = useCallback(
    (apdId, updates) => {
      setState((prev) => ({
        ...prev,
        apd: prev.apd.map((item) => {
          if (item.id !== apdId) return item;
          const merged = { ...item, ...updates };
          merged.kondisi =
            merged.stokTersedia < merged.minimum ? 'Perlu Restock' : 'Baik';
          return merged;
        }),
      }));
      showToast('Data stok APD berhasil diperbarui.');
    },
    [showToast]
  );

  const addTraining = useCallback(
    (training) => {
      const id = `TRN-${String(state.trainings.length + 1).padStart(2, '0')}`;
      setState((prev) => ({
        ...prev,
        trainings: [{ id, ...training }, ...prev.trainings],
        schedules:
          training.status === 'Terjadwal'
            ? [
                {
                  id: `SCH-${Date.now().toString().slice(-4)}`,
                  tanggal: training.tanggal,
                  jam: '08:30',
                  kegiatan: training.judul,
                  lokasi: training.lokasi,
                  jenis: 'Pelatihan',
                },
                ...prev.schedules,
              ]
            : prev.schedules,
        notifications: [
          {
            id: `NOT-${Date.now()}`,
            judul: `Pelatihan K3L: ${training.status}`,
            pesan: `${training.judul} (${training.tanggal}).`,
            waktu: 'Baru saja',
            tipe: 'jadwal',
            dibaca: false,
          },
          ...prev.notifications,
        ],
      }));
      showToast(`Catatan pelatihan "${training.judul}" berhasil ditambahkan.`);
    },
    [state.trainings.length, showToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, dibaca: true })),
    }));
  }, []);

  const markNotificationRead = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, dibaca: true } : n
      ),
    }));
  }, []);

  const openEmergencyReport = useCallback((prefill = null) => {
    setReportPrefill(
      prefill || { kategori: 'Kebakaran', lokasi: 'Zona Timbunan Selatan' }
    );
    setActiveTab('laporan');
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = getDefaultState();
    setState(fresh);
    localStorage.removeItem(STORAGE_KEY);
    showToast('Data demo berhasil direset ke kondisi awal.', 'info');
  }, [showToast]);

  const value = {
    role,
    setRole,
    activeTab,
    setActiveTab,
    reportPrefill,
    setReportPrefill,
    openEmergencyReport,
    toast,
    setToast,
    ...state,
    addReport,
    updateReportStatus,
    addEquipmentInspection,
    updateApdItem,
    addTraining,
    markAllNotificationsRead,
    markNotificationRead,
    resetDemoData,
  };

  return <K3LContext.Provider value={value}>{children}</K3LContext.Provider>;
}

export function useK3L() {
  const ctx = useContext(K3LContext);
  if (!ctx) throw new Error('useK3L harus digunakan di dalam K3LProvider');
  return ctx;
}
