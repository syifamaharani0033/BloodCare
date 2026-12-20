// -----------------------------------------------------------------------
// Fungsi data bersama untuk halaman admin (stok, ID, pendaftar kegiatan)
// -----------------------------------------------------------------------
import { state } from '../../js/state.js';
import { saveToLocalStorage } from '../../js/storage.js';
import { computeStockStatus, normalizeDonorStatus } from '../../js/utils.js';

export const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
export const DONOR_STATUSES = ['Terdaftar', 'Menunggu Donor', 'Sudah Donor', 'Ditolak'];

export const save = saveToLocalStorage;

export function nextId(list) {
  return list.length ? Math.max(...list.map(i => i.id)) + 1 : 1;
}

/**
 * Menambah/mengurangi stok satu golongan darah. Jika golongan belum ada di tabel
 * stok dan delta > 0, barisnya dibuat otomatis. Mengembalikan jumlah stok terbaru.
 */
export function adjustStock(bloodType, delta) {
  const idx = state.bloodStock.findIndex(s => s.bloodType === bloodType);
  if (idx !== -1) {
    const units = Math.max(0, (Number(state.bloodStock[idx].units) || 0) + delta);
    state.bloodStock[idx] = {
      ...state.bloodStock[idx],
      units,
      status: computeStockStatus(units),
      updatedAt: 'Hari ini'
    };
    return units;
  }
  if (delta <= 0) return 0;
  state.bloodStock.push({
    id: nextId(state.bloodStock),
    bloodType,
    units: delta,
    status: computeStockStatus(delta),
    updatedAt: 'Hari ini'
  });
  return delta;
}

/** Pendaftar suatu kegiatan yang belum diproses (ikut dihapus bila kegiatan dihapus) */
export function getPendingRegistrants(eventId) {
  return state.donors.filter(d =>
    String(d.eventId) === String(eventId) &&
    ['Terdaftar', 'Menunggu Donor'].includes(normalizeDonorStatus(d.status))
  );
}
