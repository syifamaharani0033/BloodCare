// -----------------------------------------------------------------------
// Titik masuk: navigasi, render, dan fungsi global
// -----------------------------------------------------------------------
import { state } from './state.js';
import { loadFromLocalStorage } from './storage.js';
import { showToast } from './components/toast.js';
import { closeModal } from './components/modal.js';
import {
  renderFrontendNavbar,
  toggleMobileMenu
} from './components/navbar.js';
import { renderFrontendFooter } from './components/footer.js';
import { renderLandingPage, openStockPreviewModal } from './frontend/landing.js';
import {
  setTestimonial,
  prevPromoSlide,
  nextPromoSlide,
  setPromoSlide,
  prevTestimonial,
  nextTestimonial,
  renderPromoPage
} from './frontend/promo.js';
import { renderRegisterPage, handleDonorRegister, openTermsModal } from './frontend/register.js';
import {
  renderCarouselPage,
  nextCampaignSlide,
  setCampaignSlide,
  setEventSlide,
  openEventRegistrationModal,
  submitEventRegistration,
  openAllEventsModal
} from './frontend/carousel.js';
import { renderContactPage } from './frontend/contact.js';
import { renderLoginPage, togglePasswordVisibility } from './frontend/login.js';
import {
  isAdminUser,
  restoreSession,
  handleSocialLogin,
  handleUserLogin,
  logoutUser,
  handleLogout
} from './auth/auth.js';

export function switchMode(targetMode, targetPage = null) {
  const prevMode = state.mode;
  const prevFrontendPage = state.frontendPage;

  if (targetMode === 'backend') {
    // Backend admin sekarang berada di halaman terpisah (AdminLTE + Bootstrap)
    if (!isAdminUser()) {
      state.mode = 'frontend';
      state.frontendPage = prevFrontendPage || 'landing';
      state.mobileMenuOpen = false;
      showToast('Akses ditolak. Halaman ini hanya untuk administrator.', 'error');
      render();
      return;
    }
    window.location.href = 'admin.html' + (targetPage && targetPage !== 'dashboard' ? '#' + targetPage : '');
    return;
  }

  state.mode = 'frontend';
  if (targetPage) {
    state.frontendPage = targetPage;
  } else if (prevMode === 'backend') {
    state.frontendPage = 'landing';
  }
  state.mobileMenuOpen = false;
  state.backendSidebarOpen = false;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function render() {
  try {
    const root = document.getElementById('app-root');
    if (!root) return;

    let pageContent = '';
    if (state.frontendPage === 'landing') pageContent = renderLandingPage();
    else if (state.frontendPage === 'promo') pageContent = renderPromoPage();
    else if (state.frontendPage === 'register') pageContent = renderRegisterPage();
    else if (state.frontendPage === 'carousel') pageContent = renderCarouselPage();
    else if (state.frontendPage === 'contact') pageContent = renderContactPage();
    else if (state.frontendPage === 'login') pageContent = renderLoginPage();
    else pageContent = renderLandingPage();

    root.innerHTML = `
      ${renderFrontendNavbar()}
      <div class="flex-1 flex flex-col">
        ${pageContent}
      </div>
      ${renderFrontendFooter()}
    `;
  } catch (err) {
    console.error('Terjadi kesalahan saat merender antarmuka:', err);
    showToast('Terjadi kendala tampilan, silakan muat ulang halaman.', 'error');
  }
}

// Atribut onclick/onsubmit/oninput di dalam template HTML mencari fungsi di window.
// ES module tidak otomatis membuat fungsi global, jadi didaftarkan di sini.
Object.assign(window, {
  showToast,
  switchMode,
  setTestimonial,
  handleDonorRegister,
  prevPromoSlide,
  nextPromoSlide,
  setPromoSlide,
  prevTestimonial,
  nextTestimonial,
  toggleMobileMenu,
  nextCampaignSlide,
  setCampaignSlide,
  setEventSlide,
  togglePasswordVisibility,
  handleSocialLogin,
  handleUserLogin,
  logoutUser,
  handleLogout,
  closeModal,
  openStockPreviewModal,
  openEventRegistrationModal,
  submitEventRegistration,
  openAllEventsModal,
  openTermsModal
});

window.addEventListener('DOMContentLoaded', () => {
  loadFromLocalStorage();
  restoreSession();
  render();
});
