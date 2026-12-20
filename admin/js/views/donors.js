// -----------------------------------------------------------------------
// Data Pendonor: pencarian, konfirmasi, penolakan, edit, hapus, export
// -----------------------------------------------------------------------
import { state } from '../../../js/state.js';
import {
  normalizeDonorStatus, formatDateShort, formatDateLong, getTodayDateISO, calculateAge
} from '../../../js/utils.js';
import { releaseEventSlot } from '../../../js/frontend/registration-core.js';
import {
  ui, esc, toast, openModal, closeModal, confirmDialog, formFooter,
  searchBox, matches, emptyRow, paginate, pagerHtml, donorBadge
} from '../ui.js';
import { save, adjustStock, BLOOD_TYPES, DONOR_STATUSES } from '../data.js';

function getFilteredDonors() {
  const st = ui.filter.donorStatus || '';
  return state.donors.filter(d =>
    matches(d, ['name', 'nik', 'bloodType', 'phone'], 'donors') &&
    (!st || normalizeDonorStatus(d.status) === st)
  );
}

export function renderDonors() {
  const list = getFilteredDonors();
  const p = paginate(list, 'donors');
  const st = ui.filter.donorStatus || '';

  return `
    <div class="card card-primary card-outline">
      <div class="card-header">
        <h3 class="card-title mt-1">Daftar Pendonor</h3>
        <div class="card-tools d-flex align-items-center flex-wrap justify-content-end">
          <select class="custom-select custom-select-sm mr-2 mb-1 mb-sm-0" style="width:160px" data-filter="donorStatus" aria-label="Filter status">
            <option value="">Semua status</option>
            ${DONOR_STATUSES.map(s => `<option value="${s}" ${st === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
          <div class="mr-2 mb-1 mb-sm-0">${searchBox('donors', 'Cari nama atau NIK...')}</div>
          <button class="btn btn-default btn-sm" data-action="donor-export"><i class="fas fa-download mr-1"></i> Export CSV</button>
        </div>
      </div>
      <div class="card-body table-responsive p-0">
        <table class="table table-hover text-nowrap">
          <thead>
            <tr><th style="width:50px">No</th><th>Nama</th><th>NIK</th><th>Tgl Lahir</th><th>Status</th><th class="text-right">Aksi</th></tr>
          </thead>
          <tbody>
            ${p.items.length ? p.items.map((d, i) => {
              const status = normalizeDonorStatus(d.status);
              return `
              <tr>
                <td>${p.start + i + 1}</td>
                <td><strong>${esc(d.name)}</strong> <span class="badge badge-danger ml-1">${esc(d.bloodType || 'A+')}</span></td>
                <td class="nik-mono">${esc(d.nik)}</td>
                <td>${formatDateShort(d.birthDate)}</td>
                <td>${donorBadge(status)}</td>
                <td class="text-right btn-group-actions">
                  ${status !== 'Sudah Donor' ? `<button class="btn btn-xs btn-success" data-action="donor-confirm" data-id="${d.id}"><i class="fas fa-check"></i> Konfirmasi</button>` : ''}
                  ${status !== 'Ditolak' && status !== 'Sudah Donor' ? `<button class="btn btn-xs btn-warning" data-action="donor-reject" data-id="${d.id}"><i class="fas fa-ban"></i> Tolak</button>` : ''}
                  <button class="btn btn-xs btn-default" data-action="donor-view" data-id="${d.id}"><i class="fas fa-eye"></i> Lihat</button>
                  <button class="btn btn-xs btn-info" data-action="donor-edit" data-id="${d.id}"><i class="fas fa-edit"></i> Edit</button>
                  <button class="btn btn-xs btn-danger" data-action="donor-delete" data-id="${d.id}"><i class="fas fa-trash"></i> Hapus</button>
                </td>
              </tr>`;
            }).join('') : emptyRow(6, 'Tidak ditemukan data pendonor yang sesuai.')}
          </tbody>
        </table>
      </div>
      ${pagerHtml(p, 'donors')}
    </div>
  `;
}

const findDonor = id => state.donors.find(d => d.id === Number(id));

export const actions = {
  'donor-confirm'({ id }) {
    const idx = state.donors.findIndex(d => d.id === Number(id));
    if (idx === -1) return;
    const donor = state.donors[idx];
    const current = normalizeDonorStatus(donor.status);

    if (current === 'Ditolak') {
      toast(`Pendonor ${donor.name} berstatus "Ditolak" dan tidak dapat dikonfirmasi donor.`, 'error');
      return;
    }
    if (current === 'Sudah Donor') {
      toast(`Pendonor ${donor.name} sudah berstatus "Sudah Donor". Stok tidak ditambah lagi.`, 'info');
      return;
    }

    const bloodType = (donor.bloodType || 'A+').trim();
    state.donors[idx] = { ...donor, status: 'Sudah Donor', donorDate: getTodayDateISO(), rejectionReason: '' };
    const units = adjustStock(bloodType, 1);
    save();
    toast(`Donor ${donor.name} dikonfirmasi. Stok ${bloodType} bertambah menjadi ${units} kantong.`, 'success');
    ui.rerender();
  },

  'donor-reject'({ id }) {
    const d = findDonor(id);
    if (!d) return;
    if (normalizeDonorStatus(d.status) === 'Sudah Donor') {
      toast(`Pendonor ${d.name} sudah berstatus "Sudah Donor" dan tidak dapat ditolak.`, 'error');
      return;
    }
    openModal({
      title: 'Tolak Pendonor',
      body: `
        <p>Status pendonor <strong>${esc(d.name)}</strong> akan diubah menjadi <strong>Ditolak</strong> dan stok darah tidak bertambah.</p>
        <form id="modalForm" data-form="donor-reject" data-id="${d.id}">
          <div class="form-group mb-0">
            <label>Alasan Penolakan *</label>
            <textarea name="rejectionReason" rows="3" class="form-control" required placeholder="Contoh: Kadar hemoglobin belum memenuhi syarat">${esc(d.rejectionReason || '')}</textarea>
          </div>
        </form>`,
      footer: `
        <button type="button" class="btn btn-default" data-dismiss="modal">Batal</button>
        <button type="submit" form="modalForm" class="btn btn-danger">Simpan Penolakan</button>`
    });
  },

  'donor-view'({ id }) {
    const d = findDonor(id);
    if (!d) return;
    const status = normalizeDonorStatus(d.status);
    openModal({
      title: 'Profil Pendonor',
      body: `
        <h5 class="mb-3">${esc(d.name)} <span class="badge badge-danger ml-1">${esc(d.bloodType || 'A+')}</span></h5>
        <dl class="row mb-0">
          <dt class="col-sm-5">NIK</dt><dd class="col-sm-7 nik-mono">${esc(d.nik)}</dd>
          <dt class="col-sm-5">Tanggal Lahir</dt><dd class="col-sm-7">${formatDateLong(d.birthDate)}</dd>
          <dt class="col-sm-5">Jenis Kelamin</dt><dd class="col-sm-7">${esc(d.gender)}</dd>
          <dt class="col-sm-5">Status</dt><dd class="col-sm-7">${donorBadge(status)}</dd>
          ${d.donorDate ? `<dt class="col-sm-5">Tanggal Donor</dt><dd class="col-sm-7 text-success">${formatDateLong(d.donorDate)}</dd>` : ''}
          ${status === 'Ditolak' && d.rejectionReason ? `<dt class="col-sm-5">Alasan Penolakan</dt><dd class="col-sm-7 text-danger">${esc(d.rejectionReason)}</dd>` : ''}
          <dt class="col-sm-5">Nomor HP</dt><dd class="col-sm-7">${esc(d.phone)}</dd>
          <dt class="col-sm-5">Alamat</dt><dd class="col-sm-7">${esc(d.address)}</dd>
        </dl>`,
      footer: `
        <button class="btn btn-default" data-dismiss="modal">Tutup</button>
        <button class="btn btn-info" data-action="donor-edit" data-id="${d.id}"><i class="fas fa-edit mr-1"></i> Edit Data</button>`
    });
  },

  'donor-edit'({ id }) {
    const d = findDonor(id);
    if (!d) return;
    const status = normalizeDonorStatus(d.status);
    openModal({
      title: 'Ubah Data Pendonor',
      size: 'lg',
      body: `
        <form id="modalForm" data-form="donor-edit" data-id="${d.id}">
          <div class="form-group">
            <label>Nama Lengkap *</label>
            <input type="text" name="name" class="form-control" required value="${esc(d.name)}" />
          </div>
          <div class="form-row">
            <div class="form-group col-md-6">
              <label>NIK *</label>
              <input type="text" name="nik" class="form-control nik-mono" required value="${esc(d.nik)}" />
            </div>
            <div class="form-group col-md-6">
              <label>Tanggal Lahir *</label>
              <input type="date" name="birthDate" class="form-control" required value="${esc(d.birthDate)}" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group col-md-6">
              <label>Jenis Kelamin</label>
              <select name="gender" class="custom-select">
                <option value="Laki-laki" ${d.gender === 'Laki-laki' ? 'selected' : ''}>Laki-laki</option>
                <option value="Perempuan" ${d.gender === 'Perempuan' ? 'selected' : ''}>Perempuan</option>
              </select>
            </div>
            <div class="form-group col-md-6">
              <label>Golongan Darah</label>
              <select name="bloodType" class="custom-select">
                ${BLOOD_TYPES.map(bt => `<option value="${bt}" ${(d.bloodType || 'A+') === bt ? 'selected' : ''}>${bt}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group col-md-4">
              <label>Status Pendonor</label>
              <select name="status" class="custom-select">
                ${DONOR_STATUSES.map(s => `<option value="${s}" ${status === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
            <div class="form-group col-md-4">
              <label>Tanggal Donor</label>
              <input type="date" name="donorDate" class="form-control" value="${esc(d.donorDate || '')}" />
            </div>
            <div class="form-group col-md-4">
              <label>Alasan Penolakan</label>
              <input type="text" name="rejectionReason" class="form-control" value="${esc(d.rejectionReason || '')}" placeholder="Isi jika ditolak" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group col-md-4">
              <label>Nomor HP</label>
              <input type="text" name="phone" class="form-control" value="${esc(d.phone)}" />
            </div>
            <div class="form-group col-md-8">
              <label>Alamat</label>
              <input type="text" name="address" class="form-control" value="${esc(d.address)}" />
            </div>
          </div>
        </form>`,
      footer: formFooter('Simpan Perubahan')
    });
  },

  'donor-delete'({ id }) {
    const d = findDonor(id);
    if (!d) return;
    confirmDialog({
      title: 'Hapus Data Pendonor?',
      message: `Hapus data pendonor <strong>${esc(d.name)}</strong>? Jumlah peserta pada kegiatan yang dipilihnya ikut berkurang. Tindakan ini tidak dapat dibatalkan.`,
      onConfirm() {
        // Lepas juga slot pendaftaran di kegiatan yang dipilih pendonor ini
        releaseEventSlot(d);
        state.donors = state.donors.filter(x => x.id !== d.id);
        save();
        toast(`Data pendonor ${d.name} dihapus.`, 'info');
        ui.rerender();
      }
    });
  },

  'donor-export'() {
    const rows = getFilteredDonors();
    if (!rows.length) {
      toast('Tidak ada data pendonor untuk diekspor.', 'error');
      return;
    }
    const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csv = [
      ['No', 'Nama', 'NIK', 'Tanggal Lahir', 'Jenis Kelamin', 'Golongan Darah', 'Status', 'Nomor HP', 'Alamat'].join(','),
      ...rows.map((r, i) => [
        i + 1, q(r.name), q(r.nik), q(formatDateShort(r.birthDate)), q(r.gender),
        q(r.bloodType || 'A+'), q(normalizeDonorStatus(r.status)), q(r.phone), q(r.address)
      ].join(','))
    ].join('\n');

    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'data-pendonor-bloodcare.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) { /* bila unduhan diblokir, pratinjau di bawah tetap bisa disalin */ }

    openModal({
      title: `Export Data Pendonor (${rows.length} data)`,
      size: 'lg',
      body: `
        <p class="text-muted">File CSV sudah diunduh. Kamu juga bisa menyalin isinya di bawah ini.</p>
        <textarea id="exportPreview" readonly rows="8" class="form-control nik-mono">${esc(csv)}</textarea>`,
      footer: `
        <button class="btn btn-default" data-action="donor-copy-csv"><i class="far fa-copy mr-1"></i> Salin CSV</button>
        <button class="btn btn-primary" data-dismiss="modal">Selesai</button>`
    });
  },

  'donor-copy-csv'() {
    const ta = document.getElementById('exportPreview');
    if (!ta) return;
    ta.select();
    document.execCommand('copy');
    toast('Teks CSV disalin ke clipboard.', 'success');
  }
};

export const forms = {
  'donor-reject'(fd, { id }) {
    const reason = String(fd.get('rejectionReason') || '').trim();
    if (!reason) {
      toast('Alasan penolakan wajib diisi.', 'error');
      return;
    }
    const idx = state.donors.findIndex(d => d.id === Number(id));
    if (idx === -1) return;
    if (normalizeDonorStatus(state.donors[idx].status) === 'Sudah Donor') {
      closeModal();
      toast(`Pendonor ${state.donors[idx].name} sudah berstatus "Sudah Donor" dan tidak dapat ditolak.`, 'error');
      return;
    }
    state.donors[idx] = { ...state.donors[idx], status: 'Ditolak', rejectionReason: reason };
    save();
    closeModal();
    toast(`Pendonor ${state.donors[idx].name} ditolak. Stok darah tidak berubah.`, 'success');
    ui.rerender();
  },

  'donor-edit'(fd, { id }) {
    const idx = state.donors.findIndex(d => d.id === Number(id));
    if (idx === -1) return;
    const donorId = state.donors[idx].id;

    const prev = state.donors[idx];
    const prevStatus = normalizeDonorStatus(prev.status);
    const prevBloodType = (prev.bloodType || 'A+').trim();
    const nextStatus = normalizeDonorStatus(fd.get('status'));
    const nextBloodType = String(fd.get('bloodType') || prevBloodType).trim();
    const rawDonorDate = String(fd.get('donorDate') || '').trim();
    const rejectionReason = String(fd.get('rejectionReason') || '').trim();
    const name = String(fd.get('name') || '').trim();
    const nik = String(fd.get('nik') || '').trim();
    const birthDate = String(fd.get('birthDate') || '').trim();
    const phone = String(fd.get('phone') || '').trim();

    // Validasi yang sama dengan form registrasi
    if (!name || !nik) { toast('Nama dan NIK wajib diisi.', 'error'); return; }
    if (state.donors.some(d => d.id !== donorId && String(d.nik).trim() === nik)) {
      toast('NIK sudah dipakai pendonor lain.', 'error'); return;
    }
    const age = calculateAge(birthDate);
    if (Number.isNaN(age) || age < 17 || age > 60) {
      toast('Usia pendonor harus minimal 17 tahun dan maksimal 60 tahun.', 'error'); return;
    }
    if (!/^[0-9]{10,15}$/.test(phone)) {
      toast('Nomor HP harus berupa angka dengan panjang 10 hingga 15 digit.', 'error'); return;
    }

    // Aturan status yang sama dengan tombol Konfirmasi / Tolak
    if (prevStatus === 'Ditolak' && nextStatus === 'Sudah Donor') {
      toast('Pendonor berstatus "Ditolak" tidak dapat diubah menjadi "Sudah Donor".', 'error'); return;
    }
    if (prevStatus === 'Sudah Donor' && nextStatus === 'Ditolak') {
      toast('Pendonor "Sudah Donor" tidak dapat diubah menjadi "Ditolak".', 'error'); return;
    }
    if (nextStatus === 'Ditolak' && !rejectionReason) {
      toast('Alasan penolakan wajib diisi untuk status "Ditolak".', 'error'); return;
    }

    state.donors[idx] = {
      ...prev,
      name, nik, birthDate,
      gender: fd.get('gender'),
      bloodType: nextBloodType,
      status: nextStatus,
      donorDate: nextStatus === 'Sudah Donor' ? (rawDonorDate || prev.donorDate || getTodayDateISO()) : '',
      rejectionReason: nextStatus === 'Ditolak' ? rejectionReason : '',
      phone,
      address: String(fd.get('address') || '').trim()
    };

    // Stok mengikuti status: masuk "Sudah Donor" = +1, keluar = -1 (tidak dobel),
    // dan bila golongan darah diganti saat sudah donor, 1 kantong dipindah ke golongan baru.
    if (prevStatus !== 'Sudah Donor' && nextStatus === 'Sudah Donor') {
      adjustStock(nextBloodType, 1);
    } else if (prevStatus === 'Sudah Donor' && nextStatus !== 'Sudah Donor') {
      adjustStock(prevBloodType, -1);
    } else if (prevStatus === 'Sudah Donor' && nextStatus === 'Sudah Donor' && prevBloodType !== nextBloodType) {
      adjustStock(prevBloodType, -1);
      adjustStock(nextBloodType, 1);
    }

    save();
    closeModal();
    toast(`Data pendonor "${name}" berhasil diperbarui.`, 'success');
    ui.rerender();
  }
};
