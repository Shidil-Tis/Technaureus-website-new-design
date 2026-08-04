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
