import { loadComponent } from './utils.js';

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Mount navbar and footer reusable components
  await Promise.all([
    loadComponent('navbar-container', './components/navbar.html'),
    loadComponent('navbar2-container', './components/navbar2.html'),
    loadComponent('footer-container', './components/footer.html'),
    loadComponent('contact-container', './components/contact.html'),
  ]);

  // 2. Initialize navbar event handlers once loaded
  initNavbarBehavior();
  initContactComponent();

  // 3. Initialize shared page components
  initAccordion();
  initHoverAccordion();  // New for industries revolutionize section
  initTestimonialSlider();
  initOfficeBuddyFaq();
  initOfficeBuddyMarquee();
  initOfficeBuddyAppShots();
  initOfficeBuddyVideo();
  initHomeBrandsMarquee();
  initHomeGlobalFlagsMarquee(); 
  initHomeProductsStack();
  initHomeStatsCounters();  // Home page Stats/Video block — count-up numbers
  initHomeStatsExpand();
  initHomeServicesSection();
  initHomeCtaStatementAnimation();

  document.dispatchEvent(new CustomEvent('components:loaded'));
});

function initNavbarBehavior() {
  const header = document.querySelector('.navbar-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('navbar-links');
  const themeToggle = document.getElementById('theme-toggle');

  if (!header) return;

  // ── Scroll effect on header ──────────────────────────────────
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ── Toggle mobile navigation ─────────────────────────────────
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      mobileToggle.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('active');
      });
    });
  }

  // ── Theme toggle — persisted via localStorage ────────────────
  if (themeToggle) {
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-theme');
    }

    themeToggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark-theme');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // ── Mega dropdown ─────
  initMegaDropdowns(header);

  // ── Mark active nav link ────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[href]').forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    if (href === currentPage) link.classList.add('active');
  });
}

/**
 * initMegaDropdowns ... (unchanged)
 */
function initMegaDropdowns(header) {
  const megaItems = document.querySelectorAll('.nav-item--mega');
  if (!megaItems.length) return;

  megaItems.forEach(item => {
    const trigger  = item.querySelector('.nav-link--btn');
    const dropdown = item.querySelector('.mega-dropdown');
    if (!trigger || !dropdown) return;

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

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      closeAllMegas(megaItems);
      if (!isOpen) openMega(item, trigger);
    });

    dropdown.querySelectorAll('.mega-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const tabId = tab.dataset.tab;
        if (!tabId) return;

        dropdown.querySelectorAll('.mega-tab').forEach(t => t.classList.remove('mega-tab--active'));
        dropdown.querySelectorAll('.mega-panel').forEach(p => p.classList.remove('mega-panel--active'));

        tab.classList.add('mega-tab--active');
        const panel = dropdown.querySelector(`.mega-panel[data-panel="${tabId}"]`);
        if (panel) panel.classList.add('mega-panel--active');
      });
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-item--mega')) closeAllMegas(megaItems);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllMegas(megaItems);
  });
}

function openMega(item, trigger) {
  item.classList.add('is-open');
  trigger.setAttribute('aria-expanded', 'true');
}

function closeMega(item, trigger) {
  item.classList.remove('is-open');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');
}

function closeAllMegas(megaItems) {
  megaItems.forEach(item => closeMega(item, item.querySelector('.nav-link--btn')));
}

// Contact functions (unchanged)
function initContactComponent() {
  initSubjectSelector();
  initContactForm();
}

function initSubjectSelector() {
  const subjectBtns = document.querySelectorAll('.subject-tag-btn');

  subjectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('selected');

      const checkboxId = btn.getAttribute('data-target');
      const checkbox = document.getElementById(checkboxId);
      if (checkbox) {
        checkbox.checked = btn.classList.contains('selected');
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('user-name-input')?.value.trim();
    const email = document.getElementById('user-email-input')?.value.trim();
    const phone = document.getElementById('user-phone-input')?.value.trim();
    const message = document.getElementById('user-message-input')?.value.trim();

    const selectedSubjects = [...document.querySelectorAll('.subject-tag-btn.selected')]
      .map(btn => btn.querySelector('span:last-child')?.textContent?.trim())
      .filter(Boolean);

    if (!name || !email || !phone) {
      showFormFeedback(form, 'Please fill in all required fields.', 'error');
      return;
    }

    console.log('Contact form submitted:', { name, email, phone, message, subjects: selectedSubjects });
    showFormFeedback(form, 'Thank you! We will get back to you shortly.', 'success');
    form.reset();

    document.querySelectorAll('.subject-tag-btn').forEach(btn => btn.classList.remove('selected'));
    document.querySelectorAll('input[name="subject"]').forEach(cb => cb.checked = false);
  });
}

