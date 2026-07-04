/**
 * blog-detail.js — Interactive behaviours for the Blog / Case Study detail page
 * Navbar theme toggle, contact form, accordions etc. are already handled
 * globally by main.js. This file only covers this page's widgets.
 *
 * The reading-mode toggle here follows the exact same pattern as blog.js
 * (checkbox + localStorage), and the "Related Blogs" cards reuse the same
 * bookmark behaviour as the blog listing / case studies pages.
 */

document.addEventListener('DOMContentLoaded', () => {
  initReadingModeToggle();
  initTocScrollSpy();
  initReadingProgress();
  initTocSearch();
  initRelatedBookmarks();
  initArticleActions();
});

/**
 * 1. Reading mode toggle — persisted like the blog listing page,
 *    but scoped to this page's body class / storage key.
 */
function initReadingModeToggle() {
  const toggle = document.getElementById('reading-mode-toggle');
  if (!toggle) return;

  if (localStorage.getItem('bd-reading-mode') === 'on') {
    toggle.checked = true;
    document.body.classList.add('bd-reading-mode');
  }

  toggle.addEventListener('change', () => {
    const isOn = toggle.checked;
    document.body.classList.toggle('bd-reading-mode', isOn);
    localStorage.setItem('bd-reading-mode', isOn ? 'on' : 'off');
  });
}

/**
 * 2. Scroll-spy — highlights the active Table of Contents link based
 *    on which article section is currently in view.
 */
function initTocScrollSpy() {
  const sections = document.querySelectorAll('.bd-content-section');
  const links = document.querySelectorAll('.bd-toc-link');
  if (!sections.length || !links.length) return;

  const linkFor = (id) => document.querySelector(`.bd-toc-link[data-target="${id}"]`);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const activeLink = linkFor(entry.target.id);
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
  );

  sections.forEach(section => observer.observe(section));

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.dataset.target;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/**
 * 3. Reading progress bar — tracks scroll position through the article body.
 */
function initReadingProgress() {
  const content = document.getElementById('bd-content');
  const fill = document.getElementById('bd-progress-fill');
  const percentLabel = document.getElementById('bd-progress-percent');
  if (!content || !fill || !percentLabel) return;

  const updateProgress = () => {
    const rect = content.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const totalScrollable = rect.height - viewportHeight + rect.top;
    const scrolled = -rect.top;

    let percent = totalScrollable > 0 ? (scrolled / totalScrollable) * 100 : 0;
    percent = Math.max(0, Math.min(100, percent));

    fill.style.width = `${percent}%`;
    percentLabel.textContent = `${Math.round(percent)}%`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
}

/**
 * 4. Table of Contents search — filters the TOC links by keyword.
 */
function initTocSearch() {
  const input = document.getElementById('bd-toc-search-input');
  const links = document.querySelectorAll('.bd-toc-link');
  if (!input || !links.length) return;

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    links.forEach(link => {
      const matches = !query || link.textContent.toLowerCase().includes(query);
      link.style.display = matches ? '' : 'none';
    });
  });
}

/**
 * 5. Bookmark toggle for the Related Blogs cards — same pattern as
 *    the blog listing / case studies pages.
 */
function initRelatedBookmarks() {
  const buttons = document.querySelectorAll('.bd-related-grid .bl-bookmark-btn');
  if (!buttons.length) return;

  const saved = new Set(JSON.parse(localStorage.getItem('bd-related-bookmarks') || '[]'));

  buttons.forEach(btn => {
    const card = btn.closest('.bl-card');
    const postId = card?.dataset.postId;
    if (!postId) return;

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
      localStorage.setItem('bd-related-bookmarks', JSON.stringify([...saved]));

      // TODO: replace with your real endpoint, e.g.
      // fetch(`/api/blog/${postId}/bookmark/`, { method: 'POST' });
    });
  });
}

/**
 * 6. Article-level actions — bookmark / share / print.
 */
function initArticleActions() {
  const bookmarkBtn = document.getElementById('bd-bookmark-btn');
  const shareBtn = document.getElementById('bd-share-btn');
  const printBtn = document.getElementById('bd-print-btn');

  bookmarkBtn?.addEventListener('click', () => {
    const isSaved = bookmarkBtn.classList.toggle('saved');
    localStorage.setItem('bd-article-bookmarked', isSaved ? 'on' : 'off');
    // TODO: replace with your real endpoint.
  });

  if (bookmarkBtn && localStorage.getItem('bd-article-bookmarked') === 'on') {
    bookmarkBtn.classList.add('saved');
  }

  shareBtn?.addEventListener('click', async () => {
    const shareData = {
      title: document.title,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // user cancelled the share sheet — no-op
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareData.url);
    }
  });

  printBtn?.addEventListener('click', () => {
    window.print();
  });
}