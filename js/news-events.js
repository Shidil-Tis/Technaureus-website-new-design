/**
 * news-events.js — Interactive behaviors for the News & Events page
 */

document.addEventListener('DOMContentLoaded', () => {
  initYearDropdown();
  initViewAll();
});

/**
 * 1. Year Dropdown & Card Filtering
 */
function initYearDropdown() {
  const dropdownWrapper = document.getElementById('year-dropdown-wrapper');
  const dropdownBtn = document.getElementById('year-dropdown-btn');
  const dropdownMenu = document.getElementById('year-dropdown-menu');
  const selectedText = document.getElementById('selected-year');
  const newsCards = document.querySelectorAll('.ne-news-card');

  if (!dropdownBtn || !dropdownMenu) return;

  // Toggle dropdown
  dropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdownWrapper.classList.contains('open');
    dropdownWrapper.classList.toggle('open');
    dropdownBtn.setAttribute('aria-expanded', !isOpen);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (dropdownWrapper.classList.contains('open') && !dropdownWrapper.contains(e.target)) {
      dropdownWrapper.classList.remove('open');
      dropdownBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Filter on item click
  const items = dropdownMenu.querySelectorAll('.dropdown-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      const value = item.getAttribute('data-value');
      const text = item.textContent;

      selectedText.textContent = value === 'all' ? 'Year' : text;
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      dropdownWrapper.classList.remove('open');
      dropdownBtn.setAttribute('aria-expanded', 'false');

      filterNewsCards(value, newsCards);
    });
  });
}

function filterNewsCards(year, cards) {
  cards.forEach(card => {
    const cardYear = card.getAttribute('data-year');

    card.style.opacity = '0';
    card.style.transform = 'scale(0.95)';

    setTimeout(() => {
      if (year === 'all' || cardYear === year) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        }, 50);
      } else {
        card.style.display = 'none';
      }
    }, 250);
  });
}

/**
 * 2. View All Button
 */
function initViewAll() {
  const viewAllBtn = document.querySelector('.ne-view-all-btn');
  if (!viewAllBtn) return;

  viewAllBtn.addEventListener('click', () => {
    // Show all hidden cards (in a real implementation this would load more via API)
    const hiddenCards = document.querySelectorAll('.ne-news-card[style*="display: none"]');
    hiddenCards.forEach(card => {
      card.style.display = 'flex';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    });

    // If no hidden cards, just animate the button
    if (hiddenCards.length === 0) {
      viewAllBtn.textContent = 'All Loaded';
      viewAllBtn.disabled = true;
      viewAllBtn.style.opacity = '0.5';
    }
  });
}