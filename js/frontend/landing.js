// -----------------------------------------------------------------------
// Halaman Landing
// -----------------------------------------------------------------------
import { state } from "../state.js";
import {
  escapeHtml,
  getTodayDateISO,
  formatDateLong,
  normalizeDonorStatus,
  getDonorStatusBadgeClass,
  normalizeDonorRecord,
  getStockBadgeClass,
} from "../utils.js";
import { Icons } from "../components/icons.js";
import { openModal } from "../components/modal.js";
import { isAdminUser } from "../auth/auth.js";

export function renderLandingPage() {
  const totalUnits = state.bloodStock.reduce(
    (acc, item) => acc + (Number(item.units) || 0),
    0,
  );

  const servicesCards = [
    {
      title: "Info Layanan",
      subtitle: "Kenali BloodCare lebih dekat",
      icon: Icons.info("w-7 h-7 text-rose-600"),
      action: "switchMode('frontend', 'promo')",
    },
    {
      title: "Cek Jadwal Kegiatan",
      subtitle: "Kegiatan",
      icon: Icons.calendar("w-7 h-7 text-sky-600"),
      action: "switchMode('frontend', 'carousel')",
    },
    {
      title: "Cek Stok Darah",
      subtitle: "Secara Real-Time",
      icon: Icons.chart("w-7 h-7 text-emerald-600"),
      action: "openStockPreviewModal()",
    },
  ];

  return `
    <main class="animate-fade-in">
      <!-- Hero Section -->
      <section class="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-sky-50/60 border-b border-slate-200/70">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold border border-rose-200">
              ${Icons.heart("w-3.5 h-3.5 text-rose-600")}
              Aksi Kemanusiaan & Kesehatan Terpercaya
            </div>
            <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Setetes Darah, <span class="text-rose-600">Sejuta Harapan</span>
            </h1>
            <p class="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Mari bersama selamatkan nyawa melalui donor darah!
            </p>
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                onclick="switchMode('frontend', 'register')"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm shadow-lg shadow-rose-600/20 transition transform hover:-translate-y-0.5"
              >
                Donor Sekarang →
              </button>
              <button
                onclick="switchMode('frontend', 'promo')"
                class="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm border border-slate-200 transition"
              >
                Pelajari Layanan
              </button>
            </div>

            <!-- Ringkasan Cepat Terhubung Backend -->
            <div class="pt-4 grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0">
              <div class="bg-white/90 border border-slate-200/80 rounded-xl p-3 text-center lg:text-left shadow-2xs">
                <div class="text-lg sm:text-xl font-extrabold text-slate-900">${state.donors.length}</div>
                <div class="text-[11px] text-slate-500 font-medium">Pendonor Terdaftar</div>
              </div>
              <div class="bg-white/90 border border-slate-200/80 rounded-xl p-3 text-center lg:text-left shadow-2xs">
                <div class="text-lg sm:text-xl font-extrabold text-rose-600">${totalUnits}</div>
                <div class="text-[11px] text-slate-500 font-medium">Kantong Darah</div>
              </div>
              <div class="bg-white/90 border border-slate-200/80 rounded-xl p-3 text-center lg:text-left shadow-2xs">
                <div class="text-lg sm:text-xl font-extrabold text-sky-600">${state.events.length}</div>
                <div class="text-[11px] text-slate-500 font-medium">Kegiatan Aktif</div>
              </div>
            </div>
          </div>

          <!-- Ilustrasi Donor Darah (Sisi Kanan Hero) -->
          <div class="lg:col-span-5 flex justify-center">
            <div class="relative w-full max-w-sm bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xl shadow-slate-200/50">
              <div class="absolute -top-3 -right-3 bg-rose-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow">
                BloodCare
              </div>
              <div class="aspect-square rounded-2xl overflow-hidden relative">
                <img
                  src="img/logo.jpeg"
                  alt="Kegiatan donor darah"
                  class="w-full h-full object-cover rounded-2xl"
                />
                <span class="absolute bottom-4 left-0 right-0 text-center text-xs font-semibold text-red drop-shadow-lg">
                  Peduli Sesama • Aman & Terukur
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Layanan Kami (3 Kartu Utama Sesuai Wireframe) -->
      <section class="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div class="text-center max-w-xl mx-auto mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-slate-900">Layanan Kami</h2>
          <p class="text-sm text-slate-500 mt-1.5">
            Layanan terbaik untuk mendukung kegiatan donor darah
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          ${servicesCards
            .map(
              (card) => `
            <button
              onclick="${card.action}"
              class="group bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-rose-200 transition text-center flex flex-col items-center justify-center focus:outline-none"
            >
              <div class="w-14 h-14 rounded-2xl bg-slate-50 group-hover:bg-rose-50 border border-slate-200/70 flex items-center justify-center mb-4 transition">
                ${card.icon}
              </div>
              <h3 class="font-bold text-slate-900 text-base group-hover:text-rose-600 transition">
                ${card.title}
              </h3>
              <p class="text-xs sm:text-sm text-slate-500 mt-1">
                ${card.subtitle}
              </p>
            </button>
          `,
            )
            .join("")}
        </div>
      </section>

      <!-- Banner Ajakan Donor Darah -->
      <section class="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 sm:gap-8">
          <div class="w-full md:w-56 aspect-[4/3] rounded-2xl overflow-hidden shrink-0 border border-slate-200/70">
            <img
              src="img/donor4.jpg"
              alt="Aksi donor darah"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="flex-1 text-center md:text-left space-y-2">
            <h3 class="text-xl sm:text-2xl font-bold text-slate-900">Ayo Donor Darah Sekarang!</h3>
            <p class="text-sm sm:text-base text-slate-600">
              Karena satu tindakan kecil, bisa berarti besar bagi orang lain.
            </p>
          </div>
          <div class="shrink-0">
            <button
              onclick="switchMode('frontend', 'register')"
              class="px-6 py-3 rounded-xl bg-slate-900 hover:bg-rose-600 text-white text-sm font-semibold transition shadow-sm"
            >
              Daftar Sekarang
            </button>
          </div>
        </div>
      </section>

      <!-- Kartu Status Pendonor Saya (Frontend User) -->
      ${renderDonorStatusCardSection()}
    </main>
  `;
}

/**
 * Merender bagian kartu "Status Pendonor Saya" sesuai status login dan role pengguna
 */
function renderDonorStatusCardSection() {
  // Admin tidak perlu menampilkan kartu Status Pendonor Saya di frontend
  if (state.user && state.user.role === "admin") {
    return "";
  }

  // Guest (belum login) tidak boleh melihat data pribadi pendonor maupun riwayat/alasan penolakan
  if (!state.user || !state.user.isLoggedIn || state.user.role !== "user") {
    return `
      <section class="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <span class="text-xs font-semibold uppercase tracking-wider text-rose-600">Pantauan Layanan</span>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-900">Status Pendonor Saya</h2>
            <p class="text-sm text-slate-600">
              Login untuk melihat status pendonor dan riwayat donor Anda.
            </p>
          </div>
          <button
            onclick="switchMode('frontend', 'login')"
            class="px-6 py-3 rounded-xl bg-slate-900 hover:bg-rose-600 text-white text-sm font-semibold transition shadow-xs shrink-0"
          >
            Login
          </button>
        </div>
      </section>
    `;
  }

  const normalizedDonors = state.donors.map(normalizeDonorRecord);
  const userEmail = (state.user.email || "").toLowerCase();
  const userNameLower = (state.user.name || "").trim().toLowerCase();
  // Prioritas: pendaftaran yang dibuat saat akun ini login (ownerEmail), lalu nama yang
  // persis sama. Tidak lagi memakai potongan email agar data orang lain tidak bocor.
  const matchedDonor =
    normalizedDonors.find((d) => userEmail && d.ownerEmail === userEmail) ||
    normalizedDonors.find(
      (d) =>
        !d.ownerEmail &&
        userNameLower &&
        d.name.trim().toLowerCase() === userNameLower,
    );

  return `
    <section class="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <span class="text-xs font-semibold uppercase tracking-wider text-rose-600">Pantauan Layanan</span>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">Status Pendonor Saya</h2>
          </div>
          <button
            onclick="switchMode('frontend', 'register')"
            class="text-xs font-semibold text-rose-600 hover:underline self-start sm:self-auto"
          >
            + Daftar Pendonor Baru
          </button>
        </div>

        ${
          matchedDonor
            ? (() => {
                const st = normalizeDonorStatus(matchedDonor.status);
                return `
            <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="text-xs text-slate-500 font-medium">Nama Pendonor</div>
                  <div class="text-base sm:text-lg font-bold text-slate-900">${escapeHtml(matchedDonor.name)}</div>
                </div>
                <span class="inline-flex px-3 py-1 rounded-full text-xs font-semibold border ${getDonorStatusBadgeClass(st)}">
                  Status: ${escapeHtml(st)}
                </span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm">
                <div class="bg-white rounded-xl p-3.5 border border-slate-200/80">
                  <span class="text-xs text-slate-500 block">Golongan Darah</span>
                  <span class="font-bold text-rose-600 text-base">${escapeHtml(matchedDonor.bloodType || "A+")}</span>
                </div>
                <div class="bg-white rounded-xl p-3.5 border border-slate-200/80">
                  <span class="text-xs text-slate-500 block">Status Pendonor</span>
                  <span class="font-semibold text-slate-900">${escapeHtml(st)}</span>
                </div>
              </div>

              ${
                st === "Sudah Donor"
                  ? `
                <div class="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-emerald-900">
                  <span class="font-semibold">Tanggal Donor:</span> ${formatDateLong(matchedDonor.donorDate || getTodayDateISO())}
                </div>
              `
                  : ""
              }

              ${
                st === "Ditolak"
                  ? `
                <div class="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-900">
                  <span class="font-semibold">Alasan Penolakan:</span> ${escapeHtml(matchedDonor.rejectionReason || "Belum memenuhi syarat donor darah.")}
                </div>
              `
                  : ""
              }
            </div>
          `;
              })()
            : `
          <div class="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span>Data pendonor untuk akun <strong>${escapeHtml(state.user.name)}</strong> belum terdaftar. Silakan mendaftar terlebih dahulu.</span>
            <button
              onclick="switchMode('frontend', 'register')"
              class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shrink-0 transition"
            >
              Daftar Sekarang
            </button>
          </div>
        `
        }
      </div>
    </section>
  `;
}

