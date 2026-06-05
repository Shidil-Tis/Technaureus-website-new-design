/**
 * testimonials.js — Interactive behaviours for the Testimonials page
 * Mirrors case_studies.js pattern with tm- prefixed IDs.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTmPagination();
});

/**
 * Pagination Controls
 */
function initTmPagination() {
  const prevBtn        = document.getElementById('tm-prev-page');
  const nextBtn        = document.getElementById('tm-next-page');
  const pagesContainer = document.getElementById('tm-pagination-pages');

  if (!pagesContainer) return;

  const pageButtons = pagesContainer.querySelectorAll('.tm-page-btn');
  let currentPage   = 1;
  const maxPage     = 10;

  function updatePagination(newPage) {
    currentPage = newPage;

    pageButtons.forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.getAttribute('data-page')) === currentPage);
    });

    if (prevBtn) prevBtn.disabled = (currentPage === 1);
    if (nextBtn) nextBtn.disabled = (currentPage === maxPage);

    const section = document.querySelector('.testimonials-section');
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