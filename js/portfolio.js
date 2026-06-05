/**
 * portfolio.js — Interactive behaviours for the Portfolio page
 * Mirrors case-studies.js pattern with pf- prefixed IDs to avoid collisions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initPfDropdownFilter();
  initPfPagination();
});

/**
 * 1. Industry Dropdown & Card Filtering
 */
function initPfDropdownFilter() {
  const dropdownWrapper = document.getElementById('pf-industry-dropdown-wrapper');
  const dropdownBtn     = document.getElementById('pf-industry-dropdown-btn');
  const dropdownMenu    = document.getElementById('pf-industry-dropdown-menu');
  const selectedText    = document.getElementById('pf-selected-industry');
  const cards           = document.querySelectorAll('.pf-card');
  const dividers        = document.querySelectorAll('.pf-divider');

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
  dropdownMenu.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      const value = item.getAttribute('data-value');

      selectedText.textContent = item.textContent.trim();
      dropdownMenu.querySelectorAll('.dropdown-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      dropdownWrapper.classList.remove('open');
      dropdownBtn.setAttribute('aria-expanded', 'false');

      filterCards(value, cards, dividers);
    });
  });
}

function filterCards(category, cards, dividers) {
  // Hide all dividers first; we'll show them as needed
  dividers.forEach(d => d.style.display = 'none');

  const visibleCards = [];

  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    const show = category === 'all' || cardCategory === category;

    card.style.opacity   = '0';
    card.style.transform = 'scale(0.97)';

    setTimeout(() => {
      if (show) {
        card.style.display = 'flex';
        visibleCards.push(card);
        setTimeout(() => {
          card.style.opacity   = '1';
          card.style.transform = 'scale(1)';
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        }, 50);
      } else {
        card.style.display = 'none';
      }
    }, 200);
  });

  // Re-insert dividers between visible cards after filter settles
  setTimeout(() => {
    // Re-query visible cards after display changes
    const nowVisible = Array.from(cards).filter(c => c.style.display !== 'none');
    dividers.forEach((divider, i) => {
      // Show divider if there's a visible card after it
      if (i < nowVisible.length - 1) {
        divider.style.display = 'block';
      }
    });
  }, 300);
}

/**
 * 2. Pagination Controls
 */
function initPfPagination() {
  const prevBtn        = document.getElementById('pf-prev-page');
  const nextBtn        = document.getElementById('pf-next-page');
  const pagesContainer = document.getElementById('pf-pagination-pages');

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

    const section = document.querySelector('.pf-section');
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