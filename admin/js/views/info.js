// -----------------------------------------------------------------------
// CRUD Informasi (daftar + pencarian)
// -----------------------------------------------------------------------
import { state } from '../../../js/state.js';
import {
  ui, esc, toast, openModal, closeModal, confirmDialog, formFooter,
  searchBox, matches, emptyRow, paginate, pagerHtml
} from '../ui.js';
import { save, nextId } from '../data.js';

export function renderInfo() {
  const list = state.informations.filter(i => matches(i, ['title', 'category', 'summary'], 'info'));
  const p = paginate(list, 'info');

  return `
    <div class="card card-primary card-outline">
      <div class="card-header">
        <h3 class="card-title mt-1">Informasi &amp; Edukasi</h3>
        <div class="card-tools d-flex align-items-center">
          <div class="mr-2">${searchBox('info', 'Cari judul / kategori...')}</div>
          <button class="btn btn-primary btn-sm" data-action="info-form"><i class="fas fa-plus mr-1"></i> Tambah Informasi</button>
        </div>
      </div>
      <div class="card-body table-responsive p-0">
        <table class="table table-hover">
          <thead>
            <tr><th style="width:50px">No</th><th>Judul</th><th>Kategori</th><th>Ringkasan</th><th class="text-right">Aksi</th></tr>
          </thead>
          <tbody>
            ${p.items.length ? p.items.map((it, i) => `
              <tr>
                <td>${p.start + i + 1}</td>
                <td><strong>${esc(it.title)}</strong></td>
                <td><span class="badge badge-secondary">${esc(it.category)}</span></td>
                <td style="min-width:240px">${esc(it.summary)}</td>
                <td class="text-right btn-group-actions">
                  <button class="btn btn-xs btn-info" data-action="info-form" data-id="${it.id}"><i class="fas fa-edit"></i> Edit</button>
                  <button class="btn btn-xs btn-danger" data-action="info-delete" data-id="${it.id}"><i class="fas fa-trash"></i> Hapus</button>
                </td>
              </tr>`).join('') : emptyRow(5, 'Tidak ada informasi yang sesuai.')}
          </tbody>
        </table>
      </div>
      ${pagerHtml(p, 'info')}
    </div>
  `;
}

export const actions = {
  'info-form'({ id }) {
    const it = id ? state.informations.find(i => i.id === Number(id)) : null;
    openModal({
      title: it ? 'Ubah Informasi' : 'Tambah Informasi',
      body: `
        <form id="modalForm" data-form="info-save" data-id="${it ? it.id : ''}">
          <div class="form-group">
            <label>Judul Informasi *</label>
            <input type="text" name="title" class="form-control" required value="${it ? esc(it.title) : ''}" />
          </div>
          <div class="form-group">
            <label>Kategori</label>
            <input type="text" name="category" class="form-control" value="${it ? esc(it.category) : 'Edukasi'}" />
          </div>
          <div class="form-group mb-0">
            <label>Ringkasan *</label>
            <textarea name="summary" rows="3" class="form-control" required>${it ? esc(it.summary) : ''}</textarea>
          </div>
        </form>`,
      footer: formFooter()
    });
  },

  'info-delete'({ id }) {
    const it = state.informations.find(i => i.id === Number(id));
    if (!it) return;
    confirmDialog({
      title: 'Hapus Informasi?',
      message: `Hapus informasi <strong>"${esc(it.title)}"</strong>? Tindakan ini tidak dapat dibatalkan.`,
      onConfirm() {
        state.informations = state.informations.filter(i => i.id !== it.id);
        save();
        toast('Informasi dihapus.', 'info');
        ui.rerender();
      }
    });
  }
};

export const forms = {
  'info-save'(fd, { id }) {
    const title = String(fd.get('title') || '').trim();
    const category = String(fd.get('category') || '').trim() || 'Edukasi';
    const summary = String(fd.get('summary') || '').trim();
    if (!title || !summary) {
      toast('Judul dan ringkasan wajib diisi.', 'error');
      return;
    }
    if (id) {
      const idx = state.informations.findIndex(i => i.id === Number(id));
      if (idx === -1) return;
      state.informations[idx] = { ...state.informations[idx], title, category, summary };
      toast(`Informasi "${title}" diperbarui.`, 'success');
    } else {
      state.informations.push({ id: nextId(state.informations), title, category, summary });
      toast(`Informasi "${title}" ditambahkan.`, 'success');
    }
    save();
    closeModal();
    ui.rerender();
  }
};
