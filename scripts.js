// Simple lightbox: open image in overlay when clicking a .thumb-link
document.addEventListener('click', function (e) {
  const link = e.target.closest('.thumb-link');
  if (!link) return;
  e.preventDefault();
  const src = link.getAttribute('href');

  const overlay = document.createElement('div');
  overlay.className = 'lb-overlay';
  overlay.innerHTML = `
    <div class="lb-inner">
      <img src="${src}" alt="Preview">
      <button class="lb-close" aria-label="Close preview">×</button>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  overlay.addEventListener('click', function (ev) {
    if (ev.target === overlay || ev.target.classList.contains('lb-close')) {
      overlay.remove();
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('keydown', function onKey(e) {
    if (e.key === 'Escape') {
      overlay.remove();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    }
  });
});

/* Basic styles for lightbox inserted via JS so no extra CSS file needed */
(function insertLightboxStyles(){
  const css = `
  .lb-overlay{ position:fixed; inset:0; background:rgba(3,7,18,0.7); display:flex; align-items:center; justify-content:center; z-index:9999; }
  .lb-inner{ position:relative; max-width:92%; max-height:92%; }
  .lb-inner img{ width:100%; height:auto; border-radius:6px; display:block; }
  .lb-close{ position:absolute; right:-10px; top:-10px; background:#111; color:#fff; border:none; width:36px; height:36px; border-radius:50%; font-size:20px; cursor:pointer; }
  `;
  const s = document.createElement('style'); s.appendChild(document.createTextNode(css)); document.head.appendChild(s);
})();
