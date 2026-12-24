import { content } from './content.js';
import { render, sections } from './template.js';

const app = document.querySelector('#app');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = new URL(document.body.dataset.root, location.href).href;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* özel pencere */ } },
};

let lang = document.body.dataset.lang;
let $ = {}; // dil değişince yeniden toplanan öğeler
let map = {}; // ölçüler
let stop = '';
let stage, toy;

/* ---------- Dil ---------- */

function setLang(next, { remember = true } = {}) {
  if (next === lang) return;
  const id = stop || 'home';
  const before = document.getElementById(id);
  const ratio = before ? (scrollY - before.offsetTop) / before.offsetHeight : 0;
  lang = next;
  if (remember) store.set('lang', lang);
  document.documentElement.lang = lang;
  document.title = content[lang].title;
  app.innerHTML = render(content[lang], lang, root);
  try { history.replaceState(null, '', new URL(lang === 'en' ? 'en/' : './', root)); } catch { /* gömülü önizleme */ }
  stop = '';
  bind();
  const after = document.getElementById(id);
  scrollTo({ top: after.offsetTop + ratio * after.offsetHeight, behavior: 'instant' });
}

/* ---------- DOM ---------- */

function bind() {
  const q = (s) => app.querySelector(s);
  const all = (s) => [...app.querySelectorAll(s)];
  $ = { rail: q('.rail'), line: q('.line'), fill: q('.fill'), stops: all('[data-stop]'), secs: sections.map((id) => q('#' + id)) };
  all('[data-set]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); setLang(a.dataset.set); }));
  bindTopics(all('[data-code]'));
  const copy = q('[data-copy]');
  const label = copy.textContent;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      copy.textContent = copy.dataset.done;
    } catch {
      const r = document.createRange();
      r.selectNodeContents(q('.mailto'));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
    }
    setTimeout(() => { copy.textContent = label; }, 1800);
  });
  toy?.language(content[lang].robot, q('.whip'));
  measure();
}

function measure() {
  const vh = innerHeight;
  const max = document.documentElement.scrollHeight - vh;
  const starts = $.secs.map((s) => Math.min(s.offsetTop, max));
  const line = $.line.getBoundingClientRect();
  map = { vh, small: innerWidth <= 860, max, starts, line };
  stage?.size();
  toy?.resize(line.top + 1);
}

/* ---------- Kaydırma ---------- */

// Her bölümde kod yağmurunun parlaklığı ve metin tarafının karartılması
const MOOD = { home: [1.15, 1], focus: [0.85, 1], experience: [0.14, 0], work: [0.14, 0], skills: [0.14, 0], about: [0.16, 0], contact: [1, 1] };
const view = { travel: 0, gain: 1, left: 1, lift: 0, box: null };

let mood = 1;
function onScroll(y) {
  let s = 0;
  map.starts.forEach((v, i) => { if (y >= v - map.vh * 0.45) s = i; });
  const id = sections[s];
  if (id !== stop) {
    stop = id;
    $.stops.forEach((a) => (a.dataset.stop === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    if (id === 'contact') toy?.say(content[lang].robot.end);
  }
  document.body.classList.toggle('past-hero', y > map.vh * 0.6);
  const [gain, left] = MOOD[id];
  mood = map.small ? (gain >= 1 ? 0.62 : gain > 0.5 ? 0.36 : 0.12) : gain;
  view.left = map.small ? 0 : left;
}

function progress(y) {
  const { starts } = map, n = starts.length - 1;
  for (let i = 0; i < n; i++) if (y < starts[i + 1]) return clamp((i + (y - starts[i]) / Math.max(1, starts[i + 1] - starts[i])) / n, 0, 1);
  return 1;
}

/* ---------- Kodun konusu ---------- */

// Fareyle üzerine gelinen, yoksa ekranın ortasındaki başlığın kodu akar
let hovered = null, centered = null, watcher = null;
const canHover = matchMedia('(hover: hover)').matches;

function bindTopics(items) {
  hovered = centered = null;
  watcher?.disconnect();
  watcher = new IntersectionObserver((list) => {
    for (const e of list) {
      if (e.isIntersecting) centered = e.target;
      else if (centered === e.target) centered = null;
    }
  }, { rootMargin: '-46% 0px -46% 0px' });
  for (const el of items) {
    if (!canHover || el.classList.contains('big')) watcher.observe(el);
    if (el.classList.contains('big')) continue;
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovered = el; });
    el.addEventListener('pointerleave', () => { if (hovered === el) hovered = null; });
  }
}

