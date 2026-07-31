/**
 * media-news.js — Interactive behaviors for the Media News & Press Releases page
 */

document.addEventListener('DOMContentLoaded', () => {
  initBookmarks();
  initSidebarScroll();
  initVideoPlayer();
});

/**
 * 1. Bookmark Toggle on Press Cards
 */
function initBookmarks() {
  const bookmarkBtns = document.querySelectorAll('.mn-press-card-bookmark');
  bookmarkBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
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
    const maxScroll = list.scrollHeight - list.clientHeight;
    if (maxScroll <= 0) return;
    const scrollRatio = list.scrollTop / maxScroll;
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
 * 3. Featured Video Player (selecting video from right scrollable sidebar list)
 */
function initVideoPlayer() {
  const mainPlayer = document.getElementById('mn-main-video-player');
  const sidebarVideos = document.querySelectorAll('.mn-sidebar-post');

  if (!mainPlayer || !sidebarVideos.length) return;

  function setVideo(index) {
    sidebarVideos.forEach((post, i) => {
      post.classList.toggle('active', i === index);
    });

    const targetVideo = sidebarVideos[index];
    const videoUrl = targetVideo.getAttribute('data-video-url');

    if (videoUrl) {
      // Append autoplay when selected by user click
      const hasParam = videoUrl.includes('?');
      const autoplayUrl = videoUrl.includes('autoplay=1') ? videoUrl : `${videoUrl}${hasParam ? '&' : '?'}autoplay=1`;
      mainPlayer.src = autoplayUrl;
    }
  }

  sidebarVideos.forEach((videoItem, index) => {
    videoItem.addEventListener('click', () => {
      setVideo(index);
    });
  });
}