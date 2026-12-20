// -----------------------------------------------------------------------
// Halaman Kegiatan dan Carousel
// -----------------------------------------------------------------------
import { state } from "../state.js";
import { registerDonorForEvent } from "./registration-core.js";
import { escapeHtml } from "../utils.js";
import { Icons } from "../components/icons.js";
import { showToast } from "../components/toast.js";
import { openModal, closeModal } from "../components/modal.js";
import { render } from "../app.js";

export function renderCarouselPage() {
  const camp =
    state.campaignSlides[state.campaignSlideIndex] || state.campaignSlides[0];
  const activeEvent = state.events[state.eventSlideIndex] ||
    state.events[0] || {
      id: 0,
      title: "Belum Ada Kegiatan Terjadwal",
      date: "-",
      time: "-",
      location: "-",
      quota: 0,
      registered: 0,
    };

  return `
    <main class="animate-fade-in max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <!-- Hero Banner Statis -->
      <section class="relative rounded-3xl overflow-hidden text-white shadow-lg">

        <video
          class="absolute inset-0 w-full h-full object-cover"
          src="vid/donorbloodcare.mp4"
          poster="img/donor2.jpg"
          autoplay
          muted
          loop
          playsinline
        ></video>

        <!-- Dark Overlay -->
        <div class="absolute inset-0 bg-slate-950/65"></div>

        <!-- Konten Banner -->
        <div class="relative z-10 min-h-[300px] sm:min-h-[360px] p-7 sm:p-12 flex flex-col justify-center">

          <div class="max-w-xl space-y-4">

            <!-- Label -->
            <span class="inline-block px-3 py-1 rounded-full bg-white/15 text-rose-200 text-xs font-semibold border border-white/20">
              Aksi Kemanusiaan
            </span>

            <!-- Judul -->
            <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Donor Darah, Selamatkan Sesama
            </h1>

            <!-- Deskripsi -->
            <p class="text-sm sm:text-base text-slate-100 leading-relaxed">
              Karena setiap tetes darah berarti untuk kehidupan.
            </p>

          </div>

        </div>
      </section>

      <!-- Kegiatan Terdekat -->
      <section class="space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-lg sm:text-xl font-bold text-slate-900">Kegiatan Terdekat</h2>
          <button
            onclick="openAllEventsModal()"
            class="text-xs sm:text-sm font-semibold text-slate-700 hover:text-rose-600 inline-flex items-center gap-1 transition"
          >
            <span>Lihat Semua</span>
            <span>→</span>
          </button>
        </div>

        <!-- Kartu Kegiatan Utama -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-start sm:items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200/80 text-slate-700 flex items-center justify-center shrink-0">
              ${Icons.calendar("w-7 h-7")}
            </div>
            <div class="space-y-1">
              <h3 class="font-bold text-slate-900 text-base sm:text-lg">
                ${escapeHtml(activeEvent.title)}
              </h3>
              <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500">
                <span class="inline-flex items-center gap-1">
                  ${Icons.calendar("w-3.5 h-3.5 text-slate-400")}
                  ${escapeHtml(activeEvent.date)} • ${escapeHtml(activeEvent.time)}
                </span>
                <span class="text-slate-300 hidden sm:inline">•</span>
                <span class="text-xs font-medium text-emerald-700">
                  ${activeEvent.registered}/${activeEvent.quota} peserta
                </span>
              </div>
              <p class="text-xs text-slate-400">${escapeHtml(activeEvent.location)}</p>
            </div>
          </div>

          <div class="flex items-center justify-end gap-2 shrink-0">
            ${
              activeEvent.id
                ? `
              <button
                onclick="openEventRegistrationModal(${activeEvent.id})"
                class="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-white text-xs sm:text-sm font-semibold transition shadow-2xs"
              >
                Daftar
              </button>
            `
                : ""
            }
          </div>
        </div>

        <!-- Dots Navigasi Kegiatan -->
        ${
          state.events.length > 1
            ? `
          <div class="flex items-center justify-center gap-2 pt-1">
            ${state.events
              .map(
                (ev, idx) => `
              <button
                onclick="setEventSlide(${idx})"
                aria-label="Kegiatan ${escapeHtml(ev.title)}"
                class="h-2 rounded-full transition-all ${idx === state.eventSlideIndex ? "w-6 bg-slate-800" : "w-2 bg-slate-300 hover:bg-slate-400"}"
              ></button>
            `,
              )
              .join("")}
          </div>
        `
            : ""
        }
      </section>
    </main>
  `;
}

export function nextCampaignSlide() {
  state.campaignSlideIndex =
    (state.campaignSlideIndex + 1) % state.campaignSlides.length;
  render();
}

export function setCampaignSlide(idx) {
  state.campaignSlideIndex = idx;
  render();
}

export function setEventSlide(idx) {
  state.eventSlideIndex = idx;
  render();
}

// Modal pendaftaran kegiatan dari halaman Carousel & Kegiatan Terdekat
export function openEventRegistrationModal(eventId) {
  const ev = state.events.find((e) => e.id === eventId);
  if (!ev) return;

  // 4. Batas kuota kegiatan: tombol daftar tetap ada, jika registered >= quota tampilkan pesan
  if ((Number(ev.registered) || 0) >= (Number(ev.quota) || 0)) {
    showToast("Kuota kegiatan sudah penuh", "error");
    return;
  }

  openModal(`
    <form onsubmit="submitEventRegistration(event, ${ev.id})" class="p-6 space-y-4">
      <div class="flex items-start justify-between">
        <div>
          <span class="text-xs font-semibold text-rose-600 uppercase">Pendaftaran Kegiatan</span>
          <h3 class="text-lg font-bold text-slate-900 mt-0.5">${escapeHtml(ev.title)}</h3>
          <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(ev.date)} • ${escapeHtml(ev.time)} • ${escapeHtml(ev.location)}</p>
        </div>
        <button type="button" onclick="closeModal()" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">${Icons.close("w-5 h-5")}</button>
      </div>

      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap Peserta *</label>
        <input type="text" name="participantName" required placeholder="Masukkan nama Anda" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-rose-500" />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">NIK *</label>
          <input type="text" name="participantNik" required inputmode="numeric" placeholder="Nomor Induk Kependudukan" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-rose-500" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Tanggal Lahir *</label>
          <input type="date" name="participantBirthDate" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-rose-500" />
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
          <select name="participantGender" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white outline-none focus:border-rose-500">
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Golongan Darah *</label>
          <select name="bloodType" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white outline-none focus:border-rose-500">
            ${["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((b) => `<option value="${b}">${b}</option>`).join("")}
          </select>
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Nomor HP *</label>
        <input type="tel" name="participantPhone" required placeholder="08xxxxxxxxxx" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-rose-500" />
      </div>

      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Alamat *</label>
        <input type="text" name="participantAddress" required placeholder="Alamat lengkap" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-rose-500" />
      </div>

      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold">Konfirmasi Daftar</button>
      </div>
    </form>
  `);
}

export function submitEventRegistration(event, eventId) {
  event.preventDefault();
  const fd = new FormData(event.target);
  const name = (fd.get("participantName") || "").trim();

  // Memakai logika yang sama dengan halaman Registrasi: data peserta disimpan
  // sebagai pendonor (muncul di Data Pendonor) dan jumlah peserta kegiatan bertambah.
  const result = registerDonorForEvent({
    eventId,
    name,
    nik: (fd.get("participantNik") || "").trim(),
    birthDate: (fd.get("participantBirthDate") || "").trim(),
    gender: fd.get("participantGender") || "Laki-laki",
    bloodType: (fd.get("bloodType") || "A+").trim(),
    phone: (fd.get("participantPhone") || "").trim(),
    address: (fd.get("participantAddress") || "").trim(),
  });

  if (!result.ok) {
    showToast(result.error, "error");
    return;
  }

  closeModal();
  showToast(
    `Terima kasih ${name}! Pendaftaran Anda pada "${result.event.title}" telah tercatat.`,
    "success",
  );
  render();
}

export function openAllEventsModal() {
  openModal(`
    <div class="p-6 space-y-4">
      <div class="flex items-start justify-between">
        <div>
          <h3 class="text-lg font-bold text-slate-900">Semua Jadwal Kegiatan Terdekat</h3>
          <p class="text-xs text-slate-500 mt-0.5">Pilih kegiatan donor darah yang ingin Anda ikuti.</p>
        </div>
        <button onclick="closeModal()" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">${Icons.close("w-5 h-5")}</button>
      </div>
      <div class="space-y-3">
        ${state.events
          .map(
            (ev) => `
          <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="font-bold text-slate-900 text-sm">${escapeHtml(ev.title)}</div>
              <div class="text-xs text-slate-600 mt-0.5">${escapeHtml(ev.date)} • ${escapeHtml(ev.time)}</div>
              <div class="text-xs text-slate-400 mt-0.5">${escapeHtml(ev.location)} (${ev.registered}/${ev.quota})</div>
            </div>
            <button onclick="closeModal(); openEventRegistrationModal(${ev.id})" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-rose-600 text-white text-xs font-semibold shrink-0 transition">
              Daftar
            </button>
          </div>
        `,
          )
          .join("")}
      </div>
    </div>
  `);
}