function applyTopic() {
  const el = hovered ?? centered;
  stage.topic(el?.dataset.code ?? 'mix');
  const box = el && !el.classList.contains('big') && !map.small ? el.closest('[data-box]') ?? el : null;
  view.box = box?.getBoundingClientRect() ?? null;
  if (box) {
    const range = document.createRange();
    range.selectNodeContents(box.closest('section').querySelector('h2'));
    view.head = range.getBoundingClientRect();
  }
  // Konu seçiliyken yağmur, okunan kutunun dışında öne çıkar
  view.lift = el && !el.classList.contains('big') ? (map.small ? 0.2 : 0.62) : 0;
}

/* ---------- İmleç ---------- */

const mouse = { x: 0, y: 0, px: 0, on: false, seen: false };
let fade;
const point = (x, y) => {
  mouse.x = (x / innerWidth) * 2 - 1;
  mouse.y = (y / innerHeight) * 2 - 1;
  mouse.px = x;
  mouse.on = true;
};
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mouse.seen = true; point(e.clientX, e.clientY); } }, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { mouse.on = false; });
addEventListener('touchmove', (e) => {
  point(e.touches[0].clientX, e.touches[0].clientY);
  clearTimeout(fade);
  fade = setTimeout(() => { mouse.on = false; }, 350);
}, { passive: true });

/* ---------- Döngü ---------- */

let last = 0, sy = scrollY;
function tick(ms) {
  requestAnimationFrame(tick);
  const dt = clamp((ms - last) / 1000, 0.001, 0.05), t = ms / 1000;
  last = ms;
  const y = clamp(scrollY, 0, map.max);
  sy = reduced ? y : sy + (y - sy) * (1 - Math.exp(-dt * 8));
  if (Math.abs(y - sy) < 0.3) sy = y;
  onScroll(y);
  const p = progress(sy);
  $.fill.style.transform = `scaleX(${p})`;
  const pad = map.small ? 32 : 40;
  toy?.update(dt, t, clamp(map.line.left + p * map.line.width, pad, innerWidth - pad), mouse.seen ? mouse.px : null);
  if (stage) {
    view.travel = (sy / map.vh) * 9;
    applyTopic();
    view.gain = Math.max(mood, view.lift);
    stage.frame(dt, t, view, mouse);
  }
}

/* ---------- Başlangıç ---------- */

const saved = store.get('lang');
const wants = saved ?? (navigator.language?.startsWith('tr') ? 'tr' : 'en');
bind();
if (wants !== lang && !location.pathname.includes('/en/')) setLang(wants, { remember: false });
new ResizeObserver(() => measure()).observe(document.body);
addEventListener('resize', measure);
document.fonts.ready.then(measure);
requestAnimationFrame(tick);

// Metin önce görünür; 3D ayrı dosyadan sonra yüklenir. WebGL yoksa site yine çalışır.
(async () => {
  try {
    const [{ createStage }, { createToy }] = await Promise.all([import('./scene/stage.js'), import('./toy.js'), document.fonts.load('700 50px "Courier Prime"')]);
    const canvas = Object.assign(document.createElement('canvas'), { id: 'stage' });
    canvas.setAttribute('aria-hidden', 'true');
    document.body.append(canvas);
    stage = await createStage(canvas, { reduced });
    canvas.classList.add('on');
    toy = createToy({ reduced });
    toy.language(content[lang].robot, app.querySelector('.whip'));
    measure();
    toy.show();
    if (import.meta.env.DEV || import.meta.env.MODE === 'demo') window.__site = { stage, toy, view };
  } catch (err) {
    console.warn('3D sahne başlatılamadı, site metinle devam ediyor.', err);
  }
})();
