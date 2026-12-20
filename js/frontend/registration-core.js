// -----------------------------------------------------------------------
// Logika pendaftaran pendonor ke sebuah kegiatan (dipakai bersama oleh
// halaman Registrasi dan modal "Daftar" di halaman Kegiatan)
// -----------------------------------------------------------------------
import { state } from '../state.js';
import { calculateAge } from '../utils.js';
import { saveToLocalStorage } from '../storage.js';

/**
 * Memvalidasi lalu menyimpan satu pendaftaran.
 * Hasilnya SELALU dua hal sekaligus: record di state.donors dan
 * penambahan angka `registered` pada kegiatan, supaya keduanya konsisten.
 * Mengembalikan { ok: true, donor, event } atau { ok: false, error }.
 */
export function registerDonorForEvent(data) {
  const { eventId, name, nik, birthDate, bloodType, gender, phone, address } = data;

  const ev = state.events.find(e => String(e.id) === String(eventId));
  if (!ev) {
    return { ok: false, error: 'Jadwal donor tidak ditemukan. Silakan pilih jadwal yang tersedia.' };
  }

  if ((Number(ev.registered) || 0) >= (Number(ev.quota) || 0)) {
    return { ok: false, error: 'Kuota jadwal donor yang dipilih sudah penuh.' };
  }

  const age = calculateAge(birthDate);
  if (Number.isNaN(age) || age < 17 || age > 60) {
    return { ok: false, error: 'Usia pendonor harus minimal 17 tahun dan maksimal 60 tahun.' };
  }

  if (state.donors.some(d => String(d.nik).trim() === nik)) {
    return { ok: false, error: 'NIK sudah terdaftar pada data pendonor.' };
  }

  if (!/^[0-9]{10,15}$/.test(phone)) {
    return { ok: false, error: 'Nomor HP harus berupa angka dengan panjang 10 hingga 15 digit.' };
  }

  const nextId = state.donors.length ? Math.max(...state.donors.map(d => d.id)) + 1 : 1;
  const donor = {
    id: nextId,
    name,
    nik,
    birthDate,
    gender: gender || 'Laki-laki',
    bloodType,
    phone,
    address,
    eventId: ev.id,
    // Dipakai kartu "Status Pendonor Saya" agar pencocokan akun akurat (bukan lewat nama)
    ownerEmail: state.user && state.user.isLoggedIn && state.user.role === 'user'
      ? String(state.user.email || '').toLowerCase()
      : '',
    status: 'Terdaftar',
    donorDate: '',
    rejectionReason: ''
  };

  state.donors.unshift(donor);
  ev.registered = (Number(ev.registered) || 0) + 1;
  saveToLocalStorage();
  return { ok: true, donor, event: ev };
}

/**
 * Melepas satu pendaftaran dari kegiatan (dipakai saat data pendonor dihapus).
 */
export function releaseEventSlot(donor) {
  if (!donor || donor.eventId === undefined || donor.eventId === null || donor.eventId === '') return;
  const ev = state.events.find(e => String(e.id) === String(donor.eventId));
  if (ev) ev.registered = Math.max(0, (Number(ev.registered) || 0) - 1);
}
