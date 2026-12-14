/* =========================================================
   Kyari — Portfolio of Nandini Barnwal
   Plain JavaScript, no dependencies.
   ========================================================= */

/* ---------------------------------------------------------
   1. CONTACT DETAILS — edit these values, save, re-upload.
      Leave a value as '' to hide that button.
   --------------------------------------------------------- */
const CONTACT = {
  email: '',      // e.g. 'nandini@example.com'
  phone: '',      // e.g. '+91 98765 43210'
  linkedin: '',   // e.g. 'https://www.linkedin.com/in/your-profile'
  instagram: '',  // e.g. 'https://www.instagram.com/your-handle'
  behance: ''     // e.g. 'https://www.behance.net/your-profile'
};

/* ---------------------------------------------------------
   2. WEAVE LIBRARY DATA (images live in assets/img/)
   --------------------------------------------------------- */
const WEAVES = [
  ['plain', 'Plain Weave'],
  ['transverse', 'Transverse Weave'],
  ['zigzag-twill', 'Zig Zag Twill Weave'],
  ['honeycomb', 'Honeycomb Weave'],
  ['barleycorn', 'Barley Corn Weave'],
  ['broken-twill', 'Broken Twill Weave'],
  ['mock-leno', 'Mock Leno Weave'],
  ['sateen', 'Sateen Weave'],
  ['huckaback', 'Huck-a-Back Weave'],
  ['hopsack', 'Hopsack Weave'],
  ['ribbed-regular-irregular', 'Ribbed Weave (Regular + Irregular)'],
  ['ribbed-warp-weft', 'Ribbed Weave (Warp + Weft)'],
  ['twill-lht-rht-pointed', 'Twill Weave (LHT + RHT + Pointed)'],
  ['diamond-birds-eye', 'Diamond Weave (Bird’s Eye)'],
  ['basket-irregular', 'Basket Weave (Irregular)'],
  ['curve', 'Curve Weave'],
  ['diaper', 'Diaper Weave'],
  ['basket-regular', 'Basket Weave (Regular)']
];

