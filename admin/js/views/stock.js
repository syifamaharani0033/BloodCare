// -----------------------------------------------------------------------
// CRUD Stok Darah (daftar + pencarian)
// -----------------------------------------------------------------------
import { state } from '../../../js/state.js';
import { computeStockStatus } from '../../../js/utils.js';
import {
  ui, esc, toast, openModal, closeModal, confirmDialog, formFooter,
  searchBox, matches, emptyRow, paginate, pagerHtml, stockBadge
} from '../ui.js';
import { save, nextId, BLOOD_TYPES } from '../data.js';

export function renderStock() {
  const list = state.bloodStock.filter(s => matches(s, ['bloodType', 'status', 'units'], 'stock'));
  const p = paginate(list, 'stock');

  return `
    <div class="card card-primary card-outline">
      <div class="card-header">
        <h3 class="card-title mt-1">Stok Darah per Golongan</h3>
        <div class="card-tools d-flex align-items-center">
          <div class="mr-2">${searchBox('stock', 'Cari golongan / status...')}</div>
          <button class="btn btn-primary btn-sm" data-action="stock-form"><i class="fas fa-plus mr-1"></i> Tambah Stok</button>
        </div>
      </div>
      <div class="card-body table-responsive p-0">
        <table class="table table-hover text-nowrap">
          <thead>
            <tr><th style="width:50px">No</th><th>Golongan Darah</th><th>Jumlah (Kantong)</th><th>Status</th><th>Diperbarui</th><th class="text-right">Aksi</th></tr>
          </thead>
          <tbody>
            ${p.items.length ? p.items.map((s, i) => `
              <tr>
                <td>${p.start + i + 1}</td>
                <td><span class="badge badge-danger" style="font-size:.9rem">${esc(s.bloodType)}</span></td>
                <td><strong>${Number(s.units)}</strong></td>
                <td>${stockBadge(s.status)}</td>
                <td class="text-muted">${esc(s.updatedAt || '-')}</td>
                <td class="text-right btn-group-actions">
                  <button class="btn btn-xs btn-info" data-action="stock-form" data-id="${s.id}"><i class="fas fa-edit"></i> Edit</button>
                  <button class="btn btn-xs btn-danger" data-action="stock-delete" data-id="${s.id}"><i class="fas fa-trash"></i> Hapus</button>
                </td>
              </tr>`).join('') : emptyRow(6, 'Tidak ada data stok yang sesuai.')}
          </tbody>
        </table>
      </div>
      ${pagerHtml(p, 'stock')}
    </div>
  `;
}

export const actions = {
  'stock-form'({ id }) {
    const item = id ? state.bloodStock.find(s => s.id === Number(id)) : null;
    openModal({
      title: item ? 'Ubah Stok Darah' : 'Tambah Stok Darah',
      body: `
        <form id="modalForm" data-form="stock-save" data-id="${item ? item.id : ''}">
          <div class="form-group">
            <label>Golongan Darah *</label>
            <select name="bloodType" class="custom-select">
              ${BLOOD_TYPES.map(bt => `<option value="${bt}" ${item && item.bloodType === bt ? 'selected' : ''}>${bt}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Jumlah Stok (Kantong) *</label>
            <input type="number" name="units" min="0" class="form-control" required value="${item ? Number(item.units) : 10}" />
          </div>
          <div class="callout callout-info mb-0 py-2">
            <small>Status dihitung otomatis: 0 = <strong>Habis</strong>, 1&ndash;7 = <strong>Menipis</strong>, lebih dari 7 = <strong>Tersedia</strong>.</small>
          </div>
        </form>`,
      footer: formFooter()
    });
  },

  'stock-delete'({ id }) {
    const item = state.bloodStock.find(s => s.id === Number(id));
    if (!item) return;
    confirmDialog({
      title: 'Hapus Data Stok?',
      message: `Hapus data stok golongan darah <strong>${esc(item.bloodType)}</strong> (${Number(item.units)} kantong)? Tindakan ini tidak dapat dibatalkan.`,
      onConfirm() {
        state.bloodStock = state.bloodStock.filter(s => s.id !== item.id);
        save();
        toast(`Data stok ${item.bloodType} dihapus.`, 'info');
        ui.rerender();
      }
    });
  }
};

export const forms = {
  'stock-save'(fd, { id }) {
    const bloodType = String(fd.get('bloodType') || '');
    const units = Math.max(0, parseInt(fd.get('units'), 10) || 0);
    const status = computeStockStatus(units);
    const editId = id ? Number(id) : null;

    // Satu golongan darah hanya boleh punya satu baris stok
    if (state.bloodStock.some(s => s.bloodType === bloodType && s.id !== editId)) {
      toast(`Golongan darah ${bloodType} sudah ada di data stok. Edit baris yang ada.`, 'error');
      return;
    }

    if (editId !== null) {
      const idx = state.bloodStock.findIndex(s => s.id === editId);
      if (idx === -1) return;
      state.bloodStock[idx] = { ...state.bloodStock[idx], bloodType, units, status, updatedAt: 'Hari ini' };
      toast(`Stok golongan darah ${bloodType} diperbarui (${units} kantong).`, 'success');
    } else {
      state.bloodStock.push({ id: nextId(state.bloodStock), bloodType, units, status, updatedAt: 'Hari ini' });
      toast(`Data stok golongan darah ${bloodType} ditambahkan.`, 'success');
    }
    save();
    closeModal();
    ui.rerender();
  }
};
