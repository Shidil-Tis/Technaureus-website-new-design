import { loadComponent } from './utils.js';

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Mount navbar and footer reusable components
  await Promise.all([
    loadComponent('navbar-container', './components/navbar.html'),
    loadComponent('footer-container', './components/footer.html'),
    loadComponent('contact-container', './components/contact.html'),
  ]);

  // 2. Initialize navbar event handlers once loaded
  initNavbarBehavior();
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
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Toggle mobile navigation links drawer
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      mobileToggle.classList.toggle('active');
    });

    // Close mobile menu on clicking any navigation link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('active');
      });
    });
  }

  // Dark/Light Theme toggle logic
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      const isDark = document.body.classList.contains('dark-theme');
      
      // Update theme toggle icon visually (e.g. adjust filter/opacity or replace src)
      const img = themeToggle.querySelector('img');
      if (img) {
        img.style.transform = 'rotate(180deg)';
        setTimeout(() => {
          img.style.transform = 'none';
        }, 300);
      }
    });
  }
}