const ICONS = {
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  behance: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.2 11.3c.9-.4 1.4-1.1 1.4-2.2C9.6 7 8 6 6 6H1v12h5.2c2.1 0 4-1 4-3.4 0-1.5-.7-2.8-2-3.3zM3.6 8h2.1c.8 0 1.5.2 1.5 1.1 0 .8-.6 1.2-1.4 1.2H3.6zm2.3 7.9H3.6v-3.4h2.4c1 0 1.6.4 1.6 1.7 0 1.4-1 1.7-1.7 1.7zM15 7h5v1.3h-5zm2.6 2.3c-2.8 0-4.6 1.8-4.6 4.5 0 2.8 1.7 4.5 4.6 4.5 2.1 0 3.5-1 4.2-3h-2.2c-.2.7-1.1 1.1-1.9 1.1-1.4 0-2.1-.8-2.1-2.1h6.4c.2-2.9-1.4-5-4.4-5zm-2 3.4c.1-1.1.8-1.8 1.9-1.8 1.2 0 1.8.7 1.9 1.8z"/></svg>'
};

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- contact buttons ---------- */
  const cl = document.getElementById('contactLinks');
  const items = [];
  if (CONTACT.email) items.push(['email', 'mailto:' + CONTACT.email, CONTACT.email]);
  if (CONTACT.phone) items.push(['phone', 'tel:' + CONTACT.phone.replace(/\s/g, ''), CONTACT.phone]);
  if (CONTACT.linkedin) items.push(['linkedin', CONTACT.linkedin, 'LinkedIn']);
  if (CONTACT.instagram) items.push(['instagram', CONTACT.instagram, 'Instagram']);
  if (CONTACT.behance) items.push(['behance', CONTACT.behance, 'Behance']);
  cl.innerHTML = items.map(([k, href, label]) =>
    `<a href="${href}" ${/^https?:/.test(href) ? 'target="_blank" rel="noopener"' : ''}>${ICONS[k]}<span>${label}</span></a>`
  ).join('');

  /* ---------- weave grid ---------- */
  const wg = document.getElementById('weaveGrid');
  wg.innerHTML = WEAVES.map(([slug, name], i) => `
    <button class="weave reveal" data-lightbox="weave" data-pair="assets/img/weave-${slug}-spec.jpg"
      data-full="assets/img/weave-${slug}-fabric.jpg" data-caption="${name} — woven swatch &amp; specification sheet">
      <div class="weave__img"><img src="assets/img/weave-${slug}-fabric.jpg" alt="${name} swatch" loading="lazy"></div>
      <div class="weave__name"><small>No. ${String(i + 1).padStart(2, '0')}</small>${name}</div>
    </button>`).join('');

  /* ---------- nav ---------- */
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 60);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', false); document.body.style.overflow = '';
  }));

  /* active link highlighting */
  const map = { about: 'about', work: 'work', 'eco-print': 'work', padma: 'work', fleecy: 'work', herbarium: 'work', chaos: 'work', experience: 'experience', skills: 'skills', contact: 'contact' };
  const links = [...document.querySelectorAll('#navLinks a')];
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const key = map[e.target.id];
      links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + key));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(map).forEach(id => { const el = document.getElementById(id); if (el) secObs.observe(el); });

  /* ---------- reveal on scroll ---------- */
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const sibs = [...e.target.parentElement.children].filter(c => c.classList.contains('reveal'));
        const idx = Math.max(0, sibs.indexOf(e.target));
        e.target.style.transitionDelay = Math.min(idx * 70, 420) + 'ms';
        e.target.classList.add('is-in');
        revObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

  /* ---------- hero parallax ---------- */
  const heroBg = document.querySelector('.hero__bg');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroBg && !reduce) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) heroBg.style.translate = `0 ${y * 0.25}px`;
    }, { passive: true });
  }

  /* ---------- before / after compare ---------- */
  const cmp = document.getElementById('compare');
  if (cmp) {
    const range = cmp.querySelector('input');
    const set = v => cmp.style.setProperty('--pos', v + '%');
    range.addEventListener('input', e => set(e.target.value));
    set(range.value);
  }

  /* ---------- lightbox ---------- */
  const lb = document.getElementById('lightbox');
  const media = document.getElementById('lbMedia');
  const cap = document.getElementById('lbCaption');
  const count = document.getElementById('lbCount');
  let group = [], index = 0, lastFocus = null;

  const render = () => {
    const el = group[index];
    const img = el.dataset.full || el.querySelector('img').getAttribute('src');
    const alt = el.querySelector('img').getAttribute('alt') || '';
    const pair = el.dataset.pair;
    media.classList.toggle('is-pair', !!pair);
    media.innerHTML = `<img src="${img}" alt="${alt}">` + (pair ? `<img src="${pair}" alt="Specification sheet">` : '');
    cap.innerHTML = el.dataset.caption || alt;
    count.textContent = group.length > 1 ? `${index + 1} / ${group.length}` : '';
    lb.querySelector('.lightbox__prev').style.display = group.length > 1 ? '' : 'none';
    lb.querySelector('.lightbox__next').style.display = group.length > 1 ? '' : 'none';
  };
  const open = (el) => {
    group = [...document.querySelectorAll(`[data-lightbox="${el.dataset.lightbox}"]`)];
    index = group.indexOf(el);
    lastFocus = el;
    render();
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lightbox__close').focus();
  };
  const close = () => {
    lb.classList.remove('is-open');
    setTimeout(() => { lb.hidden = true; media.innerHTML = ''; }, 250);
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  const step = d => { index = (index + d + group.length) % group.length; render(); };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-lightbox]');
    if (t) { e.preventDefault(); open(t); }
  });
  lb.querySelector('.lightbox__close').addEventListener('click', close);
  lb.querySelector('.lightbox__prev').addEventListener('click', () => step(-1));
  lb.querySelector('.lightbox__next').addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  let sx = 0;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });
});
