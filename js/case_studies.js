    /**
     * case-studies.js — Interactive behaviours for the Case Studies page
     * Mirrors blogs.js pattern with prefixed IDs to avoid collisions.
     */

    document.addEventListener('DOMContentLoaded', () => {
    initCsDropdownFilter();
    initCsReadingModeToggle();
    initCsPagination();
    });

    /**
     * 1. Industry Dropdown & Card Filtering
     */
    function initCsDropdownFilter() {
    const dropdownWrapper = document.getElementById('cs-industry-dropdown-wrapper');
    const dropdownBtn     = document.getElementById('cs-industry-dropdown-btn');
    const dropdownMenu    = document.getElementById('cs-industry-dropdown-menu');
    const selectedText    = document.getElementById('cs-selected-industry');
    const cards           = document.querySelectorAll('.cs-card');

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

        filterCards(value, cards);
        });
    });
    }

    function filterCards(category, cards) {
    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        card.style.opacity   = '0';
        card.style.transform = 'scale(0.95)';

        setTimeout(() => {
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'flex';
            setTimeout(() => {
            card.style.opacity   = '1';
            card.style.transform = 'scale(1)';
            }, 50);
        } else {
            card.style.display = 'none';
        }
        }, 250);
    });
    }

    /**
     * 2. Reading Mode Toggle
     */
    function initCsReadingModeToggle() {
    const toggle = document.getElementById('cs-reading-mode-toggle');
    const grid   = document.getElementById('cs-grid');

    if (!toggle || !grid) return;

    toggle.addEventListener('change', () => {
        grid.classList.toggle('reading-mode-active', toggle.checked);
    });
    }

    /**
     * 3. Pagination Controls
     */
    function initCsPagination() {
    const prevBtn        = document.getElementById('cs-prev-page');
    const nextBtn        = document.getElementById('cs-next-page');
    const pagesContainer = document.getElementById('cs-pagination-pages');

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

        const section = document.querySelector('.case-studies-section');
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