function showFormFeedback(form, message, type) {
  const existing = form.querySelector('.form-feedback');
  if (existing) existing.remove();

  const feedback = document.createElement('p');
  feedback.className = `form-feedback ${type}`;
  feedback.textContent = message;
  form.appendChild(feedback);

  setTimeout(() => feedback.remove(), 5000);
}

/* =============================================================
   STANDARD CLICK ACCORDION
   ============================================================= */
function initAccordion() {
  const accordions = document.querySelectorAll('.accordion:not(.hover-accordion)');

  accordions.forEach(accordion => {
    const items = accordion.querySelectorAll('.accordion-item');
    const headers = accordion.querySelectorAll('.accordion-header');

    headers.forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        const content = item.querySelector('.accordion-content');
        const isActive = item.classList.contains('active');

        items.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherContent = otherItem.querySelector('.accordion-content');
          if (otherContent) {
            otherContent.style.maxHeight = null;
          }
        });

        if (!isActive) {
          item.classList.add('active');
          if (content) {
            content.style.maxHeight = content.scrollHeight + 'px';
          }
        }
      });
    });
  });
}

/* =============================================================
   NEW HOVER ACCORDION FOR INDUSTRIES REVOLUTIONIZE SECTION
   ============================================================= */
function initHoverAccordion() {
  const hoverAccordions = document.querySelectorAll('.hover-accordion');

  hoverAccordions.forEach(accordion => {
    const items = accordion.querySelectorAll('.accordion-item');

    items.forEach(item => {
      const header = item.querySelector('.accordion-header');
      const content = item.querySelector('.accordion-content');

      if (!header || !content) return;

      // Mouse enter: open this item, close others
      item.addEventListener('mouseenter', () => {
        // Close all other items
        items.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherContent = otherItem.querySelector('.accordion-content');
            if (otherContent) otherContent.style.maxHeight = null;
          }
        });

        // Open current
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      });

      // Mouse leave: close this item
      item.addEventListener('mouseleave', () => {
        item.classList.remove('active');
        content.style.maxHeight = null;
      });
    });
  });
}

/* =============================================================
   TESTIMONIAL SLIDER (unchanged)
   ============================================================= */
