// -----------------------------------------------------------------------
// Utilitas format, validasi, dan status
// -----------------------------------------------------------------------

export function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getTodayDateISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '-';
  const parts = String(dateStr).split('-');
  if (parts.length === 3) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return String(dateStr);
}

export function formatDateLong(dateStr) {
  if (!dateStr) return '-';
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return String(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export function calculateAge(birthDateStr) {
  if (!birthDateStr) return NaN;
  const birth = new Date(birthDateStr);
  if (Number.isNaN(birth.getTime())) return NaN;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const mDiff = today.getMonth() - birth.getMonth();
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

export function normalizeDonorStatus(status) {
  const valid = ['Terdaftar', 'Menunggu Donor', 'Sudah Donor', 'Ditolak'];
  return valid.includes(status) ? status : 'Terdaftar';
}

export function getDonorStatusBadgeClass(status) {
  const st = normalizeDonorStatus(status);
  if (st === 'Sudah Donor') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (st === 'Menunggu Donor') return 'bg-amber-50 text-amber-700 border-amber-200';
  if (st === 'Ditolak') return 'bg-rose-50 text-rose-700 border-rose-200';
  return 'bg-sky-50 text-sky-700 border-sky-200';
}

export function normalizeDonorRecord(d) {
  return {
    ...d,
    status: normalizeDonorStatus(d && d.status),
    donorDate: d && d.donorDate ? String(d.donorDate) : '',
    rejectionReason: d && d.rejectionReason ? String(d.rejectionReason) : ''
  };
}

export function computeStockStatus(units, fallbackStatus) {
  const n = Number(units) || 0;
  if (n <= 0) return 'Habis';
  if (n <= 7) return 'Menipis';
  if (fallbackStatus === 'Menipis' || fallbackStatus === 'Habis' || fallbackStatus === 'Tersedia') {
    return 'Tersedia';
  }
  return 'Tersedia';
}

export function getStockBadgeClass(status) {
  if (status === 'Tersedia') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (status === 'Menipis') return 'bg-amber-50 text-amber-700 border-amber-200';
  return 'bg-rose-50 text-rose-700 border-rose-200';
}
