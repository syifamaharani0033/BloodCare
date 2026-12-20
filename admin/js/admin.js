// -----------------------------------------------------------------------
// Titik masuk halaman admin (AdminLTE): penjaga login, menu, routing
// -----------------------------------------------------------------------
import { loadFromLocalStorage } from '../../js/storage.js';
import { ui, runConfirm } from './ui.js';
import { renderDashboard } from './views/dashboard.js';
import * as donors from './views/donors.js';
import * as stock from './views/stock.js';
import * as events from './views/events.js';
import * as services from './views/services.js';
import * as info from './views/info.js';

const SESSION_KEY = 'bloodcare_session';   // sama dengan js/auth/auth.js (halaman depan)
const DATA_KEY = 'bloodcare_prototype_data_v1';

const PAGES = {
  dashboard: { title: 'Dashboard', icon: 'fas fa-tachometer-alt', render: renderDashboard },
  donors: { title: 'Data Pendonor', icon: 'fas fa-users', render: donors.renderDonors },
  stock: { title: 'Stok Darah', icon: 'fas fa-tint', render: stock.renderStock },
  events: { title: 'Jadwal Kegiatan', icon: 'fas fa-calendar-alt', render: events.renderEvents },
  services: { title: 'Kelola Layanan', icon: 'fas fa-hand-holding-heart', render: services.renderServices },
  info: { title: 'Informasi', icon: 'fas fa-info-circle', render: info.renderInfo }
};

const actions = {
  ...donors.actions, ...stock.actions, ...events.actions, ...services.actions, ...info.actions,
  'confirm-ok': () => runConfirm(),
  page({ key, page }) {
    ui.page[key] = Math.max(1, Number(page) || 1);
    renderContent();
  },
  logout() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (err) { /* abaikan */ }
    window.location.href = 'index.html';
  }
};

const forms = { ...donors.forms, ...stock.forms, ...events.forms, ...services.forms, ...info.forms };

// ---------- Penjaga login: hanya admin yang boleh membuka halaman ini ----------
function getAdminSession() {
  try {
    const u = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    return u && u.isLoggedIn && u.role === 'admin' ? u : null;
  } catch (err) {
    return null;
  }
}

function currentPage() {
  const key = window.location.hash.replace('#', '');
  return PAGES[key] ? key : 'dashboard';
}

function renderMenu(active) {
  document.getElementById('sideMenu').innerHTML = Object.entries(PAGES).map(([key, p]) => `
    <li class="nav-item">
      <a href="#${key}" class="nav-link ${key === active ? 'active' : ''}">
        <i class="nav-icon ${p.icon}"></i><p>${p.title}</p>
      </a>
    </li>`).join('');
}

export function renderContent() {
  const key = currentPage();
  const page = PAGES[key];
  document.getElementById('pageTitle').textContent = page.title;
  document.getElementById('crumb').textContent = page.title;
  document.title = `${page.title} | BloodCare Admin`;
  renderMenu(key);
  document.getElementById('content').innerHTML = page.render();
}

function init() {
  const admin = getAdminSession();
  if (!admin) {
    // Bukan admin / belum login: kembali ke website utama
    window.location.replace('index.html');
    return;
  }

  loadFromLocalStorage();
  ui.rerender = renderContent;
  document.getElementById('topUser').textContent = admin.name;
  document.getElementById('sideUser').textContent = admin.name;

  // Klik pada elemen ber-atribut data-action
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const fn = actions[el.dataset.action];
    if (!fn) return;
    e.preventDefault();
    fn(el.dataset, el);
  });

  // Submit form modal (atribut data-form)
  document.addEventListener('submit', e => {
    const form = e.target.closest('[data-form]');
    if (!form) return;
    e.preventDefault();
    const fn = forms[form.dataset.form];
    if (fn) fn(new FormData(form), form.dataset);
  });

  // Pencarian (mengetik langsung menyaring) dan filter
  document.addEventListener('input', e => {
    const el = e.target.closest('[data-search]');
    if (!el) return;
    const key = el.dataset.search;
    ui.search[key] = el.value;
    ui.page[key] = 1;
    renderContent();
    const box = document.getElementById(`search-${key}`);
    if (box) {
      box.focus();
      const n = box.value.length;
      try { box.setSelectionRange(n, n); } catch (err) { /* tipe input tidak mendukung */ }
    }
  });
  document.addEventListener('change', e => {
    const el = e.target.closest('[data-filter]');
    if (!el) return;
    ui.filter[el.dataset.filter] = el.value;
    ui.page.donors = 1;
    renderContent();
  });

  window.addEventListener('hashchange', renderContent);

  // Pendaftaran baru dari website (tab lain) langsung muncul di sini
  window.addEventListener('storage', e => {
    if (e.key === DATA_KEY) {
      loadFromLocalStorage();
      renderContent();
    }
  });

  renderContent();
}

init();
