(() => {
  const images = document.querySelectorAll('img[src^="./publication/"]');
  const preview = document.createElement('div');
  preview.className = 'publication-preview';
  preview.hidden = true;
  preview.setAttribute('aria-hidden', 'true');
  const enlarged = document.createElement('img');
  enlarged.alt = '';
  preview.appendChild(enlarged);
  document.body.appendChild(preview);
  let active = null;

  function position() {
    if (!active) return;
    const source = active.getBoundingClientRect();
    const box = preview.getBoundingClientRect();
    const gap = 16;
    let left = source.right + gap;
    if (left + box.width > window.innerWidth - gap) left = source.left - box.width - gap;
    left = Math.max(gap, Math.min(left, window.innerWidth - box.width - gap));
    const top = Math.max(gap, Math.min(source.top + source.height / 2 - box.height / 2, window.innerHeight - box.height - gap));
    preview.style.left = `${left}px`;
    preview.style.top = `${top}px`;
  }

  function hide() {
    active = null;
    preview.hidden = true;
  }

  enlarged.addEventListener('load', position);
  images.forEach(img => {
    img.addEventListener('mouseenter', () => {
      if (!window.matchMedia('(hover: hover)').matches) return;
      active = img;
      enlarged.src = img.currentSrc || img.src;
      preview.hidden = false;
      position();
    });
    img.addEventListener('mouseleave', hide);
  });
  window.addEventListener('scroll', hide, { passive: true, capture: true });
  window.addEventListener('resize', hide);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hide();
  });
})();
