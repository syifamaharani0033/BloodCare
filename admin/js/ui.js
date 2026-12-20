// -----------------------------------------------------------------------
// Komponen UI admin: toast, modal, konfirmasi, pencarian, paginasi
// -----------------------------------------------------------------------
import { escapeHtml } from '../../js/utils.js';
import { state } from '../../js/state.js';

export const esc = escapeHtml;

/** Status bersama: halaman aktif, kata kunci, dan filter tiap daftar */
export const ui = {
  page: {},
  search: {},
  filter: {},
  rerender: () => {}
};

const $ = (...args) => window.jQuery(...args);

// ---------- Toast (plugin Toasts bawaan AdminLTE) ----------
export function toast(message, type = 'success') {
  const map = {
    success: { cls: 'bg-success', title: 'Berhasil' },
    error: { cls: 'bg-danger', title: 'Gagal' },
    info: { cls: 'bg-info', title: 'Info' }
  };
  const t = map[type] || map.info;
  $(document).Toasts('create', {
    class: t.cls,
    title: t.title,
    body: esc(message),
    autohide: true,
    delay: 3500,
    position: 'topRight'
  });
}

// ---------- Modal tunggal ----------
export function openModal({ title, body, footer = '', size = '' }) {
  document.getElementById('appModalDialog').className = 'modal-dialog' + (size ? ` modal-${size}` : '');
  document.getElementById('appModalContent').innerHTML = `
    <div class="modal-header">
      <h5 class="modal-title">${title}</h5>
      <button type="button" class="close" data-dismiss="modal" aria-label="Tutup"><span aria-hidden="true">&times;</span></button>
    </div>
    <div class="modal-body">${body}</div>
    ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
  `;
  $('#appModal').modal('show');
}

export function closeModal() {
  $('#appModal').modal('hide');
}

let confirmCallback = null;

/** Dialog konfirmasi; `message` boleh berisi HTML (pemanggil wajib meng-escape datanya) */
export function confirmDialog({ title, message, confirmText = 'Ya, Hapus', variant = 'danger', onConfirm }) {
  confirmCallback = onConfirm;
  openModal({
    title,
    size: 'md',
    body: `<div>${message}</div>`,
    footer: `
      <button type="button" class="btn btn-default" data-dismiss="modal">Batal</button>
      <button type="button" class="btn btn-${variant}" data-action="confirm-ok">${confirmText}</button>
    `
  });
}

export function runConfirm() {
  const cb = confirmCallback;
  confirmCallback = null;
  closeModal();
  if (cb) cb();
}

/** Footer standar untuk form di dalam modal (tombol submit memakai atribut form="modalForm") */
export function formFooter(submitText = 'Simpan') {
  return `
    <button type="button" class="btn btn-default" data-dismiss="modal">Batal</button>
    <button type="submit" form="modalForm" class="btn btn-primary">${submitText}</button>
  `;
}

// ---------- Pencarian ----------
export function searchBox(key, placeholder) {
  return `
    <div class="input-group input-group-sm" style="width:260px;max-width:100%">
      <input type="search" id="search-${key}" data-search="${key}" class="form-control"
        placeholder="${esc(placeholder)}" value="${esc(ui.search[key] || '')}" autocomplete="off" />
      <div class="input-group-append"><span class="input-group-text"><i class="fas fa-search"></i></span></div>
    </div>
  `;
}

/** true jika item cocok dengan kata kunci pencarian pada salah satu field */
export function matches(item, fields, key) {
  const q = (ui.search[key] || '').trim().toLowerCase();
  if (!q) return true;
  return fields.some(f => String(item[f] ?? '').toLowerCase().includes(q));
}

export function emptyRow(cols, text) {
  return `<tr><td colspan="${cols}" class="text-center text-muted py-4">${text}</td></tr>`;
}

// ---------- Paginasi ----------
export function paginate(list, key) {
  const size = state.pageSize || 5;
  const totalPages = Math.max(1, Math.ceil(list.length / size));
  let page = ui.page[key] || 1;
  if (page > totalPages) page = totalPages;
  ui.page[key] = page;
  const start = (page - 1) * size;
  return { items: list.slice(start, start + size), start, page, totalPages, total: list.length, size };
}

export function pagerHtml(p, key) {
  const info = p.total
    ? `Menampilkan ${p.start + 1}&ndash;${Math.min(p.start + p.size, p.total)} dari ${p.total} data`
    : 'Tidak ada data';
  let links = '';
  if (p.totalPages > 1) {
    const item = (label, page, disabled, active) => `
      <li class="page-item ${disabled ? 'disabled' : ''} ${active ? 'active' : ''}">
        <a class="page-link" href="#" data-action="page" data-key="${key}" data-page="${page}">${label}</a>
      </li>`;
    let nums = '';
    for (let i = 1; i <= p.totalPages; i++) nums += item(i, i, false, i === p.page);
    links = `<ul class="pagination pagination-sm m-0 float-right">
      ${item('&laquo;', p.page - 1, p.page === 1, false)}${nums}${item('&raquo;', p.page + 1, p.page === p.totalPages, false)}
    </ul>`;
  }
  return `<div class="card-footer clearfix"><span class="text-muted text-sm">${info}</span>${links}</div>`;
}

// ---------- Badge ----------
export function donorBadge(status) {
  const map = { 'Sudah Donor': 'success', 'Menunggu Donor': 'warning', 'Ditolak': 'danger', 'Terdaftar': 'info' };
  return `<span class="badge badge-${map[status] || 'info'}">${esc(status)}</span>`;
}

export function stockBadge(status) {
  const map = { Tersedia: 'success', Menipis: 'warning', Habis: 'danger' };
  return `<span class="badge badge-${map[status] || 'secondary'}">${esc(status)}</span>`;
}
