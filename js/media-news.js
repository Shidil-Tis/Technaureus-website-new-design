/**
 * media-news.js — Interactive behaviors for the Media News & Press Releases page
 */

document.addEventListener('DOMContentLoaded', () => {
  initBookmarks();
  initSidebarScroll();
  initCarousel();
});

/**
 * 1. Bookmark Toggle on Press Cards
 */
function initBookmarks() {
  const bookmarkBtns = document.querySelectorAll('.mn-press-card-bookmark');
  bookmarkBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('bookmarked');
      const isBookmarked = btn.classList.contains('bookmarked');
      btn.setAttribute('aria-label', isBookmarked ? 'Remove bookmark' : 'Bookmark');
    });
  });
}

/**
 * 2. Sidebar Custom Scrollbar — sync thumb position to list scroll
 */
function initSidebarScroll() {
  const list = document.getElementById('mn-sidebar-list');
  const thumb = document.querySelector('.mn-sidebar-thumb');
  const track = document.querySelector('.mn-sidebar-track');

  if (!list || !thumb || !track) return;

  function updateThumb() {
    const trackHeight = track.clientHeight;
    const thumbHeight = thumb.clientHeight;
    const maxThumbTop = trackHeight - thumbHeight - 29; // 10px padding bottom
    const scrollRatio = list.scrollTop / (list.scrollHeight - list.clientHeight);
    const thumbTop = 15 + scrollRatio * maxThumbTop; // 10px padding top
    thumb.style.top = thumbTop + 'px';
  }

  list.addEventListener('scroll', updateThumb);

  // Drag thumb to scroll list
  let isDragging = false;
  let startY = 0;
  let startScrollTop = 0;

  thumb.addEventListener('mousedown', (e) => {
    isDragging = true;
    startY = e.clientY;
    startScrollTop = list.scrollTop;
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dy = e.clientY - startY;
    const trackHeight = track.clientHeight - thumb.clientHeight - 20;
    const scrollRatio = dy / trackHeight;
    list.scrollTop = startScrollTop + scrollRatio * (list.scrollHeight - list.clientHeight);
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Scroll up/down via track click (outside thumb)
  track.addEventListener('click', (e) => {
    if (e.target === thumb) return;
    const trackRect = track.getBoundingClientRect();
    const clickY = e.clientY - trackRect.top;
    const trackMid = track.clientHeight / 2;
    const scrollAmount = list.clientHeight * 0.8;
    if (clickY < trackMid) {
      list.scrollBy({ top: -scrollAmount, behavior: 'smooth' });
    } else {
      list.scrollBy({ top: scrollAmount, behavior: 'smooth' });
    }
  });
}

/**
 * 3. Featured Article Carousel (prev/next on sidebar posts)
 */
function initCarousel() {
  const prevBtn = document.getElementById('mn-prev-btn');
  const nextBtn = document.getElementById('mn-next-btn');
  const sidebarPosts = document.querySelectorAll('.mn-sidebar-post');
  const featuredImg = document.getElementById('mn-featured-img');

  if (!prevBtn || !nextBtn || !sidebarPosts.length) return;

  // Collect sidebar images as carousel source
  const images = Array.from(sidebarPosts).map(post => {
    const img = post.querySelector('.mn-sidebar-post-img');
    return img ? img.src : null;
  }).filter(Boolean);

  let currentIndex = 0;

  function setActive(index) {
    sidebarPosts.forEach((p, i) => p.classList.toggle('active', i === index));
    // Fade featured image to new src
    if (featuredImg && images[index]) {
      featuredImg.style.opacity = '0';
      setTimeout(() => {
        featuredImg.src = images[index];
        featuredImg.style.opacity = '1';
      }, 250);
    }

    // Scroll sidebar so the active post is visible
    const activePost = sidebarPosts[index];
    if (activePost) {
      activePost.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + sidebarPosts.length) % sidebarPosts.length;
    setActive(currentIndex);
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % sidebarPosts.length;
    setActive(currentIndex);
  });

  // Clicking a sidebar post updates the featured image
  sidebarPosts.forEach((post, i) => {
    post.addEventListener('click', () => {
      currentIndex = i;
      setActive(currentIndex);
    });
  });

  // Set initial active
  setActive(0);
}