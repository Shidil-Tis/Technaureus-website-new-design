/**
 * case-studies-revamp.js — Interactive behaviours for the Case Studies listing page
 * Navbar theme toggle, contact form, accordions etc. are already handled
 * globally by main.js. This file only covers this page's widgets.
 *
 * This is a static/standalone page (no Django backend behind it yet), so
 * filtering happens client-side against the sample cards' data-industry /
 * data-topics attributes rather than round-tripping through the server the
 * way blog.js does with ?category=&page=. When this page gets integrated
 * into the Django project, swap initIndustryFilter/initTopicPills back to
 * the URL-navigation pattern used in blog.js so results stay server-rendered.
 */

document.addEventListener('DOMContentLoaded', () => {
  initIndustryFilter();
  initTopicPills();
  initBookmarks();
  initReadingModeToggle();
  initSearchBar();
  initUserControls();
  initPaginationStub();
});

/**
 * Shared filter state
 */
const csrFilterState = {
  industry: 'all',
  topic: 'all',
};

function applyCsrFilters() {
  const cards = document.querySelectorAll('#bl-case-study-grid .bl-card');
  let visibleCount = 0;

  cards.forEach(card => {
    const industry = card.dataset.industry || 'all';
    const topics = (card.dataset.topics || '').split(' ').filter(Boolean);

    const industryMatch = csrFilterState.industry === 'all' || industry === csrFilterState.industry;
    const topicMatch = csrFilterState.topic === 'all' || topics.includes(csrFilterState.topic);

    const isVisible = industryMatch && topicMatch;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  toggleEmptyState(visibleCount === 0);
}

function toggleEmptyState(isEmpty) {
  const grid = document.getElementById('bl-case-study-grid');
  if (!grid) return;

  let emptyEl = grid.querySelector('.bl-empty-state');
  if (isEmpty) {
    if (!emptyEl) {
      emptyEl = document.createElement('p');
      emptyEl.className = 'bl-empty-state';
      emptyEl.textContent = 'No case studies found.';
      grid.appendChild(emptyEl);
    }
  } else if (emptyEl) {
    emptyEl.remove();
  }
}

/**
 * 1. Industry filter dropdown (hero row)
 */
function initIndustryFilter() {
  const wrapper = document.getElementById('bl-filter-dropdown');
  const toggle = document.getElementById('bl-filter-toggle');
  const menu = document.getElementById('bl-filter-menu');
  const selectedLabel = document.getElementById('bl-filter-selected');
  if (!wrapper || !toggle || !menu) return;

  const items = menu.querySelectorAll('.bl-filter-item');

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    wrapper.classList.toggle('open');
    toggle.setAttribute('aria-expanded', wrapper.classList.contains('open'));
  });

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) {
      wrapper.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      selectedLabel.textContent = item.textContent;

      csrFilterState.industry = item.dataset.industry || 'all';
      applyCsrFilters();

      wrapper.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * 2. Topic pills (topics bar)
 */
function initTopicPills() {
  const pills = document.querySelectorAll('.bl-pill');
  if (!pills.length) return;

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      csrFilterState.topic = pill.dataset.topic || 'all';
      applyCsrFilters();
    });
  });
}

/**
 * 3. Bookmark toggle per card
 * There's no bookmark model/endpoint yet, so this is purely client-side.
 * Wire the fetch() call up to your real bookmark endpoint when ready.
 */
function initBookmarks() {
  const buttons = document.querySelectorAll('.bl-bookmark-btn');
  if (!buttons.length) return;

  const saved = new Set(JSON.parse(localStorage.getItem('csr-bookmarks') || '[]'));

  buttons.forEach((btn, index) => {
    const card = btn.closest('.bl-card');
    const postId = card ? (card.dataset.postId || `case-study-${index}`) : `case-study-${index}`;

    if (saved.has(postId)) {
      btn.classList.add('saved');
    }

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const isSaved = btn.classList.toggle('saved');

      if (isSaved) {
        saved.add(postId);
      } else {
        saved.delete(postId);
      }
      localStorage.setItem('csr-bookmarks', JSON.stringify([...saved]));

      // TODO: replace with your real endpoint, e.g.
      // fetch(`/api/case-studies/${postId}/bookmark/`, { method: 'POST' });
    });
  });
}

/**
 * 4. Reading mode toggle — persisted like the navbar theme toggle
 */
function initReadingModeToggle() {
  const toggle = document.getElementById('reading-mode-toggle');
  if (!toggle) return;

  if (localStorage.getItem('csr-reading-mode') === 'on') {
    toggle.checked = true;
    document.body.classList.add('bl-reading-mode');
  }

  toggle.addEventListener('change', () => {
    const isOn = toggle.checked;
    document.body.classList.toggle('bl-reading-mode', isOn);
    localStorage.setItem('csr-reading-mode', isOn ? 'on' : 'off');
  });
}

/**
 * 5. Search bar — client-side text match against title/description
 *    since there's no backend to hit yet.
 */
function initSearchBar() {
  const form = document.getElementById('bl-search-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[name="search"]');
    const query = (input?.value || '').trim().toLowerCase();

    const cards = document.querySelectorAll('#bl-case-study-grid .bl-card');
    let visibleCount = 0;

    cards.forEach(card => {
      const title = card.querySelector('.bl-card-title')?.textContent.toLowerCase() || '';
      const text = card.querySelector('.bl-card-text')?.textContent.toLowerCase() || '';
      const matchesQuery = !query || title.includes(query) || text.includes(query);

      const industry = card.dataset.industry || 'all';
      const topics = (card.dataset.topics || '').split(' ').filter(Boolean);
      const industryMatch = csrFilterState.industry === 'all' || industry === csrFilterState.industry;
      const topicMatch = csrFilterState.topic === 'all' || topics.includes(csrFilterState.topic);

      const isVisible = matchesQuery && industryMatch && topicMatch;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    toggleEmptyState(visibleCount === 0);
  });
}

/**
 * 6. User controls (profile / notifications) — placeholder handlers.
 *    Wire these up to real routes/dropdowns once available.
 */
function initUserControls() {
  const profileBtn = document.getElementById('bl-profile-btn');
  const notifBtn = document.getElementById('bl-notif-btn');

  profileBtn?.addEventListener('click', () => {
    // TODO: open profile menu / navigate to account page
  });

  notifBtn?.addEventListener('click', () => {
    // TODO: open notifications panel
  });
}

/**
 * 7. Pagination — purely visual state on this static page (no real pages
 *    of data yet). Swap for real navigation once wired to the backend.
 */
function initPaginationStub() {
  const pageButtons = document.querySelectorAll('#csr-pagination-pages .cs-page-btn');
  const prevBtn = document.getElementById('csr-prev-page');
  const nextBtn = document.getElementById('csr-next-page');
  if (!pageButtons.length) return;

  pageButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      pageButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const pageNumbers = Array.from(pageButtons).map(b => Number(b.dataset.page));
      const currentPage = Number(btn.dataset.page);
      prevBtn.disabled = currentPage === Math.min(...pageNumbers);
      nextBtn.disabled = currentPage === Math.max(...pageNumbers);
    });
  });
}