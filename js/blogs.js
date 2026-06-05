/**
 * blogs.js — Interactive behaviors for the Blogs page
 */

document.addEventListener('DOMContentLoaded', () => {
  initDropdownFilter();
  initReadingModeToggle();
  initPagination();
});

/**
 * 1. Industry Dropdown & Card Filtering
 */
function initDropdownFilter() {
  const dropdownWrapper = document.getElementById('industry-dropdown-wrapper');
  const dropdownBtn = document.getElementById('industry-dropdown-btn');
  const dropdownMenu = document.getElementById('industry-dropdown-menu');
  const selectedText = document.getElementById('selected-industry');
  const blogCards = document.querySelectorAll('.blog-card');

  if (!dropdownBtn || !dropdownMenu) return;

  // Toggle dropdown menu
  dropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdownWrapper.classList.contains('open');
    dropdownWrapper.classList.toggle('open');
    dropdownBtn.setAttribute('aria-expanded', !isOpen);
  });

  // Close dropdown menu when clicking outside
  document.addEventListener('click', (e) => {
    if (dropdownWrapper.classList.contains('open') && !dropdownWrapper.contains(e.target)) {
      dropdownWrapper.classList.remove('open');
      dropdownBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Dropdown items click handling (filtering)
  const dropdownItems = dropdownMenu.querySelectorAll('.dropdown-item');
  dropdownItems.forEach(item => {
    item.addEventListener('click', () => {
      const value = item.getAttribute('data-value');
      const text = item.textContent;

      // Update dropdown text & state
      selectedText.textContent = text;
      dropdownItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      dropdownWrapper.classList.remove('open');
      dropdownBtn.setAttribute('aria-expanded', 'false');

      // Filter cards
      filterBlogCards(value, blogCards);
    });
  });
}

function filterBlogCards(category, cards) {
  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    
    // Add a simple transition effect
    card.style.opacity = '0';
    card.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
      if (category === 'all' || cardCategory === category) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 50);
      } else {
        card.style.display = 'none';
      }
    }, 250);
  });
}

/**
 * 2. Reading Mode Toggle (Grid/List View Transition)
 */
function initReadingModeToggle() {
  const toggle = document.getElementById('reading-mode-toggle');
  const grid = document.getElementById('blogs-grid');

  if (!toggle || !grid) return;

  toggle.addEventListener('change', () => {
    if (toggle.checked) {
      grid.classList.add('reading-mode-active');
    } else {
      grid.classList.remove('reading-mode-active');
    }
  });
}

/**
 * 3. Pagination Controls Simulation
 */
function initPagination() {
  const prevBtn = document.getElementById('prev-page');
  const nextBtn = document.getElementById('next-page');
  const pagesContainer = document.getElementById('pagination-pages');
  
  if (!pagesContainer) return;
  
  const pageLinks = pagesContainer.querySelectorAll('.page-link');
  let currentPage = 1;
  const maxPage = 10;

  function updatePaginationUI(newPage) {
    currentPage = newPage;

    // Update link active state
    pageLinks.forEach(link => {
      const pageNum = parseInt(link.getAttribute('data-page'));
      if (pageNum === currentPage) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Disable/enable Previous & Next buttons
    if (prevBtn) prevBtn.disabled = (currentPage === 1);
    if (nextBtn) nextBtn.disabled = (currentPage === maxPage);

    // Scroll smoothly to top of blogs section
    const blogsSection = document.querySelector('.blogs-section');
    if (blogsSection) {
      blogsSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Bind clicks to individual page numbers
  pageLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const pageNum = parseInt(link.getAttribute('data-page'));
      if (!isNaN(pageNum) && pageNum !== currentPage) {
        updatePaginationUI(pageNum);
      }
    });
  });

  // Bind Previous button
  if (prevBtn) {
    prevBtn.disabled = true; // Initially on page 1
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        updatePaginationUI(currentPage - 1);
      }
    });
  }

  // Bind Next button
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentPage < maxPage) {
        updatePaginationUI(currentPage + 1);
      }
    });
  }
}
