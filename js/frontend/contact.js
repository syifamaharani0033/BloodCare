// -----------------------------------------------------------------------
// Halaman Kontak
// -----------------------------------------------------------------------

/**
 * Halaman Frontend #6: Informasi Kontak Resmi BloodCare
 */
export function renderContactPage() {
  return `
    <main class="animate-fade-in max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div class="text-center max-w-xl mx-auto">
        <span class="text-xs font-semibold uppercase tracking-wider text-rose-600">Informasi Resmi</span>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Kontak BloodCare</h1>
        <p class="text-sm text-slate-500 mt-1.5">
          Sumber informasi kontak resmi dan jam operasional layanan BloodCare.
        </p>
      </div>

      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <!-- Alamat & Kontak Langsung -->
          <div class="space-y-4">
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
              <div class="text-xs font-semibold text-slate-400 uppercase">Alamat Kantor</div>
              <div class="font-bold text-slate-900 mt-1">Jl. Margonda Raya No. 45, Depok</div>
            </div>

            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
              <div class="text-xs font-semibold text-slate-400 uppercase">Telepon</div>
              <div class="font-bold text-slate-900 mt-1">(021) 12345678</div>
            </div>

            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
              <div class="text-xs font-semibold text-slate-400 uppercase">WhatsApp</div>
              <div class="font-bold text-slate-900 mt-1">0812-3456-7890</div>
            </div>

          </div>

          <!-- Jam Operasional -->
          <div class="space-y-4">
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2.5">
              <div class="text-xs font-semibold text-slate-400 uppercase">Jam Operasional</div>
              <div class="flex items-center justify-between text-slate-800">
                <span class="font-semibold">Senin - Jumat</span>
                <span class="font-medium text-slate-600">08.00 - 17.00 WIB</span>
              </div>
              <div class="flex items-center justify-between text-slate-800 pt-2 border-t border-slate-200/60">
                <span class="font-semibold">Sabtu</span>
                <span class="font-medium text-slate-600">08.00 - 14.00 WIB</span>
              </div>
              <div class="flex items-center justify-between text-slate-800 pt-2 border-t border-slate-200/60">
                <span class="font-semibold">Minggu dan Hari Libur Nasional</span>
                <span class="font-semibold text-rose-600">Tutup</span>
              </div>
            </div>

            <!-- Email -->
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
              <div class="text-xs font-semibold text-slate-400 uppercase">Email</div>
              <div class="font-bold text-slate-900 mt-1">info@bloodcare.id</div>
            </div>

          </div>
        </div>

        <!-- Bantuan Pengguna -->
        <div class="pt-4 border-t border-slate-100 space-y-1">
          <h2 class="text-base font-bold text-slate-900">Bantuan Pengguna</h2>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Butuh bantuan terkait donor darah atau kegiatan donor? Silakan hubungi tim BloodCare melalui WhatsApp, telepon, atau email pada jam operasional.
          </p>
        </div>
      </div>
    </main>
  `;
}
