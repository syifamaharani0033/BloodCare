// -----------------------------------------------------------------------
// Halaman Registrasi Pendonor
// -----------------------------------------------------------------------
import { state } from '../state.js';
import { registerDonorForEvent } from './registration-core.js';
import { escapeHtml } from '../utils.js';
import { Icons } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { openModal } from '../components/modal.js';
import { isAdminUser } from '../auth/auth.js';

export function renderRegisterPage() {
  const availableEvents = state.events.filter(ev =>
    (Number(ev.registered) || 0) < (Number(ev.quota) || 0)
  );

  if (!availableEvents.length) {
    return `
      <main class="animate-fade-in max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-9 text-center">
          <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4">
            ${Icons.calendar('w-7 h-7')}
          </div>
          <h1 class="text-2xl font-extrabold text-slate-900">Belum Ada Jadwal Donor</h1>
          <p class="text-sm text-slate-500 mt-2">
            Pendaftaran pendonor hanya dapat dilakukan ketika ada jadwal dengan kuota tersedia.
          </p>
          <button
            type="button"
            onclick="switchMode('frontend', 'carousel')"
            class="mt-6 px-5 py-3 rounded-xl bg-slate-900 hover:bg-rose-600 text-white text-sm font-semibold transition"
          >
            Lihat Jadwal Kegiatan →
          </button>
        </div>
      </main>
    `;
  }

  return `
    <main class="animate-fade-in max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-9">
        <!-- Header Form -->
        <div class="text-center mb-8">
          <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3">
            ${Icons.drop('w-7 h-7')}
          </div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Registrasi Pendonor</h1>
          <p class="text-sm text-slate-500 mt-1">
            Isi data diri Anda untuk mendaftar sebagai pendonor.
          </p>
        </div>

        <!-- Notifikasi Berhasil (Muncul Setelah Submit Valid) -->
        <div id="register-success-banner" class="hidden mb-6"></div>

        <!-- Form Registrasi -->
        <form id="donor-register-form" onsubmit="handleDonorRegister(event)" class="space-y-5">
          <!-- Jadwal Donor -->
          <div>
            <label for="donor-event" class="block text-sm font-semibold text-slate-800 mb-1.5">
              Pilih Jadwal Donor <span class="text-rose-600">*</span>
            </label>
            <select
              id="donor-event"
              name="eventId"
              required
              class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 outline-none text-sm transition bg-white text-slate-700"
            >
              <option value="">Pilih jadwal donor</option>
              ${availableEvents.map(ev => `
                <option value="${ev.id}">
                  ${escapeHtml(ev.title)} — ${escapeHtml(ev.date)} • ${escapeHtml(ev.time)}
                </option>
              `).join('')}
            </select>
            <p class="text-xs text-slate-500 mt-1.5">
              Hanya jadwal dengan kuota tersedia yang ditampilkan.
            </p>
          </div>

          <!-- Nama Lengkap -->
          <div>
            <label for="donor-name" class="block text-sm font-semibold text-slate-800 mb-1.5">
              Nama Lengkap <span class="text-rose-600">*</span>
            </label>
            <input
              type="text"
              id="donor-name"
              name="name"
              required
              placeholder="Masukkan nama lengkap"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 outline-none text-sm transition"
            />
          </div>

          <!-- NIK -->
          <div>
            <label for="donor-nik" class="block text-sm font-semibold text-slate-800 mb-1.5">
              NIK <span class="text-rose-600">*</span>
            </label>
            <input
              type="text"
              id="donor-nik"
              name="nik"
              required
              placeholder="Masukkan NIK"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 outline-none text-sm transition"
            />
          </div>

          <!-- Tanggal Lahir & Golongan Darah -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="donor-birthdate" class="block text-sm font-semibold text-slate-800 mb-1.5">
                Tanggal Lahir <span class="text-rose-600">*</span>
              </label>
              <input
                type="date"
                id="donor-birthdate"
                name="birthDate"
                required
                class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 outline-none text-sm transition text-slate-700"
              />
            </div>

            <div>
              <label for="donor-bloodtype" class="block text-sm font-semibold text-slate-800 mb-1.5">
                Golongan Darah <span class="text-rose-600">*</span>
              </label>
              <select
                id="donor-bloodtype"
                name="bloodType"
                required
                class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 outline-none text-sm transition bg-white text-slate-700"
              >
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
          </div>

          <!-- Jenis Kelamin -->
          <div>
            <span class="block text-sm font-semibold text-slate-800 mb-2">
              Jenis Kelamin <span class="text-rose-600">*</span>
            </span>
            <div class="flex items-center gap-6">
              <label class="inline-flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="Laki-laki"
                  checked
                  class="w-4 h-4 text-rose-600 border-slate-300 focus:ring-rose-500"
                />
                <span>Laki-laki</span>
              </label>
              <label class="inline-flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="Perempuan"
                  class="w-4 h-4 text-rose-600 border-slate-300 focus:ring-rose-500"
                />
                <span>Perempuan</span>
              </label>
            </div>
          </div>

          <!-- Nomor HP -->
          <div>
            <label for="donor-phone" class="block text-sm font-semibold text-slate-800 mb-1.5">
              Nomor HP <span class="text-rose-600">*</span>
            </label>
            <input
              type="tel"
              id="donor-phone"
              name="phone"
              required
              placeholder="Masukkan nomor HP"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 outline-none text-sm transition"
            />
          </div>

          <!-- Alamat -->
          <div>
            <label for="donor-address" class="block text-sm font-semibold text-slate-800 mb-1.5">
              Alamat <span class="text-rose-600">*</span>
            </label>
            <input
              type="text"
              id="donor-address"
              name="address"
              required
              placeholder="Masukkan alamat lengkap"
              class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 outline-none text-sm transition"
            />
          </div>

          <!-- Persetujuan Syarat & Ketentuan -->
          <div class="pt-1">
            <label class="inline-flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                id="donor-agree"
                name="agree"
                required
                class="mt-0.5 w-4 h-4 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
              />
              <span>
                Saya setuju dengan
                <button
                  type="button"
                  onclick="openTermsModal()"
                  class="underline font-semibold text-slate-800 hover:text-rose-600 transition"
                >
                  syarat dan ketentuan
                </button>
              </span>
            </label>
          </div>

          <!-- Tombol Submit -->
          <button
            type="submit"
            class="w-full py-3.5 px-6 rounded-xl bg-slate-800 hover:bg-rose-600 text-white font-semibold text-sm sm:text-base shadow-sm transition cursor-pointer"
          >
            Daftar Sekarang
          </button>
        </form>
      </div>
    </main>
  `;
}

export function handleDonorRegister(event) {
  event.preventDefault();
  const form = event.target;
  const fd = new FormData(form);

  const name = (fd.get('name') || '').trim();
  const nik = (fd.get('nik') || '').trim();
  const birthDate = (fd.get('birthDate') || '').trim();
  const bloodType = (fd.get('bloodType') || 'A+').trim();
  const gender = fd.get('gender') || 'Laki-laki';
  const phone = (fd.get('phone') || '').trim();
  const address = (fd.get('address') || '').trim();
  const agreed = fd.get('agree');
  const eventId = String(fd.get('eventId') || '');

  if (!eventId || !name || !nik || !birthDate || !phone || !address || !agreed) {
    showToast('Mohon lengkapi seluruh kolom registrasi dan setujui syarat & ketentuan.', 'error');
    return;
  }

  const result = registerDonorForEvent({ eventId, name, nik, birthDate, bloodType, gender, phone, address });
  if (!result.ok) {
    showToast(result.error, 'error');
    return;
  }
  const selectedEvent = result.event;
  showToast(`Registrasi berhasil! ${name} telah masuk ke data pendonor (Status: Terdaftar).`, 'success');

  const successBox = document.getElementById('register-success-banner');
  if (successBox) {
    successBox.className = 'mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm space-y-2 animate-fade-in';
    successBox.innerHTML = `
      <div class="flex items-center gap-2 font-bold">
        ${Icons.checkCircle('w-5 h-5 text-emerald-600 shrink-0')}
        <span>Pendaftaran Pendonor Berhasil Disimpan</span>
      </div>
      <p class="text-xs sm:text-sm text-emerald-800">
        <strong>${escapeHtml(name)}</strong> (NIK: ${escapeHtml(nik)}, Gol. Darah: ${escapeHtml(bloodType)}, Status: Terdaftar) telah terdaftar.
      </p>
      <p class="text-emerald-700 text-xs">
        Jadwal: ${escapeHtml(selectedEvent.title)} • ${escapeHtml(selectedEvent.date)} • ${escapeHtml(selectedEvent.time)}
      </p>
      <p class="text-emerald-700 text-xs">Alamat: ${escapeHtml(address)} • HP: ${escapeHtml(phone)}</p>
      <div class="pt-2 flex flex-wrap gap-2">
        ${isAdminUser() ? `
          <button
            type="button"
            onclick="switchMode('backend', 'donors')"
            class="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition"
          >
            Lihat di Data Pendonor (Backend) →
          </button>
        ` : state.user.isLoggedIn ? `
          <button
            type="button"
            onclick="switchMode('frontend', 'landing')"
            class="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition"
          >
            Lihat Status Pendonor Saya →
          </button>
        ` : `
          <button
            type="button"
            onclick="switchMode('frontend', 'landing')"
            class="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition"
          >
            Kembali ke Beranda →
          </button>
        `}
      </div>
    `;
    successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  form.reset();
}

export function openTermsModal() {
  openModal(`
    <div class="p-6 space-y-4">
      <div class="flex items-start justify-between">
        <h3 class="text-lg font-bold text-slate-900">Syarat &amp; Ketentuan Pendonor</h3>
        <button onclick="closeModal()" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">${Icons.close('w-5 h-5')}</button>
      </div>
      <ul class="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600">
        <li>Berusia 17–60 tahun dan dalam kondisi sehat jasmani serta rohani.</li>
        <li>Berat badan minimal 45 kg dengan tekanan darah dan kadar hemoglobin memenuhi syarat medis.</li>
        <li>Data identitas yang dimasukkan digunakan untuk keperluan administrasi dan layanan donor darah BloodCare.</li>
      </ul>
      <div class="flex justify-end pt-2">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">Mengerti</button>
      </div>
    </div>
  `);
}
