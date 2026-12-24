import { createRobot, CENTER, VIEW } from './scene/robot.js';

// Robotla oynama: yürüme, tutma, fırlatma, düşme ve kırbaç.
const G = 2500; // yerçekimi, piksel/sn²
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pick = (list) => list[Math.floor(Math.random() * list.length)];

export function createToy({ reduced }) {
  const el = Object.assign(document.createElement('button'), { className: 'bot', type: 'button' });
  const canvas = document.createElement('canvas');
  const bubble = Object.assign(document.createElement('span'), { className: 'bubble' });
  bubble.setAttribute('role', 'status');
  el.append(canvas, bubble);
  const fx = Object.assign(document.createElement('canvas'), { id: 'fx' });
  fx.setAttribute('aria-hidden', 'true');
  document.body.append(el, fx);
  const robot = createRobot(canvas);
  const g = fx.getContext('2d');

  let words = {}, S = 200, unit = 42, W = innerWidth, floor = innerHeight, dpr = 1;
  let mode = 'walk'; // walk, held, air, down
  let x = null, y = 0, vx = 0, vy = 0, ang = 0, va = 0; // y: gövdenin yerden yüksekliği
  let walkV = 0, back = false, timer = 0, flail = 0, dizzy = 0, hurry = 0, flee = 0;
  const stand = () => CENTER * unit;
  const support = () => (Math.abs(Math.cos(ang)) * CENTER + Math.abs(Math.sin(ang)) * 0.5) * unit;
  const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

  /* ---- Balon ---- */
  let hide;
  const say = (text) => {
    bubble.textContent = text;
    bubble.classList.add('on');
    clearTimeout(hide);
    hide = setTimeout(() => bubble.classList.remove('on'), 1900);
  };

  /* ---- Saçılan vidalar ---- */
  const bits = [];
  const scatter = (px, py, n, power) => {
    if (reduced) return;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI * (0.1 + Math.random() * 0.8), v = power * (0.4 + Math.random() * 0.8);
      bits.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 2.5 + Math.random() * 3, a: Math.random() * 6, life: 1.1, c: Math.random() < 0.5 ? '#c79a4b' : '#b4683f' });
    }
  };

  /* ---- Yere çarpınca kalkan toz ---- */
  const dust = [];
  const puff = document.createElement('canvas');
  puff.width = puff.height = 64;
  {
    const p = puff.getContext('2d'), c = p.createRadialGradient(32, 32, 2, 32, 32, 32);
    c.addColorStop(0, 'rgba(190,160,128,.5)'); c.addColorStop(0.5, 'rgba(170,140,110,.2)'); c.addColorStop(1, 'rgba(150,120,95,0)');
    p.fillStyle = c; p.fillRect(0, 0, 64, 64);
  }
  const raise = (n, power) => {
    if (reduced) return;
    for (let i = 0; i < n; i++) {
      const s = (i / (n - 1) - 0.5) * 2;
      dust.push({ x: x + s * 22, y: floor - 5, vx: s * 150 * power + (Math.random() - 0.5) * 40, vy: -20 - Math.random() * 45 * power, r: 12 + Math.random() * 14 * power, life: 1 });
    }
  };

  /* ---- Tutma ve fırlatma ---- */
  const trail = [];
  let grab = null;
  el.addEventListener('pointerdown', (e) => {
    if (whip.on || e.button) return;
    el.setPointerCapture(e.pointerId);
    grab = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: x - e.clientX, oy: floor - y - e.clientY, px: e.clientX, py: e.clientY };
    trail.length = 0;
  });
  el.addEventListener('pointermove', (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    grab.px = e.clientX; grab.py = e.clientY;
    trail.push([performance.now(), e.clientX, e.clientY]);
    if (trail.length > 12) trail.shift();
    if (mode !== 'held' && Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) > 6) {
      mode = 'held'; va = 0;
      document.body.classList.add('holding');
      say(pick(words.held));
    }
  });
  const release = (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    grab = null;
    document.body.classList.remove('holding');
    if (mode !== 'held') { if (e.type === 'pointerup') poke(); return; }
    const now = performance.now(), recent = trail.filter((p) => now - p[0] < 160);
    vx = vy = 0;
    if (recent.length > 1) {
      const [a, b] = [recent[0], recent.at(-1)], dt = Math.max(16, b[0] - a[0]) / 1000;
      vx = clamp((b[1] - a[1]) / dt, -2600, 2600);
      vy = clamp(-(b[2] - a[2]) / dt, -2200, 2200);
    }
    va = clamp(-vx * 0.007, -13, 13);
    mode = 'air';
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
  el.addEventListener('click', (e) => { if (e.detail === 0 && mode === 'walk') poke(); }); // klavye
  const poke = () => {
    robot.hop();
    say(pick(words.click));
  };

  const land = (hard) => {
    raise(hard ? 9 : 4, hard ? 1 : 0.55);
    if (hard) scatter(x, floor - 14, 9, 460);
  };

  /* ---- Kırbaç: verlet ip ---- */
  const N = 24;
  const whip = { on: false, pts: [], px: 0, py: 0, seg: 15, cool: 0, crack: 0, cx: 0, cy: 0, dir: 1 };
  addEventListener('pointermove', (e) => { if (Math.abs(e.clientX - whip.px) > 2) whip.dir = Math.sign(e.clientX - whip.px); whip.px = e.clientX; whip.py = e.clientY; }, { passive: true });
  addEventListener('pointerdown', (e) => {
    if (!whip.on || e.target.closest?.('.whip')) return;
    whip.px = e.clientX; whip.py = e.clientY;
    lash();
  });
  function lash() {
    // Robota doğru, erişim dışındaysa son hareket yönünde savrulur
    const tx = x - whip.px, ty = floor - y - whip.py, d = Math.hypot(tx, ty) || 1;
    const near = d < whip.seg * N * 1.35;
    const ux = near ? tx / d : whip.dir, uy = near ? ty / d : -0.15;
    whip.pts.forEach((p, i) => {
      const k = (i / N) ** 0.8, arc = Math.sin((i / N) * Math.PI) * 16;
      p.ox = p.x - (ux * 52 * k + uy * arc);
      p.oy = p.y - (uy * 52 * k - Math.abs(ux) * arc);
    });
  }
  function stepWhip(dt) {
    const { pts, seg } = whip, sub = 2, h = Math.min(dt, 0.033) / sub;
    for (let s = 0; s < sub; s++) {
      for (const p of pts) {
        const dx = (p.x - p.ox) * 0.986, dy = (p.y - p.oy) * 0.986;
        p.ox = p.x; p.oy = p.y;
        p.x += dx; p.y += dy + 1500 * h * h;
      }
      for (let it = 0; it < 9; it++) {
        pts[0].x += (whip.px - pts[0].x); pts[0].y += (whip.py - pts[0].y);
        for (let i = 1; i < N; i++) {
          const a = pts[i - 1], b = pts[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, k = (d - seg) / d;
          const wa = i === 1 ? 0 : 0.38; // uca doğru hafifler, savrulma uca taşınır
          a.x += dx * k * wa; a.y += dy * k * wa;
          b.x -= dx * k * (1 - wa); b.y -= dy * k * (1 - wa);
        }
      }
    }
    whip.cool -= dt; whip.crack -= dt * 5;
    const v = (p) => Math.hypot(p.x - p.ox, p.y - p.oy) / h, tip = pts[N - 1], sp = v(tip);
    if (sp > 2300 && whip.crack < -1.5) { whip.crack = 1; whip.cx = tip.x; whip.cy = tip.y; }
    if (whip.cool < 0 && mode !== 'held') {
      const by = floor - y;
      for (let i = 7; i < N; i++) {
        const p = pts[i];
        if (Math.hypot(p.x - x, p.y - by) < unit * 1.05 && v(p) > 520) { hit(Math.sign(p.x - p.ox) || 1, p); break; }
      }
    }
  }
  function hit(d, p) {
    whip.cool = 0.5; whip.crack = 1; whip.cx = p.x; whip.cy = p.y;
    if (mode === 'air') { vx += d * 420; vy += 260; va -= d * 5; }
    else { vx = d * 250; vy = 560; va = 0; ang = 0; mode = 'air'; y = Math.max(y, stand()); }
    hurry = 4; flee = d * 190;
    scatter(p.x, p.y, 5, 330);
    say(pick(words.hit));
  }
  function toggle(on = !whip.on) {
    whip.on = on;
    document.body.classList.toggle('whipping', on);
    if (on) whip.pts = Array.from({ length: N }, (_, i) => { const p = { x: whip.px, y: whip.py + i * whip.seg }; p.ox = p.x; p.oy = p.y; return p; });
    label();
  }
  let button = null;
  const label = () => {
    if (!button) return;
    button.hidden = false;
    button.setAttribute('aria-pressed', whip.on);
    button.querySelector('span').textContent = whip.on ? words.whipOn : words.whip;
    button.title = whip.on ? words.whipOn : words.whip;
  };
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && whip.on) toggle(false); });

  /* ---- Çizim katmanı: yalnızca kırbaç, vida ya da toz varken çalışır ---- */
  let live = false;
  function drawFx(dt) {
    const need = whip.on || bits.length > 0 || dust.length > 0;
    if (!need) { if (live) { g.clearRect(0, 0, W, fx.height); fx.style.display = 'none'; live = false; } return; }
    if (!live) { fx.style.display = 'block'; live = true; }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, innerHeight);
    for (let i = dust.length - 1; i >= 0; i--) {
      const p = dust[i];
      p.life -= dt * 1.35; p.vx *= Math.exp(-dt * 3); p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 34;
      if (p.life <= 0) { dust.splice(i, 1); continue; }
      g.globalAlpha = p.life;
      g.drawImage(puff, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    }
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i];
      b.vy += 1700 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += dt * 9; b.life -= dt;
      if (b.y > floor - b.r) { b.y = floor - b.r; b.vy *= -0.4; b.vx *= 0.7; }
      if (b.life < 0) { bits.splice(i, 1); continue; }
      g.globalAlpha = Math.min(1, b.life * 3);
      g.fillStyle = b.c;
      g.beginPath();
      for (let k = 0; k < 6; k++) g.lineTo(b.x + Math.cos(b.a + k * 1.047) * b.r, b.y + Math.sin(b.a + k * 1.047) * b.r);
      g.fill();
    }
    g.globalAlpha = 1;
    if (!whip.on) return;
    stepWhip(dt);
    const { pts } = whip;
    g.lineCap = g.lineJoin = 'round';
    for (const [col, extra] of [['#2a1710', 2.4], ['#a5623a', 0]]) {
      g.strokeStyle = col;
      for (let i = 1; i < N - 1; i++) {
        const a = pts[i - 1], b = pts[i], c = pts[i + 1];
        g.lineWidth = 5.4 * (1 - i / N) + 1.2 + extra;
        g.beginPath();
        g.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
        g.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
        g.stroke();
      }
    }
    const an = Math.atan2(pts[2].y - pts[0].y, pts[2].x - pts[0].x);
    g.save();
    g.translate(pts[0].x, pts[0].y); g.rotate(an);
    g.fillStyle = '#4a2a1c'; g.beginPath(); g.roundRect(-40, -5.5, 44, 11, 5); g.fill();
    g.fillStyle = '#c79a4b'; g.fillRect(-2, -7, 6, 14); g.fillRect(-28, -6, 3, 12); g.fillRect(-18, -6, 3, 12);
    g.beginPath(); g.arc(-41, 0, 7.5, 0, 7); g.fill();
    g.restore();
    if (whip.crack > 0) {
      g.strokeStyle = '#ffdf9a'; g.lineWidth = 2.5; g.globalAlpha = whip.crack;
      const r = 30 * (1.25 - whip.crack);
      g.beginPath();
      for (let k = 0; k < 8; k++) { const q = k * 0.785 + 0.3; g.moveTo(whip.cx + Math.cos(q) * r * 0.45, whip.cy + Math.sin(q) * r * 0.45); g.lineTo(whip.cx + Math.cos(q) * r, whip.cy + Math.sin(q) * r); }
      g.stroke();
      g.globalAlpha = 1;
    }
  }

  return {
    say, robot, state: () => ({ mode, x, y, ang, whip: whip.on }),
    language(w, btn) {
      words = w;
      button = btn;
      el.setAttribute('aria-label', w.label);
      button.addEventListener('click', () => toggle());
      label();
    },
    show: () => el.classList.add('on'),
    resize(floorY) {
      W = innerWidth; floor = floorY;
      S = el.offsetWidth; unit = S / VIEW;
      whip.seg = W < 860 ? 10 : 15;
      dpr = Math.min(devicePixelRatio, 1.5);
      fx.width = W * dpr; fx.height = innerHeight * dpr;
      live = false;
      robot.size(S, S);
      if (mode === 'walk' || !y) y = stand();
    },
    update(dt, t, goal, mouseX) {
      if (x === null) { x = goal; y = stand(); }
      const edge = unit * 0.6;
      hurry = Math.max(0, hurry - dt);
      flee *= Math.exp(-dt * 0.9);

      if (mode === 'walk') {
        const to = clamp(goal + (hurry > 0 ? flee : 0), edge, W - edge), prev = x;
        let step = (to - x) * (1 - Math.exp(-dt * 7));
        if (back) { // fırlatıldığı yerden koşarak döner
          const max = 460 * dt;
          step = clamp(to - x, -max, max);
          if (Math.abs(to - x) < 2) back = false;
        }
        x = Math.abs(to - x) < 0.4 ? to : x + step;
        walkV += ((x - prev) / Math.max(dt, 0.001) - walkV) * Math.min(1, dt * 14);
        y = stand(); ang = 0;
      } else if (mode === 'held') {
        const nx = clamp(grab.px + grab.ox, 0, W), ny = Math.max(support() * 0.9, floor - (grab.py + grab.oy));
        const hv = (nx - x) / Math.max(dt, 0.001);
        va += (-ang * 70 - va * 6 - clamp(hv, -1800, 1800) * 0.055) * dt; // elde sallanır
        ang += va * dt;
        x = nx; y = ny; walkV = 0;
      } else if (mode === 'air') {
        vy -= G * dt;
        x += vx * dt; y += vy * dt; ang += va * dt;
        if (x < edge || x > W - edge) {
          x = clamp(x, edge, W - edge);
          if (Math.abs(vx) > 500) scatter(x, floor - y, 4, 300);
          vx *= -0.6; va *= -0.7;
        }
        const top = floor - unit * 0.7;
        if (y > top) { y = top; vy = -Math.abs(vy) * 0.4; }
        const s = support();
        if (y < s && vy < 0) {
          y = s;
          const speed = -vy;
          if (speed > 420) {
            land(speed > 1000);
            if (speed > 1000) dizzy = 1;
            vy = speed * 0.36; vx *= 0.66; va = clamp(-vx * 0.012 + va * 0.35, -9, 9);
          } else {
            vy = 0; land(false);
            ang = wrapAngle(ang);
            mode = 'down';
            timer = Math.abs(ang) < 0.7 && !dizzy ? 0.05 : 1.25;
            if (timer > 1) say(pick(words.land));
          }
        }
        walkV = 0;
      } else if (mode === 'down') {
        timer -= dt;
        vx *= Math.exp(-dt * 7); x = clamp(x + vx * dt, edge, W - edge);
        const lying = Math.abs(ang) > 0.7;
        const rest = timer > 0 && lying ? Math.sign(ang) * Math.PI / 2 : 0;
        ang += (rest - ang) * (1 - Math.exp(-dt * (timer > 0 ? 12 : 7)));
        y = support();
        if (timer <= 0 && Math.abs(ang) < 0.03) { mode = 'walk'; back = true; walkV = 0; }
      }

      const wild = mode === 'held' || mode === 'air' ? 1 : 0;
      flail += (wild - flail) * (1 - Math.exp(-dt * 10));
      if (mode === 'walk') dizzy = Math.max(0, dizzy - dt * 0.9);
      el.style.transform = `translate3d(${(x - S / 2).toFixed(1)}px,${(floor - y - S / 2).toFixed(1)}px,0)`;
      const look = mouseX === null ? 0 : clamp((mouseX - x) / 500, -1, 1);
      robot.update(dt, t, reduced && mode === 'walk' ? 0 : walkV * (hurry > 0 ? 1.7 : 1), look, reduced, { ang, flail, dizzy });
      robot.draw();
      drawFx(dt);
    },
  };
}
