// -----------------------------------------------------------------------
// Kontrol paginasi
// -----------------------------------------------------------------------
import { Icons } from './icons.js';

export function renderPaginationControls(currentPage, totalPages, handlerName) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return `
    <div class="flex items-center justify-center gap-1.5 pt-2">
      <button
        ${currentPage <= 1 ? 'disabled' : ''}
        onclick="${handlerName}(${currentPage - 1})"
        aria-label="Halaman Sebelumnya"
        class="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition"
      >
        ${Icons.chevronLeft('w-4 h-4')}
      </button>

      ${pages.map(p => `
        <button
          onclick="${handlerName}(${p})"
          class="w-8 h-8 rounded-lg text-xs font-bold transition ${p === currentPage ? 'bg-slate-800 text-white shadow-2xs' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'}"
        >
          ${p}
        </button>
      `).join('')}

      <button
        ${currentPage >= totalPages ? 'disabled' : ''}
        onclick="${handlerName}(${currentPage + 1})"
        aria-label="Halaman Berikutnya"
        class="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition"
      >
        ${Icons.chevronRight('w-4 h-4')}
      </button>
    </div>
  `;
}
