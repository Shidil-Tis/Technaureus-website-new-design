/**
 * navbar.js
 * Handles mega dropdown open/close and tab switching.
 * Called from main.js after components are loaded.
 *
 * Export: initNavbarBehavior()
 */

export function initNavbarBehavior() {
  const header       = document.querySelector('.navbar-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinks     = document.getElementById('navbar-links');
  const themeToggle  = document.getElementById('theme-toggle');

  if (!header) return;

  // ─── Scroll effect ────────────────────────────────────────────
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // ─── Mobile menu toggle ───────────────────────────────────────
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // ─── Theme toggle ─────────────────────────────────────────────
  if (themeToggle) {
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-theme');
    }
    themeToggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark-theme');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // ─── Mega dropdown ────────────────────────────────────────────
  const megaItems = document.querySelectorAll('.nav-item--mega');

  megaItems.forEach(item => {
    const trigger = item.querySelector('.nav-link--btn');
    const dropdown = item.querySelector('.mega-dropdown');
    if (!trigger || !dropdown) return;

    // Desktop: hover open
    let hoverTimer;

    item.addEventListener('mouseenter', () => {
      clearTimeout(hoverTimer);
      if (window.innerWidth > 1024) openMega(item, trigger);
    });

    item.addEventListener('mouseleave', () => {
      if (window.innerWidth > 1024) {
        hoverTimer = setTimeout(() => closeMega(item, trigger), 120);
      }
    });

    // Mobile / click: toggle
    trigger.addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        const isOpen = item.classList.contains('is-open');
        closeAllMegas();
        if (!isOpen) openMega(item, trigger);
      } else {
        // Desktop click also toggles
        const isOpen = item.classList.contains('is-open');
        closeAllMegas();
        if (!isOpen) openMega(item, trigger);
      }
    });

    // Tab switching inside dropdown
    const tabs = dropdown.querySelectorAll('.mega-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const tabId = tab.dataset.tab;
        if (!tabId) return;

        // Deactivate all tabs + panels within this dropdown
        dropdown.querySelectorAll('.mega-tab').forEach(t => t.classList.remove('mega-tab--active'));
        dropdown.querySelectorAll('.mega-panel').forEach(p => p.classList.remove('mega-panel--active'));

        // Activate clicked tab + matching panel
        tab.classList.add('mega-tab--active');
        const panel = dropdown.querySelector(`.mega-panel[data-panel="${tabId}"]`);
        if (panel) panel.classList.add('mega-panel--active');
      });
    });
  });

  // Close mega when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item--mega')) {
      closeAllMegas();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllMegas();
  });

  // Close mega on resize if switching to mobile
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      // Re-enable body scroll in case mobile menu was open
      document.body.style.overflow = '';
    }
  }, { passive: true });

  // ─── Helpers ─────────────────────────────────────────────────
  function openMega(item, trigger) {
    item.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
  }

  function closeMega(item, trigger) {
    item.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
  }

  function closeAllMegas() {
    megaItems.forEach(item => {
      const trigger = item.querySelector('.nav-link--btn');
      closeMega(item, trigger);
    });
  }

  // ─── Mark active nav link by current page ────────────────────
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[href]').forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    if (href === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}