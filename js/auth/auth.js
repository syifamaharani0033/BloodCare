// -----------------------------------------------------------------------
// Login prototype dan pengecekan role
// -----------------------------------------------------------------------
import { state } from '../state.js';
import { showToast } from '../components/toast.js';
import { switchMode } from '../app.js';

const SESSION_KEY = 'bloodcare_session';

/** Menyimpan sesi login supaya tetap ada setelah refresh dan terbaca oleh admin.html */
export function persistSession() {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(state.user));
  } catch (err) { /* sessionStorage bisa diblokir; sesi tetap jalan di memori */ }
}

export function clearSession() {
  try { sessionStorage.removeItem(SESSION_KEY); } catch (err) { /* abaikan */ }
}

/** Mengembalikan sesi login yang tersimpan (dipanggil saat halaman dibuka) */
export function restoreSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return;
    const u = JSON.parse(raw);
    if (u && u.isLoggedIn && ['admin', 'user'].includes(u.role)) {
      state.user = { isLoggedIn: true, name: u.name, email: u.email, role: u.role };
    }
  } catch (err) { /* sesi rusak: abaikan, tetap sebagai tamu */ }
}

export function isAdminUser() {
  return Boolean(state.user && state.user.isLoggedIn && state.user.role === 'admin');
}

export function handleSocialLogin(provider) {
  state.user = {
    isLoggedIn: true,
    name: `Pengguna ${provider}`,
    email: `user.${provider.toLowerCase()}@bloodcare.id`,
    role: 'user'
  };
  persistSession();
  showToast(`Berhasil masuk dengan ${provider} sebagai ${state.user.name} (Role: user).`, 'success');
  switchMode('frontend', 'landing');
}

export function handleUserLogin(event) {
  event.preventDefault();
  const fd = new FormData(event.target);
  const identity = (fd.get('identity') || '').trim();
  const password = (fd.get('password') || '').trim();

  if (!identity || !password) {
    showToast('Silakan isi email/username dan password.', 'error');
    return;
  }

  if (identity === 'admin' && password === 'admin123') {
    state.user = {
      isLoggedIn: true,
      name: 'Administrator BloodCare',
      email: 'admin@bloodcare.id',
      role: 'admin'
    };
    persistSession();
    showToast('Login berhasil sebagai Administrator.', 'success');
    switchMode('backend', 'dashboard');
    return;
  }

  const displayName = identity.includes('@')
    ? identity.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
    : identity;

  state.user = {
    isLoggedIn: true,
    name: displayName || 'Pengguna BloodCare',
    email: identity.includes('@') ? identity : `${identity.toLowerCase()}@bloodcare.id`,
    role: 'user'
  };

  persistSession();
  showToast(`Selamat datang kembali, ${state.user.name} (Role: user).`, 'success');
  switchMode('frontend', 'landing');
}

export function logoutUser() {
  state.user = {
    isLoggedIn: false,
    name: 'Pengunjung Tamu',
    email: '',
    role: 'guest'
  };
  clearSession();
  showToast('Anda telah keluar dari sesi akun.', 'info');
  switchMode('frontend', 'landing');
}

export function handleLogout() {
  logoutUser();
}
