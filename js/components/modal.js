// -----------------------------------------------------------------------
// Modal generik
// -----------------------------------------------------------------------

export function openModal(innerHtml) {
  const backdrop = document.getElementById('modal-backdrop');
  const panel = document.getElementById('modal-panel');
  if (!backdrop || !panel) return;
  panel.innerHTML = innerHtml;
  backdrop.classList.remove('hidden');
  backdrop.classList.add('flex');
}

export function closeModal() {
  const backdrop = document.getElementById('modal-backdrop');
  const panel = document.getElementById('modal-panel');
  if (!backdrop || !panel) return;
  backdrop.classList.add('hidden');
  backdrop.classList.remove('flex');
  panel.innerHTML = '';
}

// Tutup modal ketika klik area backdrop di luar panel
document.addEventListener('click', (e) => {
  const backdrop = document.getElementById('modal-backdrop');
  if (e.target === backdrop) closeModal();
});

// Tutup modal dengan tombol Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
