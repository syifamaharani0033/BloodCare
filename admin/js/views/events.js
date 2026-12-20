// -----------------------------------------------------------------------
// CRUD Jadwal Kegiatan (daftar + pencarian)
// -----------------------------------------------------------------------
import { state } from '../../../js/state.js';
import {
  ui, esc, toast, openModal, closeModal, confirmDialog, formFooter,
  searchBox, matches, emptyRow, paginate, pagerHtml
} from '../ui.js';
import { save, nextId, getPendingRegistrants } from '../data.js';

export function renderEvents() {
  const list = state.events.filter(e => matches(e, ['title', 'date', 'time', 'location'], 'events'));
  const p = paginate(list, 'events');

  return `
    <div class="card card-primary card-outline">
      <div class="card-header">
        <h3 class="card-title mt-1">Jadwal Kegiatan Donor</h3>
        <div class="card-tools d-flex align-items-center">
          <div class="mr-2">${searchBox('events', 'Cari kegiatan / lokasi...')}</div>
          <button class="btn btn-primary btn-sm" data-action="event-form"><i class="fas fa-plus mr-1"></i> Tambah Kegiatan</button>
        </div>
      </div>
      <div class="card-body table-responsive p-0">
        <table class="table table-hover">
          <thead>
            <tr><th style="width:50px">No</th><th>Kegiatan</th><th>Tanggal &amp; Waktu</th><th>Lokasi</th><th style="min-width:150px">Peserta</th><th class="text-right">Aksi</th></tr>
          </thead>
          <tbody>
            ${p.items.length ? p.items.map((e, i) => {
              const reg = Number(e.registered) || 0;
              const quota = Number(e.quota) || 0;
              const pct = quota ? Math.min(100, Math.round((reg / quota) * 100)) : 0;
              return `
              <tr>
                <td>${p.start + i + 1}</td>
                <td><strong>${esc(e.title)}</strong></td>
                <td>${esc(e.date)}<br><small class="text-muted">${esc(e.time)}</small></td>
                <td>${esc(e.location)}</td>
                <td>
                  <small>${reg} / ${quota} peserta</small>
                  <div class="progress progress-xs"><div class="progress-bar ${pct >= 100 ? 'bg-danger' : 'bg-success'}" style="width:${pct}%"></div></div>
                </td>
                <td class="text-right btn-group-actions">
                  <button class="btn btn-xs btn-info" data-action="event-form" data-id="${e.id}"><i class="fas fa-edit"></i> Edit</button>
                  <button class="btn btn-xs btn-danger" data-action="event-delete" data-id="${e.id}"><i class="fas fa-trash"></i> Hapus</button>
                </td>
              </tr>`;
            }).join('') : emptyRow(6, 'Tidak ada kegiatan yang sesuai.')}
          </tbody>
        </table>
      </div>
      ${pagerHtml(p, 'events')}
    </div>
  `;
}

export const actions = {
  'event-form'({ id }) {
    const ev = id ? state.events.find(e => e.id === Number(id)) : null;
    openModal({
      title: ev ? 'Ubah Jadwal Kegiatan' : 'Tambah Jadwal Kegiatan',
      body: `
        <form id="modalForm" data-form="event-save" data-id="${ev ? ev.id : ''}">
          <div class="form-group">
            <label>Nama Kegiatan *</label>
            <input type="text" name="title" class="form-control" required value="${ev ? esc(ev.title) : ''}" placeholder="Contoh: Donor Darah Akbar" />
          </div>
          <div class="form-row">
            <div class="form-group col-md-6">
              <label>Tanggal *</label>
              <input type="text" name="date" class="form-control" required value="${ev ? esc(ev.date) : '15 Februari 2027'}" />
            </div>
            <div class="form-group col-md-6">
              <label>Waktu *</label>
              <input type="text" name="time" class="form-control" required value="${ev ? esc(ev.time) : '08.00–13.00'}" />
            </div>
          </div>
          <div class="form-group">
            <label>Lokasi *</label>
            <input type="text" name="location" class="form-control" required value="${ev ? esc(ev.location) : 'Posko Utama BloodCare'}" />
          </div>
          <div class="form-group mb-0">
            <label>Kuota Peserta</label>
            <input type="number" name="quota" min="10" class="form-control" value="${ev ? ev.quota : 100}" />
            ${ev ? `<small class="text-muted">Saat ini ${Number(ev.registered) || 0} peserta terdaftar.</small>` : ''}
          </div>
        </form>`,
      footer: formFooter()
    });
  },

  'event-delete'({ id }) {
    const ev = state.events.find(e => e.id === Number(id));
    if (!ev) return;
    const pending = getPendingRegistrants(ev.id).length;
    confirmDialog({
      title: 'Hapus Jadwal Kegiatan?',
      message: `
        <p>Hapus kegiatan <strong>"${esc(ev.title)}"</strong>? Tindakan ini tidak dapat dibatalkan.</p>
        ${pending ? `<div class="callout callout-warning mb-0">
          <strong>${pending} pendaftar</strong> yang belum diproses (Terdaftar / Menunggu Donor) pada kegiatan ini ikut dihapus dari Data Pendonor.
          Pendonor yang sudah donor atau ditolak tetap disimpan.</div>` : ''}`,
      onConfirm() {
        // Pendaftar yang belum diproses ikut dihapus agar tidak jadi data yatim
        const pendingIds = new Set(getPendingRegistrants(ev.id).map(d => d.id));
        if (pendingIds.size) state.donors = state.donors.filter(d => !pendingIds.has(d.id));
        state.events = state.events.filter(e => e.id !== ev.id);
        if (state.eventSlideIndex >= state.events.length) state.eventSlideIndex = 0;
        save();
        toast('Jadwal kegiatan dihapus.', 'info');
        ui.rerender();
      }
    });
  }
};

export const forms = {
  'event-save'(fd, { id }) {
    const title = String(fd.get('title') || '').trim();
    const date = String(fd.get('date') || '').trim();
    const time = String(fd.get('time') || '').trim();
    const location = String(fd.get('location') || '').trim();
    const quota = Math.max(10, parseInt(fd.get('quota'), 10) || 100);

    if (id) {
      const idx = state.events.findIndex(e => e.id === Number(id));
      if (idx === -1) return;
      const registered = Number(state.events[idx].registered) || 0;
      if (quota < registered) {
        toast(`Kuota tidak boleh kurang dari jumlah peserta terdaftar (${registered}).`, 'error');
        return;
      }
      state.events[idx] = { ...state.events[idx], title, date, time, location, quota };
      toast(`Kegiatan "${title}" diperbarui.`, 'success');
    } else {
      state.events.push({ id: nextId(state.events), title, date, time, location, quota, registered: 0 });
      toast(`Kegiatan "${title}" ditambahkan.`, 'success');
    }
    save();
    closeModal();
    ui.rerender();
  }
};