function initTestimonialSlider() {
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');

  if (!track || !prevBtn || !nextBtn) return;

  const testimonials = [
    {
      avatar: 'img/User1.png',
      name: 'Jenny Wilson',
      company: 'Grower.io',
      text: 'Lorem ipsum dolor sit amet consectetur. Massa ut tellus sed pellentesque nulla netus duis mattis libero. Mattis adipiscing molestie hac ligula. Amet condimentum.'
    },
    {
      avatar: 'img/User2.png',
      name: 'Devon Lane',
      company: 'DLDesign.co',
      text: 'Lorem ipsum dolor sit amet consectetur. In dui sed congue in tempor mauris feugiat. Adipiscing purus suspendisse sodales eget ut portitor dui eget dictum.'
    },
    {
      avatar: 'img/User1.png',
      name: 'Eleanor Pena',
      company: 'Logipsum.org',
      text: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Consectetur adipiscing elit donec massa.'
    },
    {
      avatar: 'img/User2.png',
      name: 'Albert Flores',
      company: 'OdooDevs',
      text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.'
    }
  ];

  let currentIndex = 0;

  function renderTestimonials() {
    track.innerHTML = '';
    const itemsToShow = window.innerWidth > 1024 ? 2 : 1;

    for (let i = 0; i < itemsToShow; i++) {
      const index = (currentIndex + i) % testimonials.length;
      const t = testimonials[index];

      const card = document.createElement('div');
      card.className = 'testimonial-card';
      card.innerHTML = `
        <div class="testimonial-avatar">
          <img src="${t.avatar}" alt="${t.name}">
        </div>
        <div class="testimonial-content">
          <div class="testimonial-stars">
            ${[...Array(5)].map(() => `
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="17" viewBox="0 0 18 17" fill="none">
              <path d="M8.98867 0.212165L11.4571 5.23017L16.9749 6.03503C17.0449 6.04545 17.1107 6.0752 17.1647 6.12095C17.2187 6.16671 17.2589 6.22663 17.2807 6.29399C17.3025 6.36135 17.3051 6.43345 17.2882 6.50219C17.2712 6.57093 17.2354 6.63357 17.1848 6.68306L13.1928 10.5882L14.1353 16.1034C14.1474 16.1731 14.1398 16.2448 14.1133 16.3104C14.0867 16.376 14.0424 16.4329 13.9851 16.4746C13.9279 16.5162 13.8602 16.541 13.7896 16.5461C13.719 16.5513 13.6484 16.5365 13.5858 16.5036L8.65017 13.9002L3.71454 16.5043C3.65196 16.5374 3.58135 16.5522 3.51075 16.5472C3.44014 16.5421 3.37237 16.5174 3.31513 16.4757C3.25789 16.4341 3.21349 16.3772 3.18695 16.3116C3.16042 16.246 3.15283 16.1742 3.16505 16.1045L4.10757 10.5882L0.114455 6.68306C0.0638242 6.63357 0.0280157 6.57093 0.0110623 6.50219C-0.00589111 6.43345 -0.00331614 6.36135 0.0184973 6.29399C0.0403107 6.22663 0.0804961 6.16671 0.134528 6.12095C0.18856 6.0752 0.254292 6.04545 0.324322 6.03503L5.84217 5.23017L8.31168 0.212165C8.34248 0.148576 8.39056 0.0949487 8.45043 0.0574252C8.51029 0.0199017 8.57952 0 8.65017 0C8.72083 0 8.79005 0.0199017 8.84992 0.0574252C8.90979 0.0949487 8.95787 0.148576 8.98867 0.212165Z" fill="#084B81"/>
            </svg>`).join('')}
          </div>
          <p class="testimonial-text">${t.text}</p>
          <div class="testimonial-user">
            <span class="user-name">${t.name}</span>
            <span class="user-company">${t.company}</span>
          </div>
        </div>
      `;
      track.appendChild(card);
    }
  }

  renderTestimonials();
  window.addEventListener('resize', renderTestimonials);

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonials();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    renderTestimonials();
  });
}
/* =============================================================================
   Office Buddy Page Components (Reusable)
   ============================================================================= */

export function initOfficeBuddyFaq() {
  const tabs = document.querySelectorAll('.ob-faq-tab');
  const panels = document.querySelectorAll('.ob-faq-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.tabTarget);
      if (target) target.classList.add('active');
    });
  });
}

export function initOfficeBuddyMarquee() {
  const wrapper = document.querySelector('.ob-marquee-wrapper');
  const track = document.getElementById('ob-marquee-track');
  if (!track || !wrapper) return;

  const baseItems = Array.from(track.children);
  if (!baseItems.length) return;

  const wrapperWidth = wrapper.getBoundingClientRect().width;

  function trackWidth() {
    return Array.from(track.children)
      .reduce((sum, el) => sum + el.getBoundingClientRect().width, 0);
  }

  let safety = 0;
  while (trackWidth() < wrapperWidth * 1.2 && safety < 25) {
    baseItems.forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
    safety++;
  }

  const filledSet = Array.from(track.children);
  filledSet.forEach(item => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });

  const PX_PER_SECOND = 55;
  const distance = trackWidth() / 2;
  const duration = Math.max(12, distance / PX_PER_SECOND);
  track.style.animationDuration = duration + 's';
}

