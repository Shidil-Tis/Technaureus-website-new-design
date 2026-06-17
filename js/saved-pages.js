/**
 * saved-pages.js — Filter behavior for the Saved Pages page
 */

document.addEventListener('DOMContentLoaded', () => {
  initSavedPagesTabs();
});

/**
 * Tab Filter: shows only the saved cards belonging to the selected
 * category, and shows an empty-state message when a category has
 * no saved items.
 */
function initSavedPagesTabs() {
  const tabs = document.querySelectorAll('.sp-tab');
  const cards = document.querySelectorAll('.sp-card');
  const emptyStates = document.querySelectorAll('.sp-empty');

  if (!tabs.length) return;

  function applyFilter(filter) {
    let anyVisible = false;

    cards.forEach(card => {
      const isMatch = card.dataset.filterGroup === filter;
      card.style.display = isMatch ? '' : 'none';
      if (isMatch) anyVisible = true;
    });

    emptyStates.forEach(empty => {
      const isThisFilter = empty.dataset.filterGroup === filter;
      empty.style.display = (isThisFilter && !anyVisible) ? 'flex' : 'none';
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      applyFilter(tab.dataset.filter);
    });
  });

  // Apply the initial filter based on whichever tab starts active
  const initialTab = document.querySelector('.sp-tab.active') || tabs[0];
  applyFilter(initialTab.dataset.filter);
}