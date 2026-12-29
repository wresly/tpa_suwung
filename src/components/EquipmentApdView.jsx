import React, { useState } from 'react';
import {
  Wrench,
  HardHat,
  ClipboardCheck,
  History,
  MapPin,
  Calendar,
  Edit3,
  AlertTriangle,
  Plus,
} from 'lucide-react';
import { useK3L } from '../context/K3LContext';
import { StatusBadge } from './ui/Badges';
import { Modal } from './ui/Modal';

export function EquipmentApdView() {
  const { equipment, apd, addEquipmentInspection, updateApdItem } = useK3L();
  const [subTab, setSubTab] = useState('peralatan'); // 'peralatan' | 'apd'

  // Inspection modal
  const [inspectModalOpen, setInspectModalOpen] = useState(false);
  const [selectedEqId, setSelectedEqId] = useState(equipment[0]?.id || '');
  const [insStatus, setInsStatus] = useState('Layak');
  const [insPetugas, setInsPetugas] = useState('');
  const [insTanggal, setInsTanggal] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [insCatatan, setInsCatatan] = useState('');

  // History modal
  const [historyEq, setHistoryEq] = useState(null);

  // APD edit modal
  const [editingApd, setEditingApd] = useState(null);
  const [apdTersedia, setApdTersedia] = useState(0);
  const [apdRusak, setApdRusak] = useState(0);
  const [apdCatatan, setApdCatatan] = useState('');

  const openInspectionFor = (eqId) => {
    const target = equipment.find((e) => e.id === eqId) || equipment[0];
    if (!target) return;
    setSelectedEqId(target.id);
    setInsStatus(target.status);
    setInsPetugas('');
    setInsTanggal(new Date().toISOString().slice(0, 10));
    setInsCatatan('');
    setInspectModalOpen(true);
  };

  const handleSaveInspection = (e) => {
    e.preventDefault();
    if (!selectedEqId || !insPetugas.trim() || !insCatatan.trim()) return;
    addEquipmentInspection(selectedEqId, {
      status: insStatus,
      petugas: insPetugas.trim(),
      tanggal: insTanggal,
      catatan: insCatatan.trim(),
    });
    setInspectModalOpen(false);
  };

  const openEditApd = (item) => {
    setEditingApd(item);
    setApdTersedia(item.stokTersedia);
    setApdRusak(item.stokRusak);
    setApdCatatan(item.catatan);
  };

  const handleSaveApd = (e) => {
    e.preventDefault();
    if (!editingApd) return;
    updateApdItem(editingApd.id, {
      stokTersedia: Math.max(0, Number(apdTersedia) || 0),
      stokRusak: Math.max(0, Number(apdRusak) || 0),
      catatan: apdCatatan.trim(),
    });
    setEditingApd(null);
  };

  const layakCount = equipment.filter((e) => e.status === 'Layak').length;
  const needRestockCount = apd.filter((a) => a.kondisi === 'Perlu Restock').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Manajemen Peralatan & APD
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pantau status kelayakan armada tangki air, alat berat, perlengkapan pemadam, serta stok APD petugas TPA.
          </p>
        </div>

        {subTab === 'peralatan' && (
          <button
            onClick={() => openInspectionFor(equipment[0]?.id)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-900 hover:bg-brand-800 text-white text-sm font-bold shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            Catat Pemeriksaan Baru
          </button>
        )}
      </div>

      {/* Sub Tabs */}
      <div className="inline-flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
        <button
          onClick={() => setSubTab('peralatan')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            subTab === 'peralatan'
              ? 'bg-brand-900 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Wrench className="w-4 h-4" />
          Peralatan ({layakCount}/{equipment.length} Layak)
        </button>
        <button
          onClick={() => setSubTab('apd')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            subTab === 'apd'
              ? 'bg-brand-900 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <HardHat className="w-4 h-4" />
          APD Petugas
          {needRestockCount > 0 && (
            <span className="px-1.5 py-0.5 text-[11px] rounded-full bg-amber-500 text-white">
              {needRestockCount}
            </span>
          )}
        </button>
      </div>

      {/* Tab Peralatan */}
      {subTab === 'peralatan' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {equipment.map((eq) => (
            <div
              key={eq.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-brand-950 text-emerald-200">
                      {eq.kode}
                    </span>
                    <span className="ml-2 text-xs font-semibold text-slate-500">
                      {eq.jenis}
                    </span>
                  </div>
                  <StatusBadge status={eq.status} />
                </div>

                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {eq.nama}
                </h3>

                <div className="flex flex-col gap-1.5 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                    Lokasi: <strong className="text-slate-800">{eq.lokasi}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Inspeksi terakhir: <strong>{eq.lastInspection}</strong>
                  </span>
                </div>

                {eq.riwayatInspeksi[0] && (
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 text-xs text-slate-700">
                    <p className="font-semibold text-slate-900 mb-0.5">
                      Catatan Terakhir ({eq.riwayatInspeksi[0].petugas}):
                    </p>
                    <p className="line-clamp-2">{eq.riwayatInspeksi[0].catatan}</p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => openInspectionFor(eq.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors"
                >
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  Periksa
                </button>
                <button
                  onClick={() => setHistoryEq(eq)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                >
                  <History className="w-3.5 h-3.5" />
                  Riwayat ({eq.riwayatInspeksi.length})
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab APD */}
      {subTab === 'apd' && (
        <div className="space-y-4">
          {needRestockCount > 0 && (
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">
                  Perhatian: {needRestockCount} jenis APD berada di bawah batas stok minimum.
                </p>
                <p className="text-xs text-amber-800 mt-0.5">
                  Segera ajukan pengadaan ulang agar seluruh petugas lapangan tetap terlindungi saat bertugas.
                </p>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3.5">Jenis APD</th>
                    <th className="px-4 py-3.5">Stok Tersedia</th>
                    <th className="px-4 py-3.5 hidden sm:table-cell">Rusak / Ditarik</th>
                    <th className="px-4 py-3.5 hidden md:table-cell">Batas Minimum</th>
                    <th className="px-4 py-3.5">Kondisi</th>
                    <th className="px-4 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {apd.map((item) => {
                    const pct = Math.min(
                      100,
                      Math.round((item.stokTersedia / Math.max(1, item.minimum)) * 100)
                    );
                    const low = item.stokTersedia < item.minimum;
                    return (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-4">
                          <p className="font-bold text-slate-900">{item.nama}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{item.kategori}</p>
                          <p className="text-[11px] text-slate-500 mt-1 italic">
                            {item.catatan}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p
                            className={`text-base font-extrabold ${
                              low ? 'text-amber-700' : 'text-emerald-800'
                            }`}
                          >
                            {item.stokTersedia}
                          </p>
                          <div className="w-20 h-1.5 rounded-full bg-slate-200 overflow-hidden mt-1">
                            <div
                              className={`h-full rounded-full ${
                                low ? 'bg-amber-500' : 'bg-emerald-600'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-4 hidden sm:table-cell text-slate-700 font-semibold">
                          {item.stokRusak}
                        </td>
                        <td className="px-4 py-4 hidden md:table-cell text-slate-500 font-medium">
                          {item.minimum}
                        </td>
                        <td className="px-4 py-4">
                          <StatusBadge status={item.kondisi} />
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button
                            onClick={() => openEditApd(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-900 hover:text-white text-slate-700 text-xs font-bold transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            Ubah Stok
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Catat Pemeriksaan Baru */}
      <Modal
        isOpen={inspectModalOpen}
        onClose={() => setInspectModalOpen(false)}
        title="Catat Pemeriksaan Baru"
        subtitle="Tambahkan hasil inspeksi alat untuk memperbarui status kelayakan."
      >
        <form onSubmit={handleSaveInspection} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Pilih Peralatan / Armada
            </label>
            <select
              value={selectedEqId}
              onChange={(e) => setSelectedEqId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {equipment.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {eq.kode} — {eq.nama}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Status Kelayakan
              </label>
              <select
                value={insStatus}
                onChange={(e) => setInsStatus(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="Layak">Layak</option>
                <option value="Perlu Perbaikan">Perlu Perbaikan</option>
                <option value="Tidak Layak">Tidak Layak</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Tanggal Pemeriksaan
              </label>
              <input
                type="date"
                required
                value={insTanggal}
                onChange={(e) => setInsTanggal(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Nama Petugas Pemeriksa *
            </label>
            <input
              type="text"
              required
              value={insPetugas}
              onChange={(e) => setInsPetugas(e.target.value)}
              placeholder="Contoh: Agus Pranata"
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Catatan Hasil Pemeriksaan *
            </label>
            <textarea
              rows={3}
              required
              value={insCatatan}
              onChange={(e) => setInsCatatan(e.target.value)}
              placeholder="Tuliskan kondisi mesin, tekanan pompa, selang, rem, lampu rotary, atau komponen yang perlu diganti..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setInspectModalOpen(false)}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-sm font-bold bg-emerald-700 hover:bg-emerald-800 text-white"
            >
              Simpan Pemeriksaan
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal: Riwayat Inspeksi */}
      <Modal
        isOpen={Boolean(historyEq)}
        onClose={() => setHistoryEq(null)}
        title={historyEq ? `Riwayat Inspeksi — ${historyEq.kode}` : ''}
        subtitle={historyEq?.nama}
      >
        {historyEq && (
          <div className="space-y-3">
            {historyEq.riwayatInspeksi.map((ins) => (
              <div
                key={ins.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800">
                    {ins.tanggal} • {ins.petugas}
                  </span>
                  <StatusBadge status={ins.status} />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{ins.catatan}</p>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Modal: Update APD */}
      <Modal
        isOpen={Boolean(editingApd)}
        onClose={() => setEditingApd(null)}
        title={editingApd ? `Perbarui Stok APD` : ''}
        subtitle={editingApd?.nama}
      >
        {editingApd && (
          <form onSubmit={handleSaveApd} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Stok Tersedia
                </label>
                <input
                  type="number"
                  min={0}
                  value={apdTersedia}
                  onChange={(e) => setApdTersedia(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Stok Rusak / Ditarik
                </label>
                <input
                  type="number"
                  min={0}
                  value={apdRusak}
                  onChange={(e) => setApdRusak(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Catatan Kondisi / Pengadaan
              </label>
              <textarea
                rows={3}
                value={apdCatatan}
                onChange={(e) => setApdCatatan(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <p className="text-[11px] text-slate-500">
              Batas minimum: <strong>{editingApd.minimum}</strong>. Status akan otomatis
              berubah menjadi <em>Perlu Restock</em> bila di bawah batas minimum.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingApd(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-sm font-bold bg-emerald-700 hover:bg-emerald-800 text-white"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
