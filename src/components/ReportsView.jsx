import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Flame,
  Camera,
  MapPin,
  Clock,
  User,
  Search,
  CheckCircle2,
  Eye,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import { useK3L } from '../context/K3LContext';
import { KATEGORI_LAPORAN, ZONA_TPA } from '../data/mockData';
import { StatusBadge, CategoryBadge, RiskBadge } from './ui/Badges';
import { Modal } from './ui/Modal';

export function ReportsView() {
  const {
    role,
    reports,
    addReport,
    updateReportStatus,
    reportPrefill,
    setReportPrefill,
  } = useK3L();

  const [showForm, setShowForm] = useState(role === 'petugas');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [search, setSearch] = useState('');

  // Form state
  const [kategori, setKategori] = useState('Titik Panas');
  const [lokasi, setLokasi] = useState(ZONA_TPA[0]);
  const [waktu, setWaktu] = useState(() => new Date().toISOString().slice(0, 16));
  const [pelapor, setPelapor] = useState('');
  const [keterangan, setKeterangan] = useState('');
  const [foto, setFoto] = useState(null);
  const [formError, setFormError] = useState('');
  const fileInputRef = useRef(null);

  // Detail & status modal
  const [selectedReport, setSelectedReport] = useState(null);
  const [editStatus, setEditStatus] = useState('Menunggu');
  const [editPenangan, setEditPenangan] = useState('');
  const [editHasil, setEditHasil] = useState('');

  useEffect(() => {
    if (reportPrefill) {
      if (reportPrefill.kategori) setKategori(reportPrefill.kategori);
      if (reportPrefill.lokasi) setLokasi(reportPrefill.lokasi);
      setWaktu(new Date().toISOString().slice(0, 16));
      setShowForm(true);
      setReportPrefill(null);
    }
  }, [reportPrefill, setReportPrefill]);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setFormError('Ukuran foto maksimal 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFoto(reader.result);
      setFormError('');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pelapor.trim() || !keterangan.trim()) {
      setFormError('Nama pelapor dan keterangan kejadian wajib diisi.');
      return;
    }
    addReport({
      kategori,
      lokasi,
      waktu,
      pelapor: pelapor.trim(),
      keterangan: keterangan.trim(),
      foto,
    });
    setPelapor('');
    setKeterangan('');
    setFoto(null);
    setFormError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (role === 'pengawas') setShowForm(false);
  };

  const openDetail = (report) => {
    setSelectedReport(report);
    setEditStatus(report.status);
    setEditPenangan(report.penangan || 'Ir. Ketut Santika (Pengawas K3L)');
    setEditHasil(report.hasilPenanganan || '');
  };

  const handleSaveStatus = (e) => {
    e.preventDefault();
    if (!selectedReport) return;
    updateReportStatus(selectedReport.id, {
      status: editStatus,
      penangan: editPenangan.trim(),
      hasilPenanganan: editHasil.trim(),
    });
    setSelectedReport(null);
  };

  const filteredReports = reports.filter((r) => {
    if (filterStatus !== 'Semua' && r.status !== filterStatus) return false;
    if (filterKategori !== 'Semua' && r.kategori !== filterKategori) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        r.id.toLowerCase().includes(q) ||
        r.lokasi.toLowerCase().includes(q) ||
        r.pelapor.toLowerCase().includes(q) ||
        r.keterangan.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const isEmergencyCat = kategori === 'Kebakaran' || kategori === 'Titik Panas';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Pelaporan Insiden & Kondisi Berbahaya
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {role === 'pengawas'
              ? 'Kelola laporan masuk dari lapangan, ubah status tindak lanjut, dan catat hasil penanganan.'
              : 'Kirim laporan cepat apabila menemukan kebakaran, titik panas, kerusakan alat, atau kondisi berbahaya.'}
          </p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors ${
            showForm
              ? 'bg-slate-200 hover:bg-slate-300 text-slate-800'
              : 'bg-brand-900 hover:bg-brand-800 text-white'
          }`}
        >
          <Plus className={`w-4 h-4 transition-transform ${showForm ? 'rotate-45' : ''}`} />
          {showForm ? 'Tutup Form Laporan' : 'Buat Laporan Baru'}
        </button>
      </div>

      {/* Report Input Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className={`bg-white rounded-2xl border-2 shadow-sm overflow-hidden ${
            isEmergencyCat ? 'border-red-300' : 'border-emerald-200'
          }`}
        >
          <div
            className={`px-5 py-3.5 border-b flex items-center justify-between ${
              isEmergencyCat
                ? 'bg-red-50 border-red-200 text-red-900'
                : 'bg-emerald-50 border-emerald-200 text-brand-950'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {isEmergencyCat ? (
                <Flame className="w-5 h-5 text-red-600" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-emerald-700" />
              )}
              <div>
                <h2 className="text-sm font-extrabold">
                  Formulir Laporan K3L Lapangan
                </h2>
                <p className="text-xs opacity-80">
                  {isEmergencyCat
                    ? 'Kategori prioritas darurat — notifikasi otomatis akan dikirim ke Pengawas.'
                    : 'Lengkapi informasi kejadian dengan jelas untuk mempercepat tindak lanjut.'}
                </p>
              </div>
            </div>
            {isEmergencyCat && <RiskBadge level="Darurat" />}
          </div>

          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Kategori */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Kategori Laporan *
              </label>
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                {KATEGORI_LAPORAN.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>

            {/* Lokasi */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Lokasi / Zona TPA *
              </label>
              <select
                value={lokasi}
                onChange={(e) => setLokasi(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                {ZONA_TPA.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
            </div>

            {/* Waktu */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Waktu Kejadian *
              </label>
              <input
                type="datetime-local"
                value={waktu}
                onChange={(e) => setWaktu(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            {/* Pelapor */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Nama Pelapor / Petugas *
              </label>
              <input
                type="text"
                value={pelapor}
                onChange={(e) => setPelapor(e.target.value)}
                placeholder="Contoh: I Wayan Sudarma"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            {/* Keterangan */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Keterangan Kondisi / Kejadian *
              </label>
              <textarea
                rows={3}
                value={keterangan}
                onChange={(e) => setKeterangan(e.target.value)}
                placeholder="Jelaskan kondisi di lokasi, perkiraan luas area terdampak, arah asap, atau kebutuhan alat segera..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            {/* Photo Upload Preview */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Unggah Foto Bukti Lapangan (Opsional)
              </label>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-400 bg-slate-50 hover:bg-slate-100 cursor-pointer text-sm font-semibold text-slate-700 transition-colors">
                  <Camera className="w-4 h-4 text-emerald-700" />
                  <span>{foto ? 'Ganti Foto' : 'Pilih Foto / Ambil Kamera'}</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>
                {foto && (
                  <div className="relative inline-flex items-center gap-3 p-2 rounded-xl border border-slate-200 bg-slate-50">
                    <img
                      src={foto}
                      alt="Preview laporan"
                      className="w-20 h-16 object-cover rounded-lg border border-slate-200"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setFoto(null);
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                      title="Hapus foto"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
                {!foto && (
                  <span className="text-xs text-slate-500">
                    Format JPG/PNG, maks. 4 MB (disimpan lokal untuk demo).
                  </span>
                )}
              </div>
            </div>

            {formError && (
              <div className="md:col-span-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                {formError}
              </div>
            )}

            <div className="md:col-span-2 flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="submit"
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold text-white shadow-sm transition-colors ${
                  isEmergencyCat
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-emerald-700 hover:bg-emerald-800'
                }`}
              >
                {isEmergencyCat ? (
                  <Flame className="w-4 h-4" />
                ) : (
                  <CheckCircle2 className="w-4 h-4" />
                )}
                {isEmergencyCat ? 'Kirim Laporan Darurat' : 'Kirim Laporan'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari ID laporan, zona, pelapor, atau kata kunci..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
        <select
          value={filterKategori}
          onChange={(e) => setFilterKategori(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
        >
          <option value="Semua">Semua Kategori</option>
          {KATEGORI_LAPORAN.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
        >
          <option value="Semua">Semua Status</option>
          <option value="Menunggu">Menunggu</option>
          <option value="Ditindaklanjuti">Ditindaklanjuti</option>
          <option value="Selesai">Selesai</option>
        </select>
      </div>

      {/* Reports List */}
      <div className="space-y-3">
        {filteredReports.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
            Tidak ada laporan yang sesuai dengan filter.
          </div>
        ) : (
          filteredReports.map((r) => (
            <div
              key={r.id}
              className={`bg-white rounded-2xl border p-4 sm:p-5 shadow-sm transition-all hover:shadow-md ${
                (r.kategori === 'Kebakaran' || r.kategori === 'Titik Panas') &&
                r.status !== 'Selesai'
                  ? 'border-l-4 border-l-red-600 border-red-200'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-extrabold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                      {r.id}
                    </span>
                    <CategoryBadge kategori={r.kategori} />
                    <StatusBadge status={r.status} />
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {r.keterangan}
                  </p>
                  <div className="flex items-center gap-4 flex-wrap text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                      <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                      {r.lokasi}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {r.pelapor}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {r.waktu?.replace('T', ' ')}
                    </span>
                  </div>
                  {r.hasilPenanganan && (
                    <div className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl px-3 py-2 mt-2">
                      <strong>Tindak Lanjut ({r.penangan || 'Pengawas'}):</strong>{' '}
                      {r.hasilPenanganan}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {r.foto && (
                    <img
                      src={r.foto}
                      alt={`Foto ${r.id}`}
                      className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                    />
                  )}
                  <button
                    onClick={() => openDetail(r)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                      role === 'pengawas'
                        ? 'bg-brand-900 hover:bg-brand-800 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {role === 'pengawas' ? 'Detail & Tindak Lanjut' : 'Lihat Detail'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Report Detail / Action Modal */}
      <Modal
        isOpen={Boolean(selectedReport)}
        onClose={() => setSelectedReport(null)}
        title={selectedReport ? `Detail Laporan ${selectedReport.id}` : ''}
        subtitle={selectedReport ? `${selectedReport.kategori} • ${selectedReport.lokasi}` : ''}
        maxWidth="max-w-xl"
      >
        {selectedReport && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <CategoryBadge kategori={selectedReport.kategori} />
              <StatusBadge status={selectedReport.status} />
              <RiskBadge level={selectedReport.prioritas || 'Sedang'} />
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-sm text-slate-800 space-y-2">
              <p>{selectedReport.keterangan}</p>
              <div className="text-xs text-slate-500 pt-2 border-t border-slate-200 flex flex-wrap gap-4">
                <span>Pelapor: <strong>{selectedReport.pelapor}</strong></span>
                <span>Waktu: <strong>{selectedReport.waktu?.replace('T', ' ')}</strong></span>
              </div>
            </div>

            {selectedReport.foto && (
              <div>
                <p className="text-xs font-bold text-slate-600 mb-1.5">Foto Bukti Lapangan</p>
                <img
                  src={selectedReport.foto}
                  alt="Bukti laporan"
                  className="w-full max-h-64 object-contain rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
            )}

            {role === 'pengawas' ? (
              <form onSubmit={handleSaveStatus} className="space-y-3 pt-3 border-t border-slate-200">
                <h4 className="text-sm font-bold text-brand-950">
                  Perbarui Status & Hasil Penanganan (Pengawas)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Status Tindak Lanjut
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    >
                      <option value="Menunggu">Menunggu</option>
                      <option value="Ditindaklanjuti">Ditindaklanjuti</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Petugas / Tim Penangan
                    </label>
                    <input
                      type="text"
                      value={editPenangan}
                      onChange={(e) => setEditPenangan(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Catatan Hasil Penanganan
                  </label>
                  <textarea
                    rows={3}
                    value={editHasil}
                    onChange={(e) => setEditHasil(e.target.value)}
                    placeholder="Contoh: Penyiraman dilakukan oleh MTA-01 selama 40 menit hingga asap mereda dan suhu permukaan aman."
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedReport(null)}
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            ) : (
              <div className="pt-3 border-t border-slate-200">
                <p className="text-xs text-slate-500">
                  Catatan: Perubahan status laporan hanya dapat dilakukan melalui mode{' '}
                  <strong>Pengawas</strong> (gunakan Role Switcher di bagian atas).
                </p>
                {selectedReport.hasilPenanganan && (
                  <div className="mt-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                    <strong>Hasil Penanganan:</strong> {selectedReport.hasilPenanganan}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
