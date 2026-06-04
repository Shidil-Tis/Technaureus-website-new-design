// document.addEventListener('DOMContentLoaded', () => {
//   initAccordion();
//   initTestimonialSlider();
//   initSubjectSelector();
// });

document.addEventListener('DOMContentLoaded', () => {
  initAccordion();
  initTestimonialSlider();
});

document.addEventListener('components:loaded', () => {
  initSubjectSelector();
  initContactForm();
});

/**
 * Accordion Expand/Collapse Logic for Why Choose Technaureus section
 */
function initAccordion() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = item.querySelector('.accordion-content');
      const isActive = item.classList.contains('active');

      // Collapse all items first for a clean single-open accordion behavior
      document.querySelectorAll('.accordion-item').forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.accordion-content').style.maxHeight = null;
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        // ScrollHeight allows smooth transition via max-height
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

/**
 * Testimonial Carousel/Slider Navigation Logic
 */
function initTestimonialSlider() {
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');

  if (!track || !prevBtn || !nextBtn) return;

  // Let's create mock slider state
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
      text: 'Lorem ipsum dolor sit amet consectetur. In dui sed congue in tempor mauris feugiat. Adipiscing purus suspendisse sodales eget ut porttitor dui eget dictum.'
    },
    {
      avatar: 'http://localhost:3845/assets/19f20f0750b4e198d5ba9d67a1acfa203715a7e4.png',
      name: 'Eleanor Pena',
      company: 'Logipsum.org',
      text: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Consectetur adipiscing elit donec massa.'
    },
    {
      avatar: 'http://localhost:3845/assets/8cdcee1f5525376b47bcf91a5f80c99d6819e17e.png',
      name: 'Albert Flores',
      company: 'OdooDevs',
      text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.'
    }
  ];

  let currentIndex = 0;

  function renderTestimonials() {
    track.innerHTML = '';
    
    // We display 2 testimonials at a time on desktop, 1 on mobile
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
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="17" viewBox="0 0 18 17" fill="none">
              <path d="M8.98867 0.212165L11.4571 5.23017L16.9749 6.03503C17.0449 6.04545 17.1107 6.0752 17.1647 6.12095C17.2187 6.16671 17.2589 6.22663 17.2807 6.29399C17.3025 6.36135 17.3051 6.43345 17.2882 6.50219C17.2712 6.57093 17.2354 6.63357 17.1848 6.68306L13.1928 10.5882L14.1353 16.1034C14.1474 16.1731 14.1398 16.2448 14.1133 16.3104C14.0867 16.376 14.0424 16.4329 13.9851 16.4746C13.9279 16.5162 13.8602 16.541 13.7896 16.5461C13.719 16.5513 13.6484 16.5365 13.5858 16.5036L8.65017 13.9002L3.71454 16.5043C3.65196 16.5374 3.58135 16.5522 3.51075 16.5472C3.44014 16.5421 3.37237 16.5174 3.31513 16.4757C3.25789 16.4341 3.21349 16.3772 3.18695 16.3116C3.16042 16.246 3.15283 16.1742 3.16505 16.1045L4.10757 10.5882L0.114455 6.68306C0.0638242 6.63357 0.0280157 6.57093 0.0110623 6.50219C-0.00589111 6.43345 -0.00331614 6.36135 0.0184973 6.29399C0.0403107 6.22663 0.0804961 6.16671 0.134528 6.12095C0.18856 6.0752 0.254292 6.04545 0.324322 6.03503L5.84217 5.23017L8.31168 0.212165C8.34248 0.148576 8.39056 0.0949487 8.45043 0.0574252C8.51029 0.0199017 8.57952 0 8.65017 0C8.72083 0 8.79005 0.0199017 8.84992 0.0574252C8.90979 0.0949487 8.95787 0.148576 8.98867 0.212165Z" fill="#084B81"/>
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="17" viewBox="0 0 18 17" fill="none">
              <path d="M8.98867 0.212165L11.4571 5.23017L16.9749 6.03503C17.0449 6.04545 17.1107 6.0752 17.1647 6.12095C17.2187 6.16671 17.2589 6.22663 17.2807 6.29399C17.3025 6.36135 17.3051 6.43345 17.2882 6.50219C17.2712 6.57093 17.2354 6.63357 17.1848 6.68306L13.1928 10.5882L14.1353 16.1034C14.1474 16.1731 14.1398 16.2448 14.1133 16.3104C14.0867 16.376 14.0424 16.4329 13.9851 16.4746C13.9279 16.5162 13.8602 16.541 13.7896 16.5461C13.719 16.5513 13.6484 16.5365 13.5858 16.5036L8.65017 13.9002L3.71454 16.5043C3.65196 16.5374 3.58135 16.5522 3.51075 16.5472C3.44014 16.5421 3.37237 16.5174 3.31513 16.4757C3.25789 16.4341 3.21349 16.3772 3.18695 16.3116C3.16042 16.246 3.15283 16.1742 3.16505 16.1045L4.10757 10.5882L0.114455 6.68306C0.0638242 6.63357 0.0280157 6.57093 0.0110623 6.50219C-0.00589111 6.43345 -0.00331614 6.36135 0.0184973 6.29399C0.0403107 6.22663 0.0804961 6.16671 0.134528 6.12095C0.18856 6.0752 0.254292 6.04545 0.324322 6.03503L5.84217 5.23017L8.31168 0.212165C8.34248 0.148576 8.39056 0.0949487 8.45043 0.0574252C8.51029 0.0199017 8.57952 0 8.65017 0C8.72083 0 8.79005 0.0199017 8.84992 0.0574252C8.90979 0.0949487 8.95787 0.148576 8.98867 0.212165Z" fill="#084B81"/>
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="17" viewBox="0 0 18 17" fill="none">
              <path d="M8.98867 0.212165L11.4571 5.23017L16.9749 6.03503C17.0449 6.04545 17.1107 6.0752 17.1647 6.12095C17.2187 6.16671 17.2589 6.22663 17.2807 6.29399C17.3025 6.36135 17.3051 6.43345 17.2882 6.50219C17.2712 6.57093 17.2354 6.63357 17.1848 6.68306L13.1928 10.5882L14.1353 16.1034C14.1474 16.1731 14.1398 16.2448 14.1133 16.3104C14.0867 16.376 14.0424 16.4329 13.9851 16.4746C13.9279 16.5162 13.8602 16.541 13.7896 16.5461C13.719 16.5513 13.6484 16.5365 13.5858 16.5036L8.65017 13.9002L3.71454 16.5043C3.65196 16.5374 3.58135 16.5522 3.51075 16.5472C3.44014 16.5421 3.37237 16.5174 3.31513 16.4757C3.25789 16.4341 3.21349 16.3772 3.18695 16.3116C3.16042 16.246 3.15283 16.1742 3.16505 16.1045L4.10757 10.5882L0.114455 6.68306C0.0638242 6.63357 0.0280157 6.57093 0.0110623 6.50219C-0.00589111 6.43345 -0.00331614 6.36135 0.0184973 6.29399C0.0403107 6.22663 0.0804961 6.16671 0.134528 6.12095C0.18856 6.0752 0.254292 6.04545 0.324322 6.03503L5.84217 5.23017L8.31168 0.212165C8.34248 0.148576 8.39056 0.0949487 8.45043 0.0574252C8.51029 0.0199017 8.57952 0 8.65017 0C8.72083 0 8.79005 0.0199017 8.84992 0.0574252C8.90979 0.0949487 8.95787 0.148576 8.98867 0.212165Z" fill="#084B81"/>
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="17" viewBox="0 0 18 17" fill="none">
              <path d="M8.98867 0.212165L11.4571 5.23017L16.9749 6.03503C17.0449 6.04545 17.1107 6.0752 17.1647 6.12095C17.2187 6.16671 17.2589 6.22663 17.2807 6.29399C17.3025 6.36135 17.3051 6.43345 17.2882 6.50219C17.2712 6.57093 17.2354 6.63357 17.1848 6.68306L13.1928 10.5882L14.1353 16.1034C14.1474 16.1731 14.1398 16.2448 14.1133 16.3104C14.0867 16.376 14.0424 16.4329 13.9851 16.4746C13.9279 16.5162 13.8602 16.541 13.7896 16.5461C13.719 16.5513 13.6484 16.5365 13.5858 16.5036L8.65017 13.9002L3.71454 16.5043C3.65196 16.5374 3.58135 16.5522 3.51075 16.5472C3.44014 16.5421 3.37237 16.5174 3.31513 16.4757C3.25789 16.4341 3.21349 16.3772 3.18695 16.3116C3.16042 16.246 3.15283 16.1742 3.16505 16.1045L4.10757 10.5882L0.114455 6.68306C0.0638242 6.63357 0.0280157 6.57093 0.0110623 6.50219C-0.00589111 6.43345 -0.00331614 6.36135 0.0184973 6.29399C0.0403107 6.22663 0.0804961 6.16671 0.134528 6.12095C0.18856 6.0752 0.254292 6.04545 0.324322 6.03503L5.84217 5.23017L8.31168 0.212165C8.34248 0.148576 8.39056 0.0949487 8.45043 0.0574252C8.51029 0.0199017 8.57952 0 8.65017 0C8.72083 0 8.79005 0.0199017 8.84992 0.0574252C8.90979 0.0949487 8.95787 0.148576 8.98867 0.212165Z" fill="#084B81"/>
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="17" viewBox="0 0 18 17" fill="none">
              <path d="M8.98867 0.212165L11.4571 5.23017L16.9749 6.03503C17.0449 6.04545 17.1107 6.0752 17.1647 6.12095C17.2187 6.16671 17.2589 6.22663 17.2807 6.29399C17.3025 6.36135 17.3051 6.43345 17.2882 6.50219C17.2712 6.57093 17.2354 6.63357 17.1848 6.68306L13.1928 10.5882L14.1353 16.1034C14.1474 16.1731 14.1398 16.2448 14.1133 16.3104C14.0867 16.376 14.0424 16.4329 13.9851 16.4746C13.9279 16.5162 13.8602 16.541 13.7896 16.5461C13.719 16.5513 13.6484 16.5365 13.5858 16.5036L8.65017 13.9002L3.71454 16.5043C3.65196 16.5374 3.58135 16.5522 3.51075 16.5472C3.44014 16.5421 3.37237 16.5174 3.31513 16.4757C3.25789 16.4341 3.21349 16.3772 3.18695 16.3116C3.16042 16.246 3.15283 16.1742 3.16505 16.1045L4.10757 10.5882L0.114455 6.68306C0.0638242 6.63357 0.0280157 6.57093 0.0110623 6.50219C-0.00589111 6.43345 -0.00331614 6.36135 0.0184973 6.29399C0.0403107 6.22663 0.0804961 6.16671 0.134528 6.12095C0.18856 6.0752 0.254292 6.04545 0.324322 6.03503L5.84217 5.23017L8.31168 0.212165C8.34248 0.148576 8.39056 0.0949487 8.45043 0.0574252C8.51029 0.0199017 8.57952 0 8.65017 0C8.72083 0 8.79005 0.0199017 8.84992 0.0574252C8.90979 0.0949487 8.95787 0.148576 8.98867 0.212165Z" fill="#084B81"/>
            </svg>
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

  // Initial render
  renderTestimonials();

  // Resize handler to update count of displayed cards
  window.addEventListener('resize', renderTestimonials);

  // Button actions
  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonials();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    renderTestimonials();
  });
}

/**
 * Subject tags selector pills for Contact Form
 */
function initSubjectSelector() {
  const subjectBtns = document.querySelectorAll('.subject-tag-btn');
  
  subjectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle selected class on button click
      btn.classList.toggle('selected');
      
      // Update the underlying hidden input checkbox state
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
    // handle submission here
  });
}