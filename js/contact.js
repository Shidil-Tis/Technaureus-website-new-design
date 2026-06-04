/**
 * contact.js — Contact page interaction logic
 * Handles subject tag selection and form submission for the contact form
 * loaded via components/contact.html
 */

// Run once the contact component HTML has been injected into the DOM
document.addEventListener('components:loaded', () => {
  initSubjectSelector();
  initContactForm();
});

/**
 * Subject tag pill selector
 * Toggles .selected class and syncs underlying hidden checkbox
 */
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

/**
 * Contact form submission handler
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Collect data
    const name    = document.getElementById('user-name-input')?.value.trim();
    const email   = document.getElementById('user-email-input')?.value.trim();
    const phone   = document.getElementById('user-phone-input')?.value.trim();
    const message = document.getElementById('user-message-input')?.value.trim();

    const selectedSubjects = [...document.querySelectorAll('.subject-tag-btn.selected')]
      .map(btn => btn.querySelector('span:last-child')?.textContent?.trim())
      .filter(Boolean);

    // Basic validation feedback
    if (!name || !email || !phone) {
      showFormFeedback(form, 'Please fill in all required fields.', 'error');
      return;
    }

    // Placeholder: hook your backend / mail service here
    console.log('Contact form submitted:', { name, email, phone, message, subjects: selectedSubjects });
    showFormFeedback(form, 'Thank you! We will get back to you shortly.', 'success');
    form.reset();

    // Reset subject buttons
    document.querySelectorAll('.subject-tag-btn').forEach(btn => btn.classList.remove('selected'));
    document.querySelectorAll('input[name="subject"]').forEach(cb => cb.checked = false);
  });
}

/**
 * Display inline feedback message on the form
 * @param {HTMLFormElement} form
 * @param {string} message
 * @param {'success'|'error'} type
 */
function showFormFeedback(form, message, type) {
  // Remove any existing feedback
  const existing = form.querySelector('.form-feedback');
  if (existing) existing.remove();

  const fb = document.createElement('p');
  fb.className = 'form-feedback';
  fb.textContent = message;
  fb.style.cssText = `
    margin-top: 0.789rem;
    font-size: 0.789rem;
    font-weight: 500;
    color: ${type === 'success' ? '#0a7c4a' : '#c0392b'};
    text-align: center;
  `;

  form.appendChild(fb);

  // Auto remove after 5 seconds
  setTimeout(() => fb.remove(), 5000);
}