// Modal tambahan: Cek Stok Darah Real-Time dari Landing Page
export function openStockPreviewModal() {
  openModal(`
    <div class="p-6 space-y-4">
      <div class="flex items-start justify-between">
        <div>
          <span class="text-xs font-semibold text-emerald-600 uppercase">Pemantauan Langsung</span>
          <h3 class="text-xl font-bold text-slate-900 mt-0.5">Stok Darah Real-Time</h3>
        </div>
        <button onclick="closeModal()" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">${Icons.close("w-5 h-5")}</button>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        ${state.bloodStock
          .map(
            (s) => `
          <div class="p-3 rounded-2xl border border-slate-200 bg-slate-50/60 text-center">
            <div class="text-lg font-extrabold text-slate-900">${escapeHtml(s.bloodType)}</div>
            <div class="text-xs font-semibold text-slate-600">${Number(s.units)} Kantong</div>
            <span class="mt-1.5 inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStockBadgeClass(s.status)}">${escapeHtml(s.status)}</span>
          </div>
        `,
          )
          .join("")}
      </div>
      <div class="flex flex-wrap justify-end gap-2 pt-2">
        ${
          isAdminUser()
            ? `
          <button onclick="closeModal(); switchMode('backend', 'stock')" class="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700">
            Kelola di Backend
          </button>
        `
            : ""
        }
        <button onclick="closeModal(); switchMode('frontend', 'register')" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold">
          Donor Sekarang →
        </button>
      </div>
    </div>
  `);
}
