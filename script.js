const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.site-nav');

if (menuButton && menu) {
  menuButton.hidden = false;

  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
  }

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') === 'false');
  });

  menu.addEventListener('click', event => {
    if (!event.target.closest('a')) return;
    setMenu(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || menuButton.getAttribute('aria-expanded') !== 'true') return;
    setMenu(false);
    menuButton.focus();
  });
}

const motion = matchMedia('(prefers-reduced-motion: no-preference)');

if (motion.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.replace('is-pending', 'is-visible');
      revealObserver.unobserve(entry.target);
    }
  });

  for (const element of document.querySelectorAll('.reveal')) {
    if (element.getBoundingClientRect().top < window.innerHeight) continue;
    element.classList.add('is-pending');
    revealObserver.observe(element);
  }

  const formatNumber = new Intl.NumberFormat('de-DE');
  const countObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const number = entry.target;
      const target = Number(number.dataset.count);
      const start = performance.now();
      countObserver.unobserve(number);

      function count(now) {
        const progress = Math.min((now - start) / 630, 1);
        number.textContent = formatNumber.format(Math.round(target * (1 - (1 - progress) ** 3)));
        if (progress < 1 && motion.matches) requestAnimationFrame(count);
        else number.textContent = formatNumber.format(target);
      }

      requestAnimationFrame(count);
    }
  });

  for (const number of document.querySelectorAll('[data-count]')) countObserver.observe(number);
}

const pointerMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

for (const artwork of document.querySelectorAll('.hero-art')) {
  const motif = '.art-image, .art-punctuation, .hero-art-photo img';
  let frame;

  function resetMotif() {
    cancelAnimationFrame(frame);
    for (const property of ['--motif-x', '--motif-y', '--motif-angle']) {
      artwork.style.removeProperty(property);
    }
  }

  artwork.addEventListener('pointermove', event => {
    if (!pointerMotion.matches || event.pointerType !== 'mouse') return;
    if (!event.target.closest(motif)) {
      resetMotif();
      return;
    }
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const area = artwork.getBoundingClientRect();
      const x = (event.clientX - area.left) / area.width - .5;
      const y = (event.clientY - area.top) / area.height - .5;
      artwork.style.setProperty('--motif-x', `${x * 22}px`);
      artwork.style.setProperty('--motif-y', `${y * 18}px`);
      artwork.style.setProperty('--motif-angle', `${(x - y) * 4}deg`);
    });
  });
  artwork.addEventListener('pointerleave', resetMotif);
  pointerMotion.addEventListener('change', resetMotif);
}

for (const carousel of document.querySelectorAll('[data-carousel]')) {
  const slides = [...carousel.querySelectorAll('.quote-slide')];
  if (slides.length < 2) continue;

  const region = carousel.querySelector('.quote-slides');
  const controls = carousel.querySelector('.quote-controls');
  const position = carousel.querySelector('.quote-position');
  let current = 0;
  let visible = !('IntersectionObserver' in window);
  let timer;

  function showSlide(index, announce = false) {
    current = (index + slides.length) % slides.length;
    region.setAttribute('aria-live', announce ? 'polite' : 'off');
    slides.forEach((slide, number) => { slide.hidden = number !== current; });
    position.textContent = `${current + 1} / ${slides.length}`;
  }

  function schedule() {
    clearTimeout(timer);
    if (!motion.matches || !visible || document.hidden ||
        carousel.matches(':hover, :focus-within')) return;
    timer = setTimeout(() => {
      showSlide(current + 1);
      schedule();
    }, 8000);
  }

  carousel.querySelector('[data-prev]').addEventListener('click', () => showSlide(current - 1, true));
  carousel.querySelector('[data-next]').addEventListener('click', () => showSlide(current + 1, true));
  for (const event of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) {
    carousel.addEventListener(event, () => requestAnimationFrame(schedule));
  }
  motion.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { threshold: 0.25 }).observe(carousel);
  }

  showSlide(0);
  controls.hidden = false;
  schedule();
}

for (const [index, gallery] of [...document.querySelectorAll('[data-gallery]')].entries()) {
  const slides = [...gallery.querySelectorAll('.case-image')];
  const controls = gallery.querySelector('.case-gallery-controls');
  let current = 0;
  let visible = false;
  let timer;

  function showPhoto(next) {
    slides[current].setAttribute('aria-hidden', 'true');
    current = (next + slides.length) % slides.length;
    slides[current].setAttribute('aria-hidden', 'false');
  }

  function schedulePhoto() {
    clearTimeout(timer);
    if (!motion.matches || !visible || document.hidden || gallery.matches(':hover, :focus-within')) return;
    timer = setTimeout(() => {
      showPhoto(current + 1);
      schedulePhoto();
    }, 5600 + index * 480);
  }

  controls.querySelector('[data-prev]').addEventListener('click', () => showPhoto(current - 1));
  controls.querySelector('[data-next]').addEventListener('click', () => showPhoto(current + 1));
  controls.hidden = false;
  for (const event of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) {
    gallery.addEventListener(event, () => requestAnimationFrame(schedulePhoto));
  }
  motion.addEventListener('change', schedulePhoto);
  document.addEventListener('visibilitychange', schedulePhoto);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedulePhoto();
    }, { threshold: .35 }).observe(gallery);
  }
}

const caseDialog = document.querySelector('.case-dialog');
const caseOpeners = new Map();

if (typeof caseDialog?.showModal === 'function') {
  const title = caseDialog.querySelector('#case-dialog-title');
  const body = caseDialog.querySelector('.case-dialog-body');
  let opener;

  for (const card of document.querySelectorAll('.case-grid .case-card')) {
    const details = card.querySelector('.case-copy > details');
    const heading = card.querySelector('h3').textContent;
    const content = details.querySelector('.fold-body');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button-secondary case-detail-button';
    button.textContent = details.querySelector('summary').textContent;
    button.setAttribute('aria-label', `${button.textContent}: ${heading}`);
    button.setAttribute('aria-haspopup', 'dialog');
    details.replaceWith(button);

    button.addEventListener('click', () => {
      opener = button;
      title.textContent = heading;
      body.replaceChildren(content);
      if (!caseDialog.open) caseDialog.showModal();
      body.scrollTop = 0;
    });
    caseOpeners.set(card.id, button);
  }

  caseDialog.addEventListener('close', () => {
    if (!caseDialog.open) opener?.focus({ preventScroll: true });
  });
}

function openLinkedDetails() {
  const id = location.hash.slice(1);
  const opener = caseOpeners.get(id);
  if (opener) {
    opener.click();
    return;
  }
  const linked = document.getElementById(id);
  const details = linked?.matches('details') ? linked : linked?.querySelector(':scope > .case-copy > details');
  if (details) details.open = true;
}

openLinkedDetails();
window.addEventListener('hashchange', openLinkedDetails);
