'use strict';
const videos = [...document.querySelectorAll('video')];
// Only one demo plays at a time, including inside the enlarged viewer.
videos.forEach(video => {
  video.addEventListener('play', () => {
    videos.forEach(other => { if (other !== video) other.pause(); });
  });
});

const lightbox = document.querySelector('#media-lightbox');
const content = lightbox.querySelector('.lightbox-content');
const closeButton = lightbox.querySelector('.lightbox-close');
let activeVideo = null;
let placeholder = null;
let trigger = null;

function showLightbox(opener) {
  trigger = opener;
  document.body.classList.add('media-viewer-open');
  lightbox.showModal();
  closeButton.focus({ preventScroll: true });
}

// Keep the PDF links as a fallback and for modifier-clicks.
document.querySelectorAll('.figure-link').forEach(link => {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const image = link.querySelector('img').cloneNode();
    image.loading = 'eager';
    content.replaceChildren(image);
    showLightbox(link);
  });
});

videos.forEach(video => {
  const frame = document.createElement('div');
  frame.className = 'media-frame';
  video.before(frame);
  frame.append(video);
  const expand = document.createElement('button');
  expand.type = 'button';
  expand.className = 'media-expand';
  expand.setAttribute('aria-label', `Enlarge ${video.getAttribute('aria-label') || 'video'}`);
  expand.setAttribute('aria-haspopup', 'dialog');
  expand.title = 'Enlarge video';
  expand.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M3 3l6 6m12-6-6 6M3 21l6-6m12 6-6-6"/></svg>';
  frame.append(expand);
  expand.addEventListener('click', () => {
    const wasPlaying = !video.paused;
    const bounds = video.getBoundingClientRect();
    placeholder = document.createElement('div');
    placeholder.style.aspectRatio = `${bounds.width} / ${bounds.height}`;
    video.before(placeholder);
    activeVideo = video;
    // Move the existing player so its position, volume and controls are retained.
    content.replaceChildren(video);
    showLightbox(expand);
    if (wasPlaying) video.play().catch(() => {});
  });
});

closeButton.addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});
// Native dialog supplies Escape-to-close and keeps keyboard focus inside.
lightbox.addEventListener('close', () => {
  if (activeVideo && placeholder) {
    const wasPlaying = !activeVideo.paused;
    const video = activeVideo;
    placeholder.replaceWith(video);
    if (wasPlaying) video.play().catch(() => {});
  }
  content.replaceChildren();
  activeVideo = null;
  placeholder = null;
  document.body.classList.remove('media-viewer-open');
  trigger?.focus({ preventScroll: true });
  trigger = null;
});
