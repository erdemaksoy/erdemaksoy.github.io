import * as THREE from 'three';
import { createRain } from './rain.js';

export async function createStage(canvas, { reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(56, 1, 0.5, 60);
  const small = innerWidth <= 860;
  const rain = createRain(small ? 150 : 280);
  const u = rain.uniforms;
  scene.add(rain.mesh);

  let tier = 0, dpr = 1.25;
  const size = () => {
    const w = innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, dpr));
    renderer.setSize(w, h, false);
    camera.aspect = u.uAspect.value = w / h;
    camera.updateProjectionMatrix();
    u.uRes.value.set(canvas.width, canvas.height);
  };
  size();
  await renderer.compileAsync(scene, camera);

  // Kare süresi uzarsa kalite kademeli düşer: çözünürlük, sonra sütun sayısı
  let acc = 0, n = 0;
  const watch = (ms) => {
    acc += ms; n++;
    if (n < 45) return;
    const avg = acc / n;
    acc = n = 0;
    if (avg > 21 && tier < 3) {
      tier++;
      dpr = [1.25, 1, 0.8, 0.7][tier];
      if (tier >= 2) rain.mesh.geometry.instanceCount = (small ? 90 : 160) - (tier === 3 ? 30 : 0);
      size();
    }
  };

  let gain = 0, left = 1, warp = 0, lastTravel = null, skip = false, held = 0;
  let topic = 'mix', wanted = 'mix', turn = 1;
  const lean = { x: 0, y: 0 }, at = { x: 0, y: 0 }, vel = { x: 0, y: 0 };
  let push = 0;

  return {
    size, renderer, uniforms: u,
    get tier() { return tier; },
    // Yağmurun akıttığı kodu değiştirir (rain.js içindeki konu adları)
    topic(name) { wanted = rain.topics[name] ? name : 'mix'; },
    // view: { travel, gain, left, box, head }; mouse: { x, y (−1..1), on }
    frame(dt, t, view, mouse) {
      watch(dt * 1000);
      const speed = lastTravel === null ? 0 : Math.abs(view.travel - lastTravel) / Math.max(dt, 0.001);
      lastTravel = view.travel;
      if (turn >= 1 && wanted !== topic) {
        u.uFrom.value.copy(rain.topics[topic]);
        u.uTo.value.copy(rain.topics[wanted]);
        topic = wanted;
        turn = 0;
      }
      // Okuma bölümlerinde hiçbir şey kıpırdamıyorsa yarı kare hızı yeter
      held += dt;
      skip = !skip && gain < 0.5 && speed < 0.05 && turn >= 1 && push < 0.02;
      if (skip) return;
      const step = Math.min(held, 0.05);
      held = 0;

      const k = 1 - Math.exp(-step * 5);
      gain += (view.gain - gain) * k;
      left += (view.left - left) * k;
      warp += (Math.min(speed / 26, 1) - warp) * k;
      turn = Math.min(1, turn + step / 0.75);
      const active = mouse.on && !reduced;
      lean.x += ((active ? mouse.x : 0) * 0.07 - lean.x) * k;
      lean.y += ((active ? mouse.y : 0) * 0.045 - lean.y) * k;

      // İmleç: konum yumuşakça izlenir, hız savrulmaya dönüşüp söner
      if (active) {
        if (push < 0.02) { at.x = mouse.x; at.y = -mouse.y; }
        const f = 1 - Math.exp(-step * 14), dx = (mouse.x - at.x) * f, dy = (-mouse.y - at.y) * f;
        at.x += dx; at.y += dy;
        const v = 1 - Math.exp(-step * 9), cap = (q) => Math.max(-0.16, Math.min(0.16, q));
        vel.x += (cap((dx / step) * 0.045) - vel.x) * v;
        vel.y += (cap((dy / step) * 0.045) - vel.y) * v;
      } else { vel.x *= 1 - k; vel.y *= 1 - k; }
      push += ((active ? 1 : 0) - push) * (1 - Math.exp(-step * 4));
      u.uMouse.value.set(at.x, at.y);
      u.uVel.value.set(vel.x, vel.y);
      u.uPush.value = push;

      const px = renderer.getPixelRatio(), b = view.box;
      const put = (v, r) => v.set(r.left * px, canvas.height - r.bottom * px, r.right * px, canvas.height - r.top * px);
      if (b) { put(u.uBox.value, b); put(u.uHead.value, view.head); }
      u.uBoxOn.value += ((b ? 1 : 0) - u.uBoxOn.value) * k;
      u.uMix.value = turn;
      camera.rotation.set(-lean.y, -lean.x, 0);
      u.uT.value = reduced ? 4 : t;
      u.uTravel.value = reduced ? 0 : view.travel + t * 0.35;
      u.uGain.value = gain * (1 + warp * 0.5);
      u.uLeft.value = left;
      u.uWarp.value = warp;
      renderer.render(scene, camera);
    },
  };
}