export function initOfficeBuddyAppShots() {
  const track      = document.getElementById('ob-appshots-track');
  const wrap       = document.getElementById('ob-appshots-track-wrap');
  const prevBtn    = document.getElementById('ob-appshots-prev');
  const nextBtn    = document.getElementById('ob-appshots-next');
  const dotsWrap   = document.getElementById('ob-appshots-dots');
  if (!track || !wrap || !prevBtn || !nextBtn || !dotsWrap) return;

  const slides = Array.from(track.querySelectorAll('.ob-appshots-slide'));
  if (!slides.length) return;

  let current = 0;

  dotsWrap.innerHTML = '';
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'ob-appshots-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    const slideEl = slides[current];
    const offset = slideEl.offsetLeft - (wrap.clientWidth / 2 - slideEl.clientWidth / 2);
    wrap.scrollTo({ left: offset, behavior: 'smooth' });

    dotsWrap.querySelectorAll('.ob-appshots-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });

    slides.forEach((s, i) => {
      const isActive = (i === current);
      s.classList.toggle('ob-appshots-slide--active', isActive);
      s.classList.toggle('ob-appshots-slide--center', isActive);
    });
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  wrap.addEventListener('scroll', () => {
    const center = wrap.scrollLeft + wrap.clientWidth / 2;
    let closest = 0, minDist = Infinity;
    slides.forEach((s, i) => {
      const dist = Math.abs(s.offsetLeft + s.offsetWidth / 2 - center);
      if (dist < minDist) { minDist = dist; closest = i; }
    });
    if (closest !== current) {
      current = closest;
      dotsWrap.querySelectorAll('.ob-appshots-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
      slides.forEach((s, i) => {
        const isActive = (i === current);
        s.classList.toggle('ob-appshots-slide--active', isActive);
        s.classList.toggle('ob-appshots-slide--center', isActive);
      });
    }
  }, { passive: true });

  goTo(0);
}

export function initOfficeBuddyVideo() {
  const watchBtn   = document.getElementById('ob-watch-demo-btn');
  const thumbBtn   = document.getElementById('ob-video-thumb-play');
  const thumbnail  = document.getElementById('ob-video-thumbnail');
  const videoEl    = document.getElementById('ob-demo-video');

  if (!videoEl || !thumbnail) return;

  function startVideo() {
    thumbnail.style.display = 'none';
    videoEl.style.display   = 'block';
    if (typeof videoEl.play === 'function') videoEl.play();
  }

  if (watchBtn) watchBtn.addEventListener('click', startVideo);
  if (thumbBtn) thumbBtn.addEventListener('click', startVideo);
}

/* =============================================================================
   Home Page — Hero Brand Logo Marquee
   Infinite horizontal scroll of "Brands That Trust Us" logos.
   Duplicates the logo set so the CSS animation (home.css → home-marquee-scroll)
   can loop seamlessly by translating exactly -50%.
   ============================================================================= */
export function initHomeBrandsMarquee() {
  const wrapper = document.getElementById('home-brands-wrapper');
  const track = document.getElementById('home-brands-track');
  if (!wrapper || !track) return;
 
  const baseItems = Array.from(track.children);
  if (!baseItems.length) return;
 
  // Duplicate the logo set once so translateX(-50%) loops seamlessly
  baseItems.forEach(item => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
 
  const PX_PER_SECOND = 40;
  const singleSetWidth = baseItems.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0)
    + (baseItems.length) * parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0');
  const duration = Math.max(15, singleSetWidth / PX_PER_SECOND);
  track.style.animationDuration = duration + 's';
}
 
/* =============================================================================
   Home Page — Stats/Video Block: count-up numbers on scroll into view
   Animates any [data-count-to] element from 0 to its target once, the first
   time it enters the viewport.
   ============================================================================= */
export function initHomeStatsCounters() {
  const counters = document.querySelectorAll('.home-stats-section [data-count-to]');
  if (!counters.length) return;
 
  const DURATION = 1400; // ms
 
  function animateCount(el) {
    const target = parseInt(el.dataset.countTo, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
 
    function tick(now) {
      const progress = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = Math.round(target * eased);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
 
  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCount);
    return;
  }
 
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
 
  counters.forEach(el => observer.observe(el));
}
 
/* =============================================================================
   Home Page — Stats/Video Block: fullscreen expand button on the media panel
   ============================================================================= */
export function initHomeStatsExpand() {
  const btn = document.querySelector('.home-stats-expand-btn');
  const media = document.querySelector('.home-stats-media');
  if (!btn || !media) return;
 
  btn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      if (media.requestFullscreen) media.requestFullscreen();
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  });
}


/* =============================================================================
   Home Page — Global Presence: Countries Served flag ticker
   Infinite horizontal scroll of country flag badges, same duplicate-and-loop
   pattern as initHomeBrandsMarquee.
   ============================================================================= */
export function initHomeGlobalFlagsMarquee() {
  const wrapper = document.getElementById('home-global-flags-wrapper');
  const track = document.getElementById('home-global-flags-track');
  if (!wrapper || !track) return;

  const baseItems = Array.from(track.children);
  if (!baseItems.length) return;

  // Fill enough cycles to comfortably exceed the wrapper width, then
  // duplicate once more so translateX(-50%) loops seamlessly.
  let safety = 0;
  while (track.scrollWidth < wrapper.clientWidth * 1.5 && safety < 10) {
    baseItems.forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
    safety++;
  }

  const filledSet = Array.from(track.children);
  filledSet.forEach(item => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });

  const PX_PER_SECOND = 35;
  const singleSetWidth = track.scrollWidth / 2;
  const duration = Math.max(15, singleSetWidth / PX_PER_SECOND);
  track.style.animationDuration = duration + 's';
}

/* =============================================================================
   Home Page — Our Products: vertical drag-to-scroll card stack
   Supports mouse drag, touch swipe, wheel scroll, and prev/next + dot nav,
   with snap-to-card behavior on release. Card height is measured live so it
   stays correct across breakpoints/content changes.
   ============================================================================= */
export function initHomeProductsStack() {
  const section = document.querySelector('.home-products-section');
  const viewport = document.getElementById('home-products-viewport');
  const track = document.getElementById('home-products-track');
  const dotsWrap = document.getElementById('home-products-dots');
  const prevBtn = document.getElementById('home-products-prev');
  const nextBtn = document.getElementById('home-products-next');
  if (!section || !viewport || !track || !dotsWrap || !prevBtn || !nextBtn) return;

  const cards = Array.from(track.children);
  if (!cards.length) return;

  let current = 0;
  let offsets = [];       // cumulative translateY needed for each card
  let maxOffset = 0;
  let currentY = 0;       // rendered translateY
  let targetY = 0;        // target translateY for smooth lerp
  let rafId = null;
  let isDragging = false;
  let dragStartY = 0;
  let dragStartOffset = 0;
  let moved = false;

  function measure() {
    const gap = parseFloat(getComputedStyle(track).rowGap || getComputedStyle(track).gap || '0');
    offsets = [];
    let acc = 0;
    cards.forEach(card => {
      offsets.push(acc);
      acc += card.getBoundingClientRect().height + gap;
    });
    const trackHeight = track.getBoundingClientRect().height;
    const viewportHeight = viewport.getBoundingClientRect().height;
    maxOffset = Math.max(0, trackHeight - viewportHeight);
  }

  function buildDots() {
    dotsWrap.innerHTML = '';
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'home-products-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to product ' + (i + 1));
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
  }

  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function applyTransform(y, animate) {
    track.style.transition = animate ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    track.style.transform = `translateY(${-y}px)`;
  }

  function updateUI() {
    dotsWrap.querySelectorAll('.home-products-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === cards.length - 1;
  }

  function renderSmooth() {
    const diff = targetY - currentY;
    if (Math.abs(diff) > 0.2) {
      currentY += diff * 0.18;
      applyTransform(currentY, false);
      rafId = requestAnimationFrame(renderSmooth);
    } else {
      currentY = targetY;
      applyTransform(currentY, false);
      rafId = null;
    }
  }

  function requestSmoothRender() {
    if (!rafId) {
      rafId = requestAnimationFrame(renderSmooth);
    }
  }

  function goTo(index) {
    const isDesktop = window.innerWidth > 1024;
    current = clamp(index, 0, cards.length - 1);

    if (isDesktop) {
      const viewportHeight = window.innerHeight;
      const totalScrollable = section.offsetHeight - viewportHeight;
      if (totalScrollable > 0) {
        const targetScrollTop = section.offsetTop + (current / (cards.length - 1)) * totalScrollable;
        window.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
      } else {
        targetY = clamp(offsets[current], 0, maxOffset);
        requestSmoothRender();
      }
    } else {
      currentY = clamp(offsets[current], 0, maxOffset);
      targetY = currentY;
      applyTransform(currentY, true);
    }
    updateUI();
  }

  function handleScroll() {
    if (window.innerWidth <= 1024 || isDragging) return;

    const sectionRect = section.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const totalScrollable = section.offsetHeight - viewportHeight;

    if (totalScrollable <= 0) return;

    const scrolled = -sectionRect.top;
    const progress = clamp(scrolled / totalScrollable, 0, 1);

    targetY = progress * maxOffset;
    requestSmoothRender();

    const activeIndex = Math.min(cards.length - 1, Math.round(progress * (cards.length - 1)));
    if (activeIndex !== current) {
      current = activeIndex;
      updateUI();
    }
  }

  // Pointer drag support for touch devices / fallback
  function onDragStart(clientY) {
    isDragging = true;
    moved = false;
    dragStartY = clientY;
    dragStartOffset = currentY;
    viewport.classList.add('is-dragging');
  }

  function onDragMove(clientY) {
    if (!isDragging) return;
    const delta = dragStartY - clientY;
    if (Math.abs(delta) > 4) moved = true;
    targetY = clamp(dragStartOffset + delta, 0, maxOffset);
    currentY = targetY;
    applyTransform(currentY, false);
  }

  function onDragEnd() {
    if (!isDragging) return;
    isDragging = false;
    viewport.classList.remove('is-dragging');
  }

  viewport.addEventListener('mousedown', e => {
    if (window.innerWidth <= 1024) {
      e.preventDefault();
      onDragStart(e.clientY);
    }
  });
  window.addEventListener('mousemove', e => {
    if (isDragging) onDragMove(e.clientY);
  });
  window.addEventListener('mouseup', () => {
    if (isDragging) onDragEnd();
  });

  viewport.addEventListener('touchstart', e => onDragStart(e.touches[0].clientY), { passive: true });
  viewport.addEventListener('touchmove', e => onDragMove(e.touches[0].clientY), { passive: true });
  viewport.addEventListener('touchend', onDragEnd);

  // Prevent link navigation when card was dragged
  cards.forEach(card => {
    card.addEventListener('click', e => {
      if (moved) e.preventDefault();
    });
  });

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  window.addEventListener('scroll', handleScroll, { passive: true });

  // Init
  measure();
  buildDots();
  updateUI();
  handleScroll();

  window.addEventListener('resize', () => {
    measure();
    handleScroll();
  });
}

