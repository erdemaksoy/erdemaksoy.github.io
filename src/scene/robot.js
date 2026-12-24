import * as THREE from 'three';
import { metals, lamp, box, cyl, builder, environment } from './kit.js';

// Kurmalı robotun modeli ve hareketleri. Kendi küçük tuvalinde çizilir,
// ekrandaki yeri ve fiziği src/toy.js içinde.
// Tuvalin ortası robotun gövdesine denk gelir; dönme bu noktanın etrafında olur
export const CENTER = 1.2, VIEW = 4.76; // 3D birim: gövde yüksekliği, tuvalin gösterdiği boy

export function createRobot(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  environment(renderer, scene, 0.75);
  const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 40);
  camera.position.set(0, 0.6, 13.5);
  camera.lookAt(0, 0, 0);
  const sun = new THREE.DirectionalLight('#ffe9c8', 2.6);
  sun.position.set(-3, 5, 5);
  scene.add(sun);

  const M = metals(), add = builder(false), PI = Math.PI;
  const eyeMat = lamp('#ffc05c');
  const group = (parent, ...p) => { const g = new THREE.Group(); g.position.set(...p); parent.add(g); return g; };

  const pivot = group(scene, 0, 0, 0);
  const bot = group(pivot, 0, -CENTER, 0); // +x yönüne bakar
  const torso = group(bot, 0, 0.56, 0);
  add(new THREE.LatheGeometry([[0.001, 0], [0.3, 0.01], [0.43, 0.12], [0.47, 0.34], [0.43, 0.57], [0.3, 0.68], [0.001, 0.7]].map(([x, y]) => new THREE.Vector2(x, y)), 36), M.copper, torso);
  [[0.445, 0.14], [0.445, 0.54]].forEach(([r, y]) => add(new THREE.TorusGeometry(r, 0.03, 10, 40), M.brass, torso, [0, y, 0], [PI / 2, 0, 0]));
  // Göbekteki gösterge
  const dial = group(torso, 0.45, 0.35, 0);
  dial.rotation.y = PI / 2;
  add(cyl(0.18, 0.06, 28), M.brass, dial, [0, 0, 0], [PI / 2, 0, 0]);
  add(new THREE.CircleGeometry(0.145, 28), M.ivory, dial, [0, 0, 0.032]);
  const needle = group(dial, 0, -0.02, 0.04);
  add(box(0.022, 0.13, 0.01, 0.004), M.black, needle, [0, 0.055, 0]);

  // Sırttaki kurma kolu
  const key = group(torso, -0.46, 0.38, 0);
  add(cyl(0.035, 0.24, 12), M.iron, key, [-0.08, 0, 0], [0, 0, PI / 2]);
  [-1, 1].forEach((s) => add(new THREE.TorusGeometry(0.1, 0.03, 8, 24), M.brass, key, [-0.2, s * 0.11, 0], [0, PI / 2, 0]));

  // Kafa
  const head = group(torso, 0, 0.76, 0);
  add(cyl(0.13, 0.14, 20), M.iron, head);
  add(box(0.72, 0.58, 0.86, 0.24), M.brass, head, [0, 0.34, 0]);
  [-1, 1].forEach((s) => {
    add(cyl(0.12, 0.1, 22), M.copper, head, [0, 0.34, s * 0.46], [PI / 2, 0, 0]);
    add(new THREE.SphereGeometry(0.05, 12, 10), M.brass, head, [0, 0.34, s * 0.52]);
  });
  const eyes = [-1, 1].map((s) => {
    const e = group(head, 0.36, 0.39, s * 0.2);
    add(cyl(0.175, 0.14, 28), M.iron, e, [0, 0, 0], [0, 0, PI / 2]);
    add(new THREE.TorusGeometry(0.165, 0.028, 10, 32), M.copper, e, [0.07, 0, 0], [0, PI / 2, 0]);
    const lens = group(e, 0.075, 0, 0);
    add(new THREE.SphereGeometry(0.135, 24, 16), eyeMat, lens).scale.set(0.32, 1, 1);
    const pupil = add(new THREE.SphereGeometry(0.06, 16, 12), M.black, lens, [0.034, 0, 0]);
    pupil.scale.set(0.3, 1, 1);
    const shine = add(new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff' }), lens, [0.055, 0.045, 0.03]);
    return { lens, pupil, shine };
  });
  const smile = add(new THREE.TorusGeometry(0.1, 0.016, 8, 18, 2.1), M.iron, head, [0.365, 0.2, 0], [0, PI / 2, 0]);
  smile.rotation.set(0, PI / 2, -PI / 2 - 1.05);
  // Silindir şapka
  const hat = group(head, -0.05, 0.62, 0.08);
  hat.rotation.set(0.16, 0, 0.06);
  add(cyl(0.29, 0.035, 32), M.black, hat);
  add(cyl(0.18, 0.27, 28, 0.2), M.black, hat, [0, 0.14, 0]);
  add(cyl(0.186, 0.06, 28), M.copper, hat, [0, 0.06, 0]);

  const arms = [-1, 1].map((s) => {
    const sh = group(torso, 0, 0.52, s * 0.46);
    add(new THREE.SphereGeometry(0.1, 18, 14), M.brass, sh);
    const up = group(sh, 0, 0, s * 0.06);
    add(cyl(0.05, 0.26, 14), M.iron, up, [0, -0.15, 0]);
    const el = group(up, 0, -0.29, 0);
    add(new THREE.SphereGeometry(0.07, 16, 12), M.brass, el);
    add(cyl(0.062, 0.2, 14, 0.048), M.copper, el, [0, -0.13, 0]);
    add(new THREE.TorusGeometry(0.075, 0.032, 10, 20, 4.6), M.brass, el, [0, -0.31, 0], [0, 0, -PI / 2 + 0.85]);
    return { sh, up, el, s };
  });
  const legs = [-1, 1].map((s) => {
    const g = group(bot, 0, 0.6, s * 0.19);
    add(cyl(0.065, 0.42, 14), M.iron, g, [0, -0.22, 0]);
    add(cyl(0.09, 0.07, 16), M.brass, g, [0, -0.34, 0]);
    add(box(0.42, 0.17, 0.27, 0.08), M.copper, g, [0.07, -0.51, 0]);
    return g;
  });

  const damp = THREE.MathUtils.damp, mix = THREE.MathUtils.lerp, clamp = THREE.MathUtils.clamp;
  let phase = 0, face = -1, dir = 1, rest = 1, sleep = 0, idle = 0, jump = 0, wave = 0, blink = 2, nextWave = 4, gaze = 0;

  return {
    renderer, scene, camera,
    size(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false); },
    face(d) { dir = d; },
    hop() { jump = 1; wave = 2.2; idle = 0; },
    // v: piksel/sn, look: imlecin robota göre yönü (-1..1)
    // ang: ekranda dönme, flail: havada çırpınma, dizzy: baş dönmesi (0..1)
    update(dt, t, v, look, still, { ang = 0, flail = 0, dizzy = 0 } = {}) {
      pivot.rotation.z = ang;
      if (flail || dizzy) { idle = 0; nextWave = 5; }
      const speed = Math.abs(v), moving = speed > 9;
      if (moving) { idle = 0; dir = Math.sign(v); nextWave = 5; } else idle += dt;
      rest = damp(rest, moving ? 0 : 1, 8, dt);
      sleep = damp(sleep, idle > 14 && !still ? 1 : 0, 2.5, dt);
      const go = 1 - rest;
      phase += dt * (5 + Math.min(speed, 900) * 0.016) * go;
      nextWave -= dt;
      if (nextWave < 0 && idle < 12 && !still) { wave = 1.6; nextWave = 9; } // ara sıra el sallar
      wave = Math.max(0, wave - dt);
      jump = Math.max(0, jump - dt * 1.8);

      face = damp(face, dir > 0 ? mix(-0.6, -1.2, rest) : mix(-PI + 0.6, -PI + 1.2, rest), 8, dt);
      bot.rotation.y = face;
      bot.position.y = -CENTER + Math.sin(jump * PI) * 0.4 + Math.abs(Math.sin(phase)) * 0.05 * go;
      bot.rotation.x = Math.sin(phase) * 0.05 * go; // paytak yürüyüş

      const stride = (0.45 + Math.min(speed / 900, 1) * 0.3) * go;
      legs.forEach((g, i) => { g.rotation.z = Math.sin(phase + i * PI) * stride + flail * Math.sin(t * 17 + i * 2.4) * 0.7; });
      torso.position.y = 0.56 + Math.sin(t * 2.2) * 0.012 * rest - sleep * 0.05;
      torso.rotation.z = -0.07 * go;

      const w = Math.min(1, wave * 3) * Math.min(1, (2.2 - wave) * 5);
      arms.forEach(({ sh, el, s }, i) => {
        const hi = i === (dir > 0 ? 1 : 0) || jump > 0 ? w : 0;
        sh.rotation.z = Math.sin(phase + (i ? 0 : PI)) * stride * 1.1;
        sh.rotation.x = -s * mix(mix(0.2 + Math.sin(t * 2.2) * 0.02, 2.35, hi), 1.9 + Math.sin(t * 19 + i * 1.8) * 0.7, flail);
        el.rotation.x = -s * (hi * (0.25 + Math.sin(t * 11) * 0.4));
        el.rotation.z = mix(0.45, 0.2, rest) * (1 - hi);
      });

      gaze = damp(gaze, rest * (1 - sleep) * look, 6, dt);
      head.rotation.y = -gaze * 0.45;
      head.rotation.z = sleep * -0.24 + Math.sin(phase * 2) * 0.02 * go;
      head.rotation.x = Math.sin(t * 0.9) * 0.04 * rest * (1 - sleep);
      blink -= dt;
      if (blink < 0) blink = 2 + Math.random() * 3.5;
      const open = Math.max(0.07, (1 - sleep * 0.93) * (blink < 0.12 ? 0.07 : 1));
      eyes.forEach(({ lens, pupil }) => { lens.scale.y = open; pupil.position.z = -gaze * 0.045 * (1 - dizzy) + Math.cos(t * 9) * 0.055 * dizzy; pupil.position.y = Math.sin(t * 9) * 0.055 * dizzy; });
      eyeMat.emissiveIntensity = 0.25 + 1.25 * (1 - sleep);

      key.rotation.x += dt * (0.5 + go * 5) * (1 - sleep);
      needle.rotation.z = 0.8 - Math.min(speed / 500, 1.6) - rest * 0.1 + Math.sin(t * 5) * 0.06;
    },
    draw() { renderer.render(scene, camera); },
  };
}
