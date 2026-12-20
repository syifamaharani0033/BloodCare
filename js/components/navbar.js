// -----------------------------------------------------------------------
// Navbar frontend dan top mode switcher
// -----------------------------------------------------------------------
import { state } from '../state.js';
import { escapeHtml } from '../utils.js';
import { Icons } from './icons.js';
import { isAdminUser } from '../auth/auth.js';
import { render } from '../app.js';

export function renderFrontendNavbar() {
  const canAccessBackend = isAdminUser();
  const navItems = [
    { id: 'landing', label: 'Beranda' },
    { id: 'promo', label: 'Layanan' },
    { id: 'carousel', label: 'Kegiatan' },
    { id: 'contact', label: 'Kontak' }
  ];

  return `
    <header class="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <!-- Brand Logo -->
        <button onclick="switchMode('frontend', 'landing')" class="flex items-center gap-2.5 text-left group focus:outline-none">
          <span class="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-sm group-hover:bg-rose-700 transition">
            ${Icons.drop('w-5 h-5')}
          </span>
          <span class="text-xl font-extrabold tracking-tight text-slate-900">
            Blood<span class="text-rose-600">Care</span>
          </span>
        </button>

        <!-- Desktop Menu -->
        <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          ${navItems.map(item => {
            const isActive = !item.matchPage && state.frontendPage === item.id;
            return `
              <button
                onclick="switchMode('frontend', '${item.id}')"
                class="py-1 transition relative ${isActive ? 'text-rose-600 font-semibold' : 'hover:text-slate-900'}"
              >
                ${item.label}
                ${isActive ? '<span class="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-600 rounded-full"></span>' : ''}
              </button>
            `;
          }).join('')}
        </nav>

        <!-- Action Buttons -->
        <div class="hidden md:flex items-center gap-2.5">
          ${canAccessBackend ? `
            <button
              onclick="switchMode('backend', 'dashboard')"
              class="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition"
            >
              Dashboard Admin
            </button>
          ` : ''}
          <button
            onclick="switchMode('frontend', 'login')"
            class="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition shadow-xs"
          >
            ${state.user.isLoggedIn ? 'Akun Saya' : 'Login'}
          </button>
          ${state.user.isLoggedIn ? `
            <button
              onclick="logoutUser()"
              class="px-3.5 py-2 rounded-xl text-xs font-semibold border border-rose-200 text-rose-700 hover:bg-rose-50 transition"
            >
              Logout
            </button>
          ` : ''}
        </div>

        <!-- Mobile Hamburger -->
        <button
          onclick="toggleMobileMenu()"
          aria-label="Buka Menu"
          class="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition"
        >
          ${state.mobileMenuOpen ? Icons.close('w-6 h-6') : Icons.menu('w-6 h-6')}
        </button>
      </div>

      <!-- Mobile Drawer Menu -->
      ${state.mobileMenuOpen ? `
        <div class="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-2 animate-fade-in">
          ${navItems.map(item => `
            <button
              onclick="switchMode('frontend', '${item.id}')"
              class="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium ${!item.matchPage && state.frontendPage === item.id ? 'bg-rose-50 text-rose-700 font-semibold' : 'text-slate-700 hover:bg-slate-50'}"
            >
              ${item.label}
            </button>
          `).join('')}
          <div class="pt-2 border-t border-slate-100 grid ${canAccessBackend ? 'grid-cols-2' : 'grid-cols-1'} gap-2">
            ${canAccessBackend ? `
              <button
                onclick="switchMode('backend', 'dashboard')"
                class="px-3 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                Mode Backend
              </button>
            ` : ''}
            <button
              onclick="switchMode('frontend', 'login')"
              class="px-3 py-2.5 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800"
            >
              ${state.user.isLoggedIn ? 'Akun Saya' : 'Login User'}
            </button>
          </div>
          ${state.user.isLoggedIn ? `
            <button
              onclick="logoutUser()"
              class="w-full px-3 py-2.5 rounded-xl text-xs font-semibold border border-rose-200 text-rose-700 hover:bg-rose-50"
            >
              Logout (${escapeHtml(state.user.role)})
            </button>
          ` : ''}
        </div>
      ` : ''}
    </header>
  `;
}

export function toggleMobileMenu() {
  state.mobileMenuOpen = !state.mobileMenuOpen;
  render();
}