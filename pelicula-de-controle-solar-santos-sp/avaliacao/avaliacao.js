const zoom = document.querySelector('#zoom');
const qr = document.querySelector('#qr');
if (typeof zoom.showModal === 'function') {
  qr.setAttribute('aria-haspopup', 'dialog');
  qr.addEventListener('click', event => {
    event.preventDefault();
    zoom.showModal();
  });
  zoom.addEventListener('click', event => {
    const box = zoom.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) zoom.close();
  });
}

const share = document.querySelector('#share');
const statusMessage = document.querySelector('#status');
const url = document.querySelector('link[rel="canonical"]').href;
share.hidden = false;
let timeout;
share.addEventListener('click', async () => {
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    statusMessage.textContent = 'Link copiado!';
    clearTimeout(timeout);
    timeout = setTimeout(() => { statusMessage.textContent = ''; }, 3000);
  } catch {
    window.prompt('Copie o link da página', url);
  }
});