/**
 * Initializes interactive card behavior for Home Services section.
 * Smoothly handles touch/click interaction on mobile/tablet devices
 * and ensures glow element existence.
 */
function initHomeServicesSection() {
  const servicesSection = document.querySelector('.home-services-section');
  if (!servicesSection) return;

  const cards = servicesSection.querySelectorAll('.home-services-card');
  if (!cards.length) return;

  // Fallback: Ensure every card has a glow span element with alternating classes
  cards.forEach((card, index) => {
    let glow = card.querySelector('.home-services-glow');
    if (!glow) {
      glow = document.createElement('span');
      const posClass = index % 2 === 0 ? 'home-services-glow--tr' : 'home-services-glow--tl';
      glow.className = `home-services-glow ${posClass}`;
      card.insertBefore(glow, card.firstChild);
    }
  });

  // Touch device interaction fallback
  cards.forEach(card => {
    card.addEventListener('click', () => {
      if (window.matchMedia('(hover: none)').matches || window.innerWidth <= 1024) {
        const isActive = card.classList.contains('is-active');
        cards.forEach(c => c.classList.remove('is-active'));
        if (!isActive) {
          card.classList.add('is-active');
        }
      }
    });
  });

  // Clear active card when tapping outside section on mobile/tablet
  document.addEventListener('click', e => {
    if (!servicesSection.contains(e.target)) {
      cards.forEach(c => c.classList.remove('is-active'));
    }
  });
}

/* =============================================================================
   Home Page — CTA Statement: scroll-scrubbed reveal
   Interpolates the section's appearance across the 4 keyframes captured
   from Figma (node 3812:13662) based on how far the section has scrolled
   through the viewport. Scroll up and it reverses, exactly like the
   Figma storyboard implies.
   ============================================================================= */

