/**
 * case_study_detail.js — Behaviours for the single case study detail page
 *
 * Features:
 * 1. Reading mode toggle — adds .reading-mode-active to <article.csd-page>
 * 2. Share button — uses Web Share API with clipboard fallback
 * 3. Bookmark button — toggles filled/outlined state (UI-only; add persistence if needed)
 */

document.addEventListener('DOMContentLoaded', () => {
  initReadingMode();
  initShareButton();
  initBookmarkButton();
});

/* ─── 1. Reading Mode ─────────────────────────────────────── */
function initReadingMode() {
  const toggle  = document.getElementById('csd-reading-mode-toggle');
  const article = document.querySelector('.csd-page');

  if (!toggle || !article) return;

  toggle.addEventListener('change', () => {
    article.classList.toggle('reading-mode-active', toggle.checked);
  });
}

/* ─── 2. Share Button ─────────────────────────────────────── */
function initShareButton() {
  // Second button in .csd-share-group is the share icon
  const shareBtn = document.querySelectorAll('.csd-share-btn')[1];
  if (!shareBtn) return;

  shareBtn.addEventListener('click', async () => {
    const shareData = {
      title: document.title,
      url:   window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // user cancelled — no-op
      }
    } else {
      // Fallback: copy URL to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Link copied to clipboard!');
      } catch {
        showToast('Unable to copy link.');
      }
    }
  });
}

/* ─── 3. Bookmark Button ──────────────────────────────────── */
function initBookmarkButton() {
  const bookmarkBtn = document.querySelectorAll('.csd-share-btn')[0];
  if (!bookmarkBtn) return;

  bookmarkBtn.addEventListener('click', () => {
    const isBookmarked = bookmarkBtn.classList.toggle('bookmarked');
    const path = bookmarkBtn.querySelector('path');
    if (path) {
      path.setAttribute('fill', isBookmarked ? '#084b81' : 'none');
      path.setAttribute('stroke', isBookmarked ? '#084b81' : '#444');
    }
    showToast(isBookmarked ? 'Bookmarked!' : 'Bookmark removed.');
  });
}

/* ─── Toast helper ────────────────────────────────────────── */
function showToast(message) {
  const existing = document.querySelector('.csd-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'csd-toast';
  toast.textContent = message;

  Object.assign(toast.style, {
    position:        'fixed',
    bottom:          '1.5rem',
    left:            '50%',
    transform:       'translateX(-50%)',
    background:      '#084b81',
    color:           '#fff',
    padding:         '0.6rem 1.4rem',
    borderRadius:    '2rem',
    fontSize:        '0.8rem',
    fontFamily:      'inherit',
    zIndex:          '9999',
    boxShadow:       '0 4px 12px rgba(0,0,0,0.15)',
    pointerEvents:   'none',
    opacity:         '0',
    transition:      'opacity 0.25s ease',
  });

  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.opacity = '1'; });
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}