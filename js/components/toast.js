// -----------------------------------------------------------------------
// Notifikasi toast
// -----------------------------------------------------------------------
import { escapeHtml } from '../utils.js';

export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const styles = {
    success: 'bg-emerald-900 text-emerald-50 border-emerald-700',
    error: 'bg-rose-900 text-rose-50 border-rose-700',
    info: 'bg-slate-900 text-slate-50 border-slate-700'
  };
  const cls = styles[type] || styles.info;

  const toast = document.createElement('div');
  toast.className = `pointer-events-auto px-4 py-3 rounded-xl border shadow-lg text-xs sm:text-sm font-medium flex items-center justify-between gap-3 animate-fade-in ${cls}`;
  toast.innerHTML = `
    <span>${escapeHtml(message)}</span>
    <button type="button" aria-label="Tutup notifikasi" class="text-white/70 hover:text-white shrink-0 font-bold">✕</button>
  `;

  const removeToast = () => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  };
  toast.querySelector('button').addEventListener('click', removeToast);
  container.appendChild(toast);

  setTimeout(removeToast, 3800);
}