export function initHomeCtaStatementAnimation() {
  const section = document.querySelector('.home-cta-statement');
  const inner = section?.querySelector('.home-cta-statement-inner');
  const textEl = section?.querySelector('.home-cta-statement-text');
  const mark = section?.querySelector('.home-cta-statement-mark');
  if (!section || !inner || !textEl) return;
 
  // Dynamically wrap individual words in spans if not already wrapped
  if (!textEl.querySelector('.home-cta-word')) {
    const rawHTML = textEl.innerHTML;
    const lines = rawHTML.split(/<br\s*\/?>/i);
    let globalIndex = 0;
 
    const wrappedLines = lines.map(line => {
      const tokens = line.trim().split(/(\s+)/);
      return tokens.map(token => {
        if (!token.trim()) return token;
        const span = `<span class="home-cta-word" data-word-index="${globalIndex}">${token}</span>`;
        globalIndex++;
        return span;
      }).join('');
    });
 
    textEl.innerHTML = wrappedLines.join('<br>\n');
  }
 
  const wordSpans = Array.from(textEl.querySelectorAll('.home-cta-word'));
  const totalWords = wordSpans.length;
 
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 
  if (prefersReducedMotion) {
    // Skip the scroll-jacked animation entirely: show the finished state and
    // let the section behave like normal static content.
    section.style.height = 'auto';
    inner.style.position = 'relative';
    inner.style.top = 'auto';
    textEl.style.setProperty('--cta-mask-reveal', '170%');
    wordSpans.forEach(span => {
      span.style.setProperty('--w-op', 1);
      span.classList.add('is-fully-white');
    });
    if (mark) {
      mark.style.opacity = '1';
      mark.style.transform = 'translate(0px, 0px)';
    }
    return;
  }
 
  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }
 
  function applyProgress(overallProgress) {
    // STAGE A: Automatic Entrance Radial Mask Reveal (Bottom-Right -> Top-Left)
    // Runs in first 18% of scroll progress
    const stage1Threshold = 0.18;
    let stageAProgress = overallProgress <= stage1Threshold
      ? overallProgress / stage1Threshold
      : 1.0;
 
    // Radial mask radius: 0% (hidden) -> 170% (entire text uncovered at low opacity 0.15)
    const maskPercent = (stageAProgress * 170).toFixed(2);
    textEl.style.setProperty('--cta-mask-reveal', `${maskPercent}%`);
 
    // STAGE B: Scroll-controlled Word-by-Word Opacity Progression (First Word -> Last Word)
    // Runs in remaining 82% of pinned scroll progress (0.18 -> 1.0)
    let stageBProgress = overallProgress > stage1Threshold
      ? (overallProgress - stage1Threshold) / (1 - stage1Threshold)
      : 0;
    stageBProgress = clamp(stageBProgress, 0, 1);
 
    // Normal reading order: Word 0 ("Helping") to Word N-1 ("making.")
    wordSpans.forEach((span, i) => {
      const wStart = i / totalWords;
      const wEnd = (i + 1) / totalWords;
 
      let wProgress;
      if (stageBProgress >= wEnd) {
        wProgress = 1;
      } else if (stageBProgress <= wStart) {
        wProgress = 0;
      } else {
        wProgress = (stageBProgress - wStart) / (wEnd - wStart);
      }
 
      // Base low opacity 0.15 (after Stage A reveal) -> 1.0 (pure bright white #ffffff)
      const opacity = 0.15 + (0.85 * wProgress);
      span.style.setProperty('--w-op', opacity.toFixed(3));
      span.classList.toggle('is-fully-white', opacity >= 0.98);
    });
 
    // Decorative SVG Mark Animation (emerges from bottom-right corner during Stage A)
    if (mark) {
      const offset = ((1 - stageAProgress) * 120).toFixed(2);
      mark.style.transform = `translate(${offset}px, ${offset}px)`;
      mark.style.opacity = stageAProgress.toFixed(2);
    }
  }
 
  function render() {
    const isDesktop = window.innerWidth > 1024;
 
    if (!isDesktop) {
      // Mobile/tablet: no scroll-jack pin (matches the in-flow, padded
      // layout defined in the <1025px CSS branch) — just drive Stage A/B
      // off the section's position as it passes through the viewport.
      inner.classList.remove('cta-pinned', 'cta-pin-after');
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const overallProgress = clamp((start - rect.top) / (start - end), 0, 1);
      applyProgress(overallProgress);
      return;
    }
 
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const totalScrollable = section.offsetHeight - vh;
 
    // Manage the pin state so the text stays fixed on screen for the
    // entire scroll range, regardless of any ancestor overflow/transform
    // quirks that would otherwise break native `position: sticky`.
    if (rect.top > 0) {
      inner.classList.remove('cta-pinned', 'cta-pin-after');
    } else if (rect.bottom <= vh) {
      inner.classList.remove('cta-pinned');
      inner.classList.add('cta-pin-after');
    } else {
      inner.classList.remove('cta-pin-after');
      inner.classList.add('cta-pinned');
    }
 
    let overallProgress = 0;
    if (totalScrollable > 0) {
      overallProgress = clamp(-rect.top / totalScrollable, 0, 1);
    }
    applyProgress(overallProgress);
  }
 
  let ticking = false;
  function onScrollOrResize() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        render();
      });
    }
  }
 
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize);
  render();
}
 









