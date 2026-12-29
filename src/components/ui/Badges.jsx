import React from 'react';
import {
  AlertTriangle,
  Flame,
  CheckCircle2,
  Clock,
  Wrench,
  ShieldAlert,
  Activity,
} from 'lucide-react';

export function StatusBadge({ status }) {
  const styles = {
    Menunggu: 'bg-red-50 text-red-700 border-red-200',
    Ditindaklanjuti: 'bg-amber-50 text-amber-800 border-amber-200',
    Selesai: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Layak: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Perlu Perbaikan': 'bg-amber-50 text-amber-800 border-amber-200',
    'Tidak Layak': 'bg-red-50 text-red-700 border-red-200',
    Baik: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Perlu Restock': 'bg-amber-50 text-amber-800 border-amber-200',
    Terjadwal: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  const icons = {
    Menunggu: <Clock className="w-3 h-3" />,
    Ditindaklanjuti: <Activity className="w-3 h-3" />,
    Selesai: <CheckCircle2 className="w-3 h-3" />,
    Layak: <CheckCircle2 className="w-3 h-3" />,
    'Perlu Perbaikan': <Wrench className="w-3 h-3" />,
    'Tidak Layak': <AlertTriangle className="w-3 h-3" />,
    Baik: <CheckCircle2 className="w-3 h-3" />,
    'Perlu Restock': <AlertTriangle className="w-3 h-3" />,
    Terjadwal: <Clock className="w-3 h-3" />,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${
        styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
      }`}
    >
      {icons[status]}
      {status}
    </span>
  );
}

export function RiskBadge({ level }) {
  const styles = {
    Tinggi: 'bg-red-600 text-white border-red-700',
    Kritis: 'bg-red-700 text-white border-red-800',
    Darurat: 'bg-red-600 text-white border-red-700',
    Sedang: 'bg-amber-500 text-white border-amber-600',
    Rendah: 'bg-emerald-600 text-white border-emerald-700',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-bold border uppercase tracking-wide whitespace-nowrap ${
        styles[level] || 'bg-slate-600 text-white border-slate-700'
      }`}
    >
      {(level === 'Tinggi' || level === 'Kritis' || level === 'Darurat') && (
        <ShieldAlert className="w-3 h-3" />
      )}
      {level}
    </span>
  );
}

export function CategoryBadge({ kategori }) {
  const isFire = kategori === 'Kebakaran';
  const isHotspot = kategori === 'Titik Panas';
  const cls = isFire
    ? 'bg-red-100 text-red-800'
    : isHotspot
    ? 'bg-amber-100 text-amber-800'
    : 'bg-slate-100 text-slate-700';

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold ${cls}`}>
      {(isFire || isHotspot) && <Flame className="w-3 h-3" />}
      {kategori}
    </span>
  );
}
