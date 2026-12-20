// -----------------------------------------------------------------------
// Footer frontend
// -----------------------------------------------------------------------
import { Icons } from './icons.js';
import { isAdminUser } from '../auth/auth.js';

export function renderFrontendFooter() {
  const canAccessBackend = isAdminUser();
  return `
    <footer class="bg-slate-900 text-slate-300 mt-auto border-t border-slate-800">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div class="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center">
              ${Icons.drop('w-4 h-4')}
            </span>
            <div>
              <span class="text-white font-bold text-base tracking-tight">BloodCare</span>
              <p class="text-xs text-slate-400">Setetes Darah, Sejuta Harapan • Layanan Donor Darah Terpadu</p>
            </div>
          </div>
        </div>

        <div class="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>© 2026 BloodCare Indonesia. Seluruh hak cipta dilindungi.</span>
          <div class="flex items-center gap-4">
            <button onclick="switchMode('frontend', 'promo')" class="hover:text-white transition">Promosi & Benefit</button>
            <button onclick="switchMode('frontend', 'carousel')" class="hover:text-white transition">Jadwal Kegiatan</button>
            <button onclick="switchMode('frontend', 'contact')" class="hover:text-white transition">Kontak</button>
            ${canAccessBackend ? `
              <button onclick="switchMode('backend', 'dashboard')" class="hover:text-rose-400 transition">Panel Backend</button>
            ` : ''}
          </div>
        </div>
      </div>
    </footer>
  `;
}
