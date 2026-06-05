/**
 * life-at-tis.js — Interactive behaviours for the Life @ TIS page
 * Mirrors case-studies.js / portfolio.js pattern with lat- prefixed IDs.
 * Features: category filter dropdown, pagination, photo lightbox.
 */

document.addEventListener('DOMContentLoaded', () => {
  initLatDropdownFilter();
  initLatPagination();
  initLatLightbox();
});

/* ─────────────────────────────────────────────────────────── */
/*  1. Category Dropdown & Grid Filtering                      */
/* ─────────────────────────────────────────────────────────── */

function initLatDropdownFilter() {
  const dropdownWrapper = document.getElementById('lat-filter-dropdown-wrapper');
  const dropdownBtn     = document.getElementById('lat-filter-dropdown-btn');
  const dropdownMenu    = document.getElementById('lat-filter-dropdown-menu');
  const selectedText    = document.getElementById('lat-selected-filter');
  const items           = document.querySelectorAll('.lat-item');

  if (!dropdownBtn || !dropdownMenu) return;

  // Toggle open/close
  dropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdownWrapper.classList.contains('open');
    dropdownWrapper.classList.toggle('open');
    dropdownBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (dropdownWrapper.classList.contains('open') && !dropdownWrapper.contains(e.target)) {
      dropdownWrapper.classList.remove('open');
      dropdownBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Item selection
  dropdownMenu.querySelectorAll('.dropdown-item').forEach(option => {
    option.addEventListener('click', () => {
      const value = option.getAttribute('data-value');

      selectedText.textContent = option.textContent.trim();
      dropdownMenu.querySelectorAll('.dropdown-item').forEach(i => i.classList.remove('active'));
      option.classList.add('active');
      dropdownWrapper.classList.remove('open');
      dropdownBtn.setAttribute('aria-expanded', 'false');

      filterItems(value, items);
    });
  });
}

function filterItems(category, items) {
  items.forEach(item => {
    const itemCategory = item.getAttribute('data-category');
    const show = category === 'all' || itemCategory === category;

    // Fade out
    item.style.opacity   = '0';
    item.style.transform = 'scale(0.96)';

    setTimeout(() => {
      if (show) {
        item.style.display = 'flex';
        // Brief delay so display change renders before fade-in
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            item.style.opacity   = '1';
            item.style.transform = 'scale(1)';
          });
        });
      } else {
        item.style.display = 'none';
      }
    }, 200);
  });
}

/* ─────────────────────────────────────────────────────────── */
/*  2. Pagination                                              */
/* ─────────────────────────────────────────────────────────── */

function initLatPagination() {
  const prevBtn        = document.getElementById('lat-prev-page');
  const nextBtn        = document.getElementById('lat-next-page');
  const pagesContainer = document.getElementById('lat-pagination-pages');

  if (!pagesContainer) return;

  const pageButtons = pagesContainer.querySelectorAll('.cs-page-btn');
  let currentPage   = 1;
  const maxPage     = 10;

  function updatePagination(newPage) {
    currentPage = newPage;

    pageButtons.forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.getAttribute('data-page')) === currentPage);
    });

    if (prevBtn) prevBtn.disabled = (currentPage === 1);
    if (nextBtn) nextBtn.disabled = (currentPage === maxPage);

    const section = document.querySelector('.lat-section');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  }

  pageButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const page = parseInt(btn.getAttribute('data-page'));
      if (!isNaN(page) && page !== currentPage) updatePagination(page);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) updatePagination(currentPage - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentPage < maxPage) updatePagination(currentPage + 1);
    });
  }
}

/* ─────────────────────────────────────────────────────────── */
/*  3. Photo Lightbox                                          */
/* ─────────────────────────────────────────────────────────── */

function initLatLightbox() {
  // Build lightbox DOM
  const overlay = document.createElement('div');
  overlay.className = 'lat-lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Photo lightbox');

  overlay.innerHTML = `
    <div class="lat-lightbox-inner">
      <button class="lat-lightbox-close" aria-label="Close lightbox">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <img class="lat-lightbox-img" src="" alt="">
      <p class="lat-lightbox-caption"></p>
    </div>
  `;

  document.body.appendChild(overlay);

  const closeBtn    = overlay.querySelector('.lat-lightbox-close');
  const lightboxImg = overlay.querySelector('.lat-lightbox-img');
  const lightboxCap = overlay.querySelector('.lat-lightbox-caption');

  function openLightbox(src, alt, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCap.textContent = caption;
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  // Open on item click
  document.querySelectorAll('.lat-item').forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      const img     = item.querySelector('.lat-img');
      const caption = item.querySelector('.lat-caption');
      if (img) openLightbox(img.src, img.alt, caption ? caption.textContent : '');
    });
  });

  // Close handlers
  closeBtn.addEventListener('click', closeLightbox);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeLightbox();
  });
}