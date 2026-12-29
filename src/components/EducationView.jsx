import React, { useState } from 'react';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  Plus,
  GraduationCap,
  Calendar,
  MapPin,
  Users,
  Lock,
} from 'lucide-react';
import { educationMaterials } from '../data/mockData';
import { useK3L } from '../context/K3LContext';
import { StatusBadge } from './ui/Badges';
import { Modal } from './ui/Modal';

export function EducationView() {
  const { role, trainings, addTraining } = useK3L();
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add training form state
  const [judul, setJudul] = useState('');
  const [tanggal, setTanggal] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [instruktur, setInstruktur] = useState('');
  const [peserta, setPeserta] = useState('');
  const [lokasi, setLokasi] = useState('Ruang Rapat UPTD Suwung');
  const [status, setStatus] = useState('Terjadwal');

  const handleAddTraining = (e) => {
    e.preventDefault();
    if (!judul.trim() || !instruktur.trim() || !peserta.trim()) return;
    addTraining({
      judul: judul.trim(),
      tanggal,
      instruktur: instruktur.trim(),
      peserta: peserta.trim(),
      lokasi: lokasi.trim(),
      status,
    });
    setJudul('');
    setInstruktur('');
    setPeserta('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          Modul Edukasi & Pelatihan K3L
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Katalog materi keselamatan kerja yang dapat dipelajari kapan saja serta rekam jejak pelatihan dan simulasi petugas.
        </p>
      </div>

      {/* Education Materials Catalog */}
      <section className="space-y-3">
        <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-700" />
          Katalog Materi K3L
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {educationMaterials.map((mat) => (
            <button
              key={mat.id}
              onClick={() => setSelectedMaterial(mat)}
              className="text-left bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-emerald-400 transition-all flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {mat.kategori}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                    <Clock className="w-3 h-3" />
                    {mat.durasi}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 group-hover:text-brand-800 transition-colors leading-snug">
                  {mat.judul}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {mat.ringkasan}
                </p>
              </div>
              <span className="text-xs font-bold text-emerald-700 group-hover:translate-x-0.5 transition-transform inline-block">
                Baca Materi Lengkap →
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Training Records Table */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-brand-900" />
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Riwayat & Jadwal Pelatihan Petugas
              </h2>
              <p className="text-xs text-slate-500">
                Catatan simulasi tanggap darurat dan briefing keselamatan UPTD TPA Suwung
              </p>
            </div>
          </div>

          {role === 'pengawas' ? (
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-brand-900 hover:bg-brand-800 text-white text-xs font-bold transition-colors"
            >
              <Plus className="w-4 h-4" />
              Tambah Catatan Pelatihan
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-500 text-xs font-semibold">
              <Lock className="w-3.5 h-3.5" />
              Tambah catatan khusus Pengawas
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3.5">Kegiatan Pelatihan</th>
                <th className="px-4 py-3.5">Tanggal & Lokasi</th>
                <th className="px-4 py-3.5 hidden md:table-cell">Instruktur & Peserta</th>
                <th className="px-4 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {trainings.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <span className="font-mono text-[11px] font-bold text-slate-400">
                      {t.id}
                    </span>
                    <p className="font-bold text-slate-900">{t.judul}</p>
                    <p className="text-xs text-slate-500 md:hidden mt-0.5">
                      {t.instruktur} • {t.peserta}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                      {t.tanggal}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {t.lokasi}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <p className="text-xs font-semibold text-slate-800">{t.instruktur}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {t.peserta}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <StatusBadge status={t.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Material Detail Modal */}
      <Modal
        isOpen={Boolean(selectedMaterial)}
        onClose={() => setSelectedMaterial(null)}
        title={selectedMaterial?.judul || ''}
        subtitle={
          selectedMaterial
            ? `${selectedMaterial.kategori} • ${selectedMaterial.durasi}`
            : ''
        }
        maxWidth="max-w-xl"
      >
        {selectedMaterial && (
          <div className="space-y-4">
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              {selectedMaterial.konten}
            </p>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-900 mb-2.5">
                Poin Penting Wajib Diingat
              </h4>
              <ul className="space-y-2">
                {selectedMaterial.poinPenting.map((p, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedMaterial(null)}
                className="px-4 py-2 rounded-xl bg-brand-900 hover:bg-brand-800 text-white text-sm font-bold"
              >
                Tutup Materi
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Training Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Tambah Catatan Pelatihan K3L"
        subtitle="Pelatihan berstatus Terjadwal akan otomatis masuk ke jadwal Dashboard."
      >
        <form onSubmit={handleAddTraining} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Judul Pelatihan / Simulasi *
            </label>
            <input
              type="text"
              required
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="Contoh: Briefing Kesiapsiagaan Angin Kencang"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tanggal *
              </label>
              <input
                type="date"
                required
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="Terjadwal">Terjadwal</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Instruktur / Penyelenggara *
            </label>
            <input
              type="text"
              required
              value={instruktur}
              onChange={(e) => setInstruktur(e.target.value)}
              placeholder="Contoh: Tim K3L UPTD & BPBD Bali"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Peserta *
            </label>
            <input
              type="text"
              required
              value={peserta}
              onChange={(e) => setPeserta(e.target.value)}
              placeholder="Contoh: 20 Petugas Shift Pagi"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Lokasi Pelaksanaan
            </label>
            <input
              type="text"
              value={lokasi}
              onChange={(e) => setLokasi(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-sm font-bold bg-emerald-700 hover:bg-emerald-800 text-white"
            >
              Simpan Catatan
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
