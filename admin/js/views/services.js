// -----------------------------------------------------------------------
// CRUD Layanan (daftar + pencarian)
// -----------------------------------------------------------------------
import { state } from '../../../js/state.js';
import {
  ui, esc, toast, openModal, closeModal, confirmDialog, formFooter,
  searchBox, matches, emptyRow, paginate, pagerHtml
} from '../ui.js';
import { save, nextId } from '../data.js';

export function renderServices() {
  const list = state.services.filter(s => matches(s, ['name', 'description', 'schedule', 'location'], 'services'));
  const p = paginate(list, 'services');

  return `
    <div class="card card-primary card-outline">
      <div class="card-header">
        <h3 class="card-title mt-1">Daftar Layanan</h3>
        <div class="card-tools d-flex align-items-center">
          <div class="mr-2">${searchBox('services', 'Cari layanan...')}</div>
          <button class="btn btn-primary btn-sm" data-action="service-form"><i class="fas fa-plus mr-1"></i> Tambah Layanan</button>
        </div>
      </div>
      <div class="card-body table-responsive p-0">
        <table class="table table-hover text-nowrap">
          <thead>
            <tr><th style="width:50px">No</th><th>Nama Layanan</th><th>Deskripsi</th><th class="text-right">Aksi</th></tr>
          </thead>
          <tbody>
            ${p.items.length ? p.items.map((s, i) => `
              <tr>
                <td>${p.start + i + 1}</td>
                <td><strong>${esc(s.name)}</strong></td>
                <td class="text-wrap" style="min-width:240px">${esc(s.description)}</td>
                <td class="text-right btn-group-actions">
                  <button class="btn btn-xs btn-default" data-action="service-view" data-id="${s.id}"><i class="fas fa-eye"></i> Lihat</button>
                  <button class="btn btn-xs btn-info" data-action="service-form" data-id="${s.id}"><i class="fas fa-edit"></i> Edit</button>
                  <button class="btn btn-xs btn-danger" data-action="service-delete" data-id="${s.id}"><i class="fas fa-trash"></i> Hapus</button>
                </td>
              </tr>`).join('') : emptyRow(4, 'Tidak ada layanan yang sesuai.')}
          </tbody>
        </table>
      </div>
      ${pagerHtml(p, 'services')}
    </div>
  `;
}

export const actions = {
  'service-view'({ id }) {
    const s = state.services.find(x => x.id === Number(id));
    if (!s) return;
    openModal({
      title: 'Detail Layanan',
      body: `
        <h5 class="mb-3">${esc(s.name)}</h5>
        <dl class="row mb-0">
          <dt class="col-sm-4">Deskripsi</dt><dd class="col-sm-8">${esc(s.description)}</dd>
          <dt class="col-sm-4">Jadwal</dt><dd class="col-sm-8">${esc(s.schedule || 'Setiap hari operasional')}</dd>
          <dt class="col-sm-4">Lokasi</dt><dd class="col-sm-8">${esc(s.location || 'Unit Layanan BloodCare')}</dd>
        </dl>`,
      footer: `
        <button class="btn btn-default" data-dismiss="modal">Tutup</button>
        <button class="btn btn-info" data-action="service-form" data-id="${s.id}"><i class="fas fa-edit mr-1"></i> Edit Layanan</button>`
    });
  },

  'service-form'({ id }) {
    const s = id ? state.services.find(x => x.id === Number(id)) : null;
    openModal({
      title: s ? 'Ubah Layanan' : 'Tambah Layanan Baru',
      body: `
        <form id="modalForm" data-form="service-save" data-id="${s ? s.id : ''}">
          <div class="form-group">
            <label>Nama Layanan *</label>
            <input type="text" name="name" class="form-control" required value="${s ? esc(s.name) : ''}" placeholder="Contoh: Donor Darah Rutin" />
          </div>
          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea name="description" rows="3" class="form-control" required placeholder="Jelaskan manfaat atau ketentuan layanan...">${s ? esc(s.description) : ''}</textarea>
          </div>
          <div class="form-row">
            <div class="form-group col-md-6">
              <label>Jadwal Layanan</label>
              <input type="text" name="schedule" class="form-control" value="${s ? esc(s.schedule || '') : 'Setiap hari (08.00 - 17.00 WIB)'}" />
            </div>
            <div class="form-group col-md-6">
              <label>Lokasi</label>
              <input type="text" name="location" class="form-control" value="${s ? esc(s.location || '') : 'Posko BloodCare'}" />
            </div>
          </div>
        </form>`,
      footer: formFooter(s ? 'Simpan Perubahan' : 'Simpan Layanan')
    });
  },

  'service-delete'({ id }) {
    const s = state.services.find(x => x.id === Number(id));
    if (!s) return;
    confirmDialog({
      title: 'Hapus Layanan?',
      message: `Hapus layanan <strong>"${esc(s.name)}"</strong>? Tindakan ini tidak dapat dibatalkan.`,
      onConfirm() {
        state.services = state.services.filter(x => x.id !== s.id);
        save();
        toast(`Layanan "${s.name}" telah dihapus.`, 'info');
        ui.rerender();
      }
    });
  }
};

export const forms = {
  'service-save'(fd, { id }) {
    const name = String(fd.get('name') || '').trim();
    const description = String(fd.get('description') || '').trim();
    const schedule = String(fd.get('schedule') || '').trim();
    const location = String(fd.get('location') || '').trim();
    if (!name || !description) {
      toast('Nama layanan dan deskripsi wajib diisi.', 'error');
      return;
    }
    if (id) {
      const idx = state.services.findIndex(x => x.id === Number(id));
      if (idx === -1) return;
      state.services[idx] = { ...state.services[idx], name, description, schedule, location };
      toast(`Layanan "${name}" berhasil diperbarui.`, 'success');
    } else {
      state.services.push({ id: nextId(state.services), name, description, schedule, location });
      toast(`Layanan "${name}" berhasil ditambahkan.`, 'success');
    }
    save();
    closeModal();
    ui.rerender();
  }
};
