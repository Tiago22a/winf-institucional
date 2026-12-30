(() => {
  'use strict';
  const video = document.getElementById('rio-hero-video');
  if (!video) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  const sync = () => {
    if (reduced.matches || connection?.saveData) {
      video.pause();
      video.removeAttribute('src');
      video.load();
      return;
    }
    if (!video.getAttribute('src')) video.src = video.dataset.video;
    if (!document.hidden) video.play().catch(() => {});
  };
  video.addEventListener('error', () => { video.style.display = 'none'; }, {once:true});
  reduced.addEventListener?.('change', sync);
  document.addEventListener('visibilitychange', () => document.hidden ? video.pause() : sync());
  sync();
})();
