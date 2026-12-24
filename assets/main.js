(() => {
  const root = document.documentElement;

  // Idioma: recuerda la elección (la cookie la lee vercel.json; localStorage, las páginas de contraseña)
  document.querySelectorAll('[data-lang]').forEach(a => a.addEventListener('click', () => {
    document.cookie = `grupyx-lang=${a.dataset.lang}; path=/; max-age=31536000; samesite=lax`;
    try { localStorage.setItem('grupyx-lang', a.dataset.lang); } catch {}
    if (location.hash) a.hash = location.hash;
  }));

  // En iPhone, el botón de la cabecera va directo al App Store
  const store = document.querySelector('.stores .store');
  if (store && /iPhone|iPod/.test(navigator.userAgent))
    document.querySelectorAll('[data-store]').forEach(b => { b.href = store.href; });

  const top = document.getElementById('top');
  const menu = document.querySelector('.menu');
  menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const col = document.querySelector('.col-b');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    top.classList.toggle('stuck', scrollY > 24);
    if (col && !calm) {
      const r = col.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      col.style.transform = `translateY(${(0.5 - p) * Math.min(120, innerWidth * .08)}px)`;
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const items = document.querySelectorAll('.reveal');
  if (calm || !('IntersectionObserver' in window)) items.forEach(i => i.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(i => io.observe(i));
  }

  // Solicitud de eliminación de cuenta: prepara el correo; el envío lo hace el usuario desde su buzón.
  const form = document.getElementById('delete-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const d = form.dataset;
    const body = d.body.replace('{email}', form.email.value.trim()).replace('{nick}', form.nick.value.trim() || '-');
    const out = document.getElementById('delete-next');
    out.hidden = false;
    out.querySelector('textarea').value = body;
    out.focus();
    location.href = `mailto:${d.to}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
  });
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const area = document.querySelector(b.dataset.copy);
    try { await navigator.clipboard.writeText(area.value); b.textContent = b.dataset.done; } catch { area.select(); }
  }));
})();
