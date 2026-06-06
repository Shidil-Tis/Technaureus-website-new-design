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
  document.dispatchEvent(new CustomEvent('components:loaded'));
});

function initNavbarBehavior() {
  const header = document.querySelector('.navbar-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('navbar-links');
  const themeToggle = document.getElementById('theme-toggle');

  if (!header) return;

  // Scroll effect on header
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Toggle mobile navigation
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

  // Theme toggle — persisted via localStorage
  if (themeToggle) {
    // Apply saved preference on load
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-theme');
    }

    themeToggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark-theme');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }
}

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
