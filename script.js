/* ===========================
   Axis — shared utilities
   Loaded by every page.
   =========================== */

/* Mobile nav toggle (also keeps aria-expanded in sync) */
function toggleNav() {
  const links = document.getElementById('nav-links');
  const btn = document.querySelector('.navbar__toggle');
  const isOpen = links.classList.toggle('open');
  if (btn) btn.setAttribute('aria-expanded', String(isOpen));
}

/* HTML-escape a string for safe interpolation */
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}