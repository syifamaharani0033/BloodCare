// -----------------------------------------------------------------------
// Penyimpanan localStorage
// -----------------------------------------------------------------------
import { DEFAULT_DATA, state } from './state.js';
import { normalizeDonorRecord } from './utils.js';

const STORAGE_KEY = 'bloodcare_prototype_data_v1';

export function saveToLocalStorage() {
  try {
    const payload = {
      services: state.services,
      donors: state.donors.map(normalizeDonorRecord),
      bloodStock: state.bloodStock,
      events: state.events,
      informations: state.informations
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.error('Gagal menyimpan data ke localStorage:', err);
  }
}

/**
 * Bug 4 Fix: Array kosong [] dianggap valid sebagai data milik admin.
 * DEFAULT_DATA hanya digunakan jika key tidak ada, bukan array, atau JSON rusak.
 */
export function loadFromLocalStorage() {
  state.services = DEFAULT_DATA.services.map(item => ({ ...item }));
  state.donors = DEFAULT_DATA.donors.map(normalizeDonorRecord);
  state.bloodStock = DEFAULT_DATA.bloodStock.map(item => ({ ...item }));
  state.events = DEFAULT_DATA.events.map(item => ({ ...item }));
  state.informations = DEFAULT_DATA.informations.map(item => ({ ...item }));

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveToLocalStorage();
      return;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      saveToLocalStorage();
      return;
    }

    let needsSave = false;

    if (Array.isArray(parsed.services)) {
      state.services = parsed.services;
    } else {
      needsSave = true;
    }

    if (Array.isArray(parsed.donors)) {
      state.donors = parsed.donors.map(normalizeDonorRecord);
    } else {
      needsSave = true;
    }

    if (Array.isArray(parsed.bloodStock)) {
      state.bloodStock = parsed.bloodStock;
    } else {
      needsSave = true;
    }

    if (Array.isArray(parsed.events)) {
      state.events = parsed.events;
    } else {
      needsSave = true;
    }

    if (Array.isArray(parsed.informations)) {
      state.informations = parsed.informations;
    } else {
      needsSave = true;
    }

    if (needsSave) {
      saveToLocalStorage();
    }
  } catch (err) {
    console.error('Gagal memuat data dari localStorage:', err);
    saveToLocalStorage();
  }
}
