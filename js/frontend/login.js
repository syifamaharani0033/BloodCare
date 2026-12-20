// -----------------------------------------------------------------------
// Halaman Login
// -----------------------------------------------------------------------
import { state } from '../state.js';
import { escapeHtml } from '../utils.js';
import { Icons } from '../components/icons.js';
import { isAdminUser } from '../auth/auth.js';

export function renderLoginPage() {
  return `
    <main class="animate-fade-in max-w-md mx-auto px-4 sm:px-6 py-10">
      <div class="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-8">
        <!-- Header -->
        <div class="text-center mb-6">
          <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3">
            ${Icons.drop('w-7 h-7')}
          </div>
          <h1 class="text-2xl font-extrabold text-slate-900">BloodCare</h1>
          <p class="text-sm text-slate-500 mt-1">Masuk ke akun Anda</p>
        </div>

        ${state.user.isLoggedIn ? `
          <div class="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm space-y-2.5">
            <p class="font-bold">Anda sedang masuk sebagai ${escapeHtml(state.user.name)} <span class="uppercase text-xs px-2 py-0.5 rounded bg-emerald-700/15 text-emerald-900">${escapeHtml(state.user.role)}</span></p>
            <p class="text-emerald-700">${escapeHtml(state.user.email)} • Role: ${escapeHtml(state.user.role)}</p>
            <div class="flex flex-wrap gap-2 pt-1">
              ${isAdminUser() ? `
                <button
                  onclick="switchMode('backend', 'dashboard')"
                  class="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition"
                >
                  Buka Dashboard Backend →
                </button>
              ` : ''}
              <button
                onclick="logoutUser()"
                class="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-semibold transition"
              >
                Keluar
              </button>
            </div>
          </div>
        ` : ''}

        <form onsubmit="handleUserLogin(event)" class="space-y-4">
          <div>
            <label for="login-identity" class="block text-xs font-semibold text-slate-700 mb-1.5">
              Email atau Username
            </label>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                </svg>
              </span>
              <input
                type="text"
                id="login-identity"
                name="identity"
                required
                placeholder="Email atau Username"
                class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 outline-none text-sm transition"
              />
            </div>
          </div>

          <div>
            <label for="login-password" class="block text-xs font-semibold text-slate-700 mb-1.5">
              Password
            </label>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                </svg>
              </span>
              <input
                type="password"
                id="login-password"
                name="password"
                required
                placeholder="Password"
                class="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 outline-none text-sm transition"
              />
              <button
                type="button"
                onclick="togglePasswordVisibility()"
                aria-label="Tampilkan atau sembunyikan password"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
              >
                ${Icons.eye('w-4 h-4')}
              </button>
            </div>
          </div>

          <button
            type="submit"
            class="w-full py-3 px-5 rounded-xl bg-slate-900 hover:bg-rose-600 text-white text-sm font-semibold shadow-sm transition"
          >
            Login
          </button>
        </form>

        <p class="text-center text-xs text-slate-500 mt-5">
          Belum punya akun?
          <button
            type="button"
            onclick="switchMode('frontend', 'register')"
            class="underline font-semibold text-slate-900 hover:text-rose-600 transition"
          >
            Daftar di sini
          </button>
        </p>
      </div>
    </main>
  `;
}

export function togglePasswordVisibility() {
  const input = document.getElementById('login-password');
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}
