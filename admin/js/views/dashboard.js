// -----------------------------------------------------------------------
// Dashboard ringkasan
// -----------------------------------------------------------------------
import { state } from '../../../js/state.js';
import { normalizeDonorStatus } from '../../../js/utils.js';
import { esc, donorBadge, stockBadge } from '../ui.js';

function infoBox(icon, color, label, value, extra = '') {
  return `
    <div class="col-md-4 col-sm-6 col-12">
      <div class="info-box">
        <span class="info-box-icon bg-${color}"><i class="${icon}"></i></span>
        <div class="info-box-content">
          <span class="info-box-text">${label}</span>
          <span class="info-box-number">${value}</span>
          ${extra}
        </div>
      </div>
    </div>`;
}

function smallBox(color, value, label, icon, href) {
  return `
    <div class="col-lg-3 col-6">
      <div class="small-box bg-${color}">
        <div class="inner"><h3>${value}</h3><p>${label}</p></div>
        <div class="icon"><i class="${icon}"></i></div>
        <a href="${href}" class="small-box-footer">Kelola <i class="fas fa-arrow-circle-right"></i></a>
      </div>
    </div>`;
}

export function renderDashboard() {
  const count = status => state.donors.filter(d => normalizeDonorStatus(d.status) === status).length;
  const totalStock = state.bloodStock.reduce((sum, s) => sum + (Number(s.units) || 0), 0);
  const needAttention = state.bloodStock.filter(s => s.status === 'Menipis' || s.status === 'Habis').length;
  const lowest = state.bloodStock.length
    ? state.bloodStock.reduce((m, c) => ((Number(c.units) || 0) < (Number(m.units) || 0) ? c : m))
    : null;
  const participants = state.events.reduce((sum, e) => sum + (Number(e.registered) || 0), 0);
  const latest = state.donors.slice(0, 5);

  return `
    <div class="row">
      ${smallBox('info', state.donors.length, 'Total Pendonor', 'fas fa-users', '#donors')}
      ${smallBox('success', totalStock, `Total Stok Darah (${needAttention} golongan perlu perhatian)`, 'fas fa-tint', '#stock')}
      ${smallBox('warning', state.services.length, 'Layanan Aktif', 'fas fa-hand-holding-heart', '#services')}
      ${smallBox('danger', state.events.length, 'Kegiatan Terjadwal', 'fas fa-calendar-alt', '#events')}
    </div>

    <div class="row">
      ${infoBox('fas fa-tint', 'warning', 'Golongan Paling Menipis',
        lowest ? `${esc(lowest.bloodType)} <small>(${Number(lowest.units)} kantong)</small>` : '-')}
      ${infoBox('fas fa-user-friends', 'primary', 'Total Peserta Kegiatan', `${participants} <small>peserta</small>`)}
      ${infoBox('fas fa-check-circle', 'success', 'Sudah Donor', `${count('Sudah Donor')} <small>pendonor</small>`)}
      ${infoBox('fas fa-clipboard-list', 'info', 'Terdaftar', `${count('Terdaftar')} <small>pendonor</small>`)}
      ${infoBox('fas fa-hourglass-half', 'secondary', 'Menunggu Donor', `${count('Menunggu Donor')} <small>pendonor</small>`)}
      ${infoBox('fas fa-ban', 'danger', 'Ditolak', `${count('Ditolak')} <small>pendonor</small>`)}
    </div>

    <div class="row">
      <div class="col-lg-6">
        <div class="card card-primary card-outline">
          <div class="card-header">
            <h3 class="card-title">Pendonor Terbaru</h3>
            <div class="card-tools"><a href="#donors" class="btn btn-tool">Lihat semua</a></div>
          </div>
          <div class="card-body p-0">
            <table class="table table-sm mb-0">
              <tbody>
                ${latest.length ? latest.map(d => `
                  <tr>
                    <td><strong>${esc(d.name)}</strong><br><small class="text-muted">NIK: ${esc(d.nik)} &bull; ${esc(d.gender)}</small></td>
                    <td class="text-right">${donorBadge(normalizeDonorStatus(d.status))}</td>
                  </tr>`).join('') : '<tr><td class="text-center text-muted py-4">Belum ada pendonor terdaftar.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="card card-primary card-outline">
          <div class="card-header">
            <h3 class="card-title">Pantauan Stok Darah</h3>
            <div class="card-tools"><a href="#stock" class="btn btn-tool">Kelola stok</a></div>
          </div>
          <div class="card-body p-0">
            <table class="table table-sm mb-0">
              <tbody>
                ${state.bloodStock.length ? state.bloodStock.map(s => `
                  <tr>
                    <td><span class="badge badge-danger" style="font-size:.85rem">${esc(s.bloodType)}</span></td>
                    <td>${Number(s.units)} kantong</td>
                    <td class="text-right">${stockBadge(s.status)}</td>
                  </tr>`).join('') : '<tr><td class="text-center text-muted py-4">Belum ada data stok.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;
}
