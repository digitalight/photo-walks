// Marks the current week, positions the film strips and runs the photo viewer.
const local = d => new Date(d + 'T00:00:00');
const today = new Date();
for (const li of document.querySelectorAll('[data-start]')) {
  const from = local(li.dataset.start), to = new Date(from);
  to.setDate(to.getDate() + 7);
  li.classList.toggle('now', today >= from && today < to);
}

// Start each strip at the week being viewed, or the newest one with photos.
for (const strip of document.querySelectorAll('.strip')) {
  const li = strip.querySelector('.here') || [...strip.querySelectorAll('li:not(.todo)')].pop();
  if (li) strip.scrollLeft = li.offsetLeft - strip.offsetLeft - (strip.clientWidth - li.offsetWidth) / 2;
}

const viewer = document.getElementById('viewer');
if (viewer) {
  const track = viewer.querySelector('.track');
  const slides = [...track.children];
  const [close, prev, next] = ['.x', '.prev', '.next'].map(s => viewer.querySelector(s));
  let at = 0;
  const load = i => {
    const img = slides[i]?.querySelector('img');
    if (!img || img.src || img.srcset) return;
    // Older browsers can't show AVIF, so they get the WebP copy.
    img.onerror = () => { img.onerror = null; img.removeAttribute('srcset'); img.src = img.dataset.src; };
    img.srcset = img.dataset.srcset;
  };
  const show = i => {
    at = i;
    load(i); load(i + 1); load(i - 1);
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
    try { history.replaceState(null, '', '#photo-' + (i + 1)); } catch {}
  };
  const go = (i, smooth) => {
    if (!slides[i]) return;
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    show(i);
    track.scrollTo({ left: slides[i].offsetLeft, behavior: smooth && !calm ? 'smooth' : 'instant' });
  };
  const open = i => {
    if (!slides[i]) return;
    if (!viewer.open) viewer.showModal();
    document.documentElement.style.overflow = 'hidden';
    go(i);
  };
  let settle;
  track.addEventListener('scroll', () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (viewer.open && i !== at) show(i);
    }, 90);
  });
  addEventListener('resize', () => viewer.open && go(at));
  close.onclick = () => viewer.close();
  prev.onclick = () => go(at - 1, true);
  next.onclick = () => go(at + 1, true);
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1, true); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1, true); }
  });
  viewer.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  });
  for (const a of document.querySelectorAll('[data-open]')) {
    a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      open(a.dataset.open - 1);
    });
  }
  const fromHash = () => {
    const m = location.hash.match(/^#photo-(\d+)$/);
    if (m) open(m[1] - 1);
  };
  addEventListener('hashchange', fromHash);
  fromHash();
}
