// src/scripts/motion.js: entrance transitions, image skeletons, current section in the menu and back to top.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = (s) => [...document.querySelectorAll(s)];

// skeleton shimmer until each picture has arrived. Added by script, so nothing is hidden without it.
all('.wheel-card img, .zoom img').forEach((img) => {
  if (img.complete) return;
  const frame = img.parentElement;
  frame.classList.add('waiting');
  const done = () => frame.classList.remove('waiting');
  img.addEventListener('load', done, { once: true });
  img.addEventListener('error', done, { once: true });
});

// elements rise into place the first time they are seen
if (!still && 'IntersectionObserver' in window) {
  const items = all('main h2:not(.wheel h2), .hero>div>*, .case-head, .case-shots figure, .bento article, .wf, .about>div, .facts div, .skills div, .timeline li, #contact .actions, .sign');
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
      seen.unobserve(target);
      target.style.opacity = '';
      target.animate([{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: Math.min(i * 90, 540), easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => { el.style.opacity = '0'; seen.observe(el); });
}

// underline the menu entry for the section on screen
const links = all('header nav a, .to-top');
const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) links.forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === `#${e.target.id}`));
}), { rootMargin: '-45% 0px -50% 0px' });
all('main section[id]').forEach((s) => spy.observe(s));

const top = document.querySelector('.to-top');
const showTop = () => top.classList.toggle('on', scrollY > innerHeight * 1.5);
addEventListener('scroll', showTop, { passive: true }); showTop();
top.addEventListener('click', () => scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }));
