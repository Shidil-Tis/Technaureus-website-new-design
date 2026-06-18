/**
 * career-detail2.js
 * Handles the inline Apply panel on the new career-detail page.
 */

document.addEventListener('DOMContentLoaded', () => {
  initApplyPanel();
});

function initApplyPanel() {
  const form = document.getElementById('cd2-apply-form');
  if (!form) return;

  const cancelBtn = document.getElementById('cd2-btn-cancel');
  const closeBtn = document.getElementById('cd2-panel-close');
  const uploadZone = document.getElementById('cd2-upload-zone');
  const fileInput = document.getElementById('cd2-file');
  const filenameDisplay = document.getElementById('cd2-upload-filename');
  const feedback = document.getElementById('cd2-form-feedback');
  const panel = document.querySelector('.cd2-apply-panel');

  // ─── Cancel / Close buttons scroll back to top ──────────────
  [cancelBtn, closeBtn].forEach(btn => {
    btn?.addEventListener('click', () => {
      form.reset();
      if (filenameDisplay) filenameDisplay.hidden = true;
      if (feedback) feedback.hidden = true;
      // Scroll smoothly to the hero section
      document.querySelector('.cd2-hero')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ─── File upload ────────────────────────────────────────────
  fileInput?.addEventListener('change', () => {
    handleFileSelect(fileInput.files[0]);
  });

  uploadZone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('drag-over');
  });

  uploadZone?.addEventListener('dragleave', () => {
    uploadZone.classList.remove('drag-over');
  });

  uploadZone?.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('drag-over');
    const file = e.dataTransfer?.files[0];
    if (file) handleFileSelect(file);
  });

  uploadZone?.addEventListener('click', (e) => {
    if (!e.target.classList.contains('cd2-choose-file-btn')) {
      fileInput?.click();
    }
  });

  // ─── Form submit ────────────────────────────────────────────
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitApplication();
  });

  // ─── Helpers ────────────────────────────────────────────────
  function handleFileSelect(file) {
    if (!file) return;

    const allowed = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowed.includes(file.type)) {
      showFeedback('Please upload a PDF, DOC, or DOCX file.', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showFeedback('File size must be under 5MB.', 'error');
      return;
    }

    if (filenameDisplay) {
      filenameDisplay.textContent = `✓ ${file.name}`;
      filenameDisplay.hidden = false;
    }
  }

  function submitApplication() {
    const name     = document.getElementById('cd2-name')?.value.trim();
    const email    = document.getElementById('cd2-email')?.value.trim();
    const phone    = document.getElementById('cd2-phone')?.value.trim();
    const location = document.getElementById('cd2-location')?.value.trim();
    const exp      = document.getElementById('cd2-experience')?.value;

    if (!name || !email || !phone || !location || !exp) {
      showFeedback('Please fill in all required fields.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFeedback('Please enter a valid email address.', 'error');
      return;
    }

    const submitBtn = form.querySelector('.cd2-btn-submit');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting…';
    }

    setTimeout(() => {
      showFeedback('Application submitted! Our HR team will reach out within 24 hours.', 'success');
      form.reset();
      if (filenameDisplay) filenameDisplay.hidden = true;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Submit Application
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`;
      }
    }, 1200);
  }

  function showFeedback(message, type) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.className = `cd2-form-feedback ${type}`;
    feedback.hidden = false;
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
