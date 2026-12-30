// -----------------------------------------------------------------------
// Halaman Promosi / Layanan
// -----------------------------------------------------------------------
import { state } from "../state.js";
import { escapeHtml } from "../utils.js";
import { Icons } from "../components/icons.js";
import { render } from "../app.js";

export function renderPromoPage() {
  const slide =
    state.promoSlides[state.promoSlideIndex] || state.promoSlides[0];
  const testi =
    state.testimonials[state.promoTestimonialIndex] || state.testimonials[0];

  const advantages = [
    {
      title: "Aman & Terpercaya",
      icon: Icons.shield("w-6 h-6"),
      accent: "text-rose-600 bg-rose-50",
    },
    {
      title: "Proses Mudah",
      icon: Icons.bolt("w-6 h-6"),
      accent: "text-amber-600 bg-amber-50",
    },
    {
      title: "Membantu Sesama",
      icon: Icons.heart("w-6 h-6"),
      accent: "text-sky-600 bg-sky-50",
    },
    {
      title: "Dapat Benefit",
      icon: Icons.gift("w-6 h-6"),
      accent: "text-emerald-600 bg-emerald-50",
    },
  ];

  return `
    <main class="animate-fade-in max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-14">
      <!-- Carousel Banner Utama -->
      <section class="relative rounded-3xl overflow-hidden text-white shadow-lg border border-slate-200">

        <!-- Background Gambar -->
        <div
          class="absolute inset-0 bg-cover bg-center"
          style="background-image: url('${slide.image}');"
        ></div>

        <!-- Dark Overlay -->
        <div class="absolute inset-0 bg-black/60"></div>

        <!-- Konten Carousel -->
        <div class="relative z-10 min-h-[290px] sm:min-h-[340px] px-12 sm:px-16 py-12 flex flex-col items-center justify-center text-center">

          <span class="relative z-10 inline-block px-3 py-1 rounded-full bg-rose-600/90 text-white text-xs font-semibold mb-3">
            ${escapeHtml(slide.badge)}
          </span>
          <h1 class="relative z-10 text-2xl sm:text-4xl font-extrabold tracking-tight max-w-2xl">
            ${escapeHtml(slide.title)}
          </h1>
          <p class="relative z-10 text-slate-200 text-sm sm:text-base mt-2.5 max-w-xl">
            ${escapeHtml(slide.subtitle)}
          </p>
          <button
            onclick="switchMode('frontend', '${escapeHtml(slide.target || "register")}')"
            class="relative z-10 mt-6 px-6 py-3 rounded-xl bg-slate-900 hover:bg-rose-600 text-white text-sm font-semibold transition shadow-md"
          >
            ${escapeHtml(slide.cta)}
          </button>

          <!-- Tombol Kiri / Kanan -->
          <button
            onclick="prevPromoSlide()"
            aria-label="Slide Sebelumnya"
            class="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow transition z-20"
          >
            ${Icons.chevronLeft("w-5 h-5")}
          </button>
          <button
            onclick="nextPromoSlide()"
            aria-label="Slide Berikutnya"
            class="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow transition z-20"
          >
            ${Icons.chevronRight("w-5 h-5")}
          </button>

          <!-- Indikator Dots -->
          <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
            ${state.promoSlides
              .map(
                (_, idx) => `
              <button
                onclick="setPromoSlide(${idx})"
                aria-label="Pilih slide ${idx + 1}"
                class="h-2.5 rounded-full transition-all ${idx === state.promoSlideIndex ? "w-7 bg-white" : "w-2.5 bg-white/45 hover:bg-white/75"}"
              ></button>
            `,
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- Mengapa Donor di BloodCare? -->
      <section class="space-y-7">
        <h2 class="text-2xl sm:text-3xl font-bold text-center text-slate-900">
          Mengapa Donor di BloodCare?
        </h2>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          ${advantages
            .map(
              (item) => `
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-2xs hover:shadow-md hover:border-rose-200 transition flex flex-col items-center text-center">
              <div class="w-12 h-12 rounded-2xl ${item.accent} flex items-center justify-center mb-3.5">
                ${item.icon}
              </div>
              <h3 class="font-bold text-slate-900 text-sm sm:text-base">${item.title}</h3>
            </div>
          `,
            )
            .join("")}
        </div>
      </section>

      <!-- Layanan Kami -->
      <section class="space-y-6">
        <h2 class="text-2xl sm:text-3xl font-bold text-center text-slate-900">
          Layanan Kami
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${state.services
            .map(
              (s) => `
            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1.5">
              <h3 class="font-bold text-slate-900">${escapeHtml(s.name)}</h3>
              <p class="text-sm text-slate-600">${escapeHtml(s.description)}</p>
              <p class="text-xs text-slate-500">Jadwal: ${escapeHtml(s.schedule || "-")}</p>
              <p class="text-xs text-slate-500">Lokasi: ${escapeHtml(s.location || "-")}</p>
            </div>
          `,
            )
            .join("")}
        </div>
      </section>

      <!-- Informasi & Edukasi -->
      <section class="space-y-6">
        <h2 class="text-2xl sm:text-3xl font-bold text-center text-slate-900">
          Informasi & Edukasi
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${state.informations
            .map(
              (info) => `
            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1.5">
              <span class="text-xs font-semibold text-rose-600">${escapeHtml(info.category)}</span>
              <h3 class="font-bold text-slate-900">${escapeHtml(info.title)}</h3>
              <p class="text-sm text-slate-600">${escapeHtml(info.summary)}</p>
            </div>
          `,
            )
            .join("")}
        </div>
      </section>
      
      <!-- Testimoni Pendonor -->
      <section class="space-y-6">
        <h2 class="text-2xl sm:text-3xl font-bold text-center text-slate-900">
          Testimoni Pendonor
        </h2>

        <div class="max-w-2xl mx-auto">
          <div class="flex items-center gap-3">
            <button
              onclick="prevTestimonial()"
              aria-label="Testimoni Sebelumnya"
              class="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 transition"
            >
              ${Icons.chevronLeft("w-4 h-4")}
            </button>

            <div class="flex-1 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs flex items-center gap-4 sm:gap-5 animate-fade-in">
              <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0">
                <svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                </svg>
              </div>
              <div class="space-y-1.5">
                <p class="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
                  ${escapeHtml(testi.quote)}
                </p>
                <p class="text-xs sm:text-sm font-bold text-slate-900">
                  — ${escapeHtml(testi.author)}
                </p>
              </div>
            </div>

            <button
              onclick="nextTestimonial()"
              aria-label="Testimoni Berikutnya"
              class="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 transition"
            >
              ${Icons.chevronRight("w-4 h-4")}
            </button>
          </div>

          <!-- Indikator Dots Testimoni -->
          <div class="flex items-center justify-center gap-2 mt-4">
            ${state.testimonials
              .map(
                (_, idx) => `
              <button
                onclick="setTestimonial(${idx})"
                aria-label="Testimoni ${idx + 1}"
                class="h-2 rounded-full transition-all ${idx === state.promoTestimonialIndex ? "w-6 bg-slate-800" : "w-2 bg-slate-300 hover:bg-slate-400"}"
              ></button>
            `,
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- Tentang BloodCare (Visi, Misi, dan Tujuan Aplikasi) -->
      <section id="tentang-bloodcare" class="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
        <div class="text-center max-w-2xl mx-auto space-y-1.5">
          <span class="text-xs font-semibold uppercase tracking-wider text-rose-600">Profil Platform</span>
          <h2 class="text-2xl sm:text-3xl font-bold text-slate-900">Tentang BloodCare</h2>
          <p class="text-sm text-slate-600 leading-relaxed">
            BloodCare adalah sistem informasi donor darah yang menghubungkan pendonor, jadwal kegiatan donor, pemantauan stok darah, serta verifikasi status donor secara transparan.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 class="font-bold text-slate-900">Visi</h3>
            <p class="text-slate-600 leading-relaxed">
              Mewujudkan ekosistem donor darah yang mudah diakses, aman, dan berkelanjutan untuk menyelamatkan lebih banyak nyawa.
            </p>
          </div>
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 class="font-bold text-slate-900">Misi</h3>
            <p class="text-slate-600 leading-relaxed">
              Menyediakan pendaftaran pendonor yang terstruktur, informasi kegiatan dan stok darah yang jelas, serta alur verifikasi donor yang akuntabel.
            </p>
          </div>
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 class="font-bold text-slate-900">Tujuan Aplikasi</h3>
            <p class="text-slate-600 leading-relaxed">
              Mempermudah masyarakat mendaftar dan memantau status donor sekaligus membantu petugas mengelola data pendonor, kegiatan, dan stok darah.
            </p>
          </div>
        </div>
      </section>
    </main>
  `;
}

export function prevPromoSlide() {
  state.promoSlideIndex =
    (state.promoSlideIndex - 1 + state.promoSlides.length) %
    state.promoSlides.length;
  render();
}

export function nextPromoSlide() {
  state.promoSlideIndex =
    (state.promoSlideIndex + 1) % state.promoSlides.length;
  render();
}

export function setPromoSlide(idx) {
  state.promoSlideIndex = idx;
  render();
}

export function prevTestimonial() {
  state.promoTestimonialIndex =
    (state.promoTestimonialIndex - 1 + state.testimonials.length) %
    state.testimonials.length;
  render();
}

export function nextTestimonial() {
  state.promoTestimonialIndex =
    (state.promoTestimonialIndex + 1) % state.testimonials.length;
  render();
}

export function setTestimonial(idx) {
  state.promoTestimonialIndex = idx;
  render();
}
