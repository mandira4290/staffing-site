document.documentElement.classList.add('js');

const toggle = (button, target) => button.addEventListener('click', () =>
  button.setAttribute('aria-expanded', target.classList.toggle('open')));
toggle(document.querySelector('.burger'), document.querySelector('.menu'));
toggle(document.querySelector('.drop button'), document.querySelector('.drop'));

const observer = new IntersectionObserver(entries => entries
  .filter(e => e.isIntersecting)
  .forEach(e => { e.target.classList.add('show'); observer.unobserve(e.target); }), { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const nav = document.querySelector('.nav');
const timeline = document.querySelector('.timeline');
const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  if (!timeline) return;
  const { top, height } = timeline.getBoundingClientRect();
  timeline.style.setProperty('--progress', Math.min(1, Math.max(0, (window.innerHeight * 0.75 - top) / height)));
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = v => Math.min(1, Math.max(0, v));

const paragraph = document.querySelector('.words');
let words = [];
if (paragraph && !calm) {
  paragraph.innerHTML = paragraph.textContent.trim().split(' ').map(w => `<span>${w}</span>`).join(' ');
  words = [...paragraph.children];
}
const hscroll = document.querySelector('.hscroll');
const track = document.querySelector('.track');
const animate = () => {
  if (words.length) {
    const done = clamp((innerHeight * 0.85 - paragraph.getBoundingClientRect().top) / (innerHeight * 0.6)) * words.length;
    words.forEach((w, i) => w.style.opacity = i < done ? 1 : 0.15);
  }
  if (!hscroll) return;
  const pinned = innerWidth > 900 && !calm;
  const progress = clamp(-hscroll.getBoundingClientRect().top / (hscroll.offsetHeight - innerHeight));
  track.style.transform = pinned ? `translateX(${-progress * Math.max(0, track.offsetWidth - innerWidth)}px)` : '';
};
addEventListener('scroll', animate, { passive: true });
addEventListener('resize', animate);
animate();

const cards = [...document.querySelectorAll('.flow article')];
let current = 0;
const arrange = () => cards.forEach((card, i) => {
  let offset = (i - current + cards.length) % cards.length;
  if (offset > cards.length / 2) offset -= cards.length;
  const far = Math.abs(offset);
  card.style.transform = `translateX(${offset * 190}px) translateZ(${-far * 140}px) rotateY(${-offset * 22}deg)`;
  card.style.opacity = far > 2 ? 0 : 1;
  card.style.zIndex = 10 - far;
});
arrange();
if (!calm && cards.length) setInterval(() => { current = (current + 1) % cards.length; arrange(); }, 2500);
