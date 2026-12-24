import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Robotun yapı taşları: metaller, ışıklandırma, temel şekiller
export const metals = () => {
  const m = (color, metalness, roughness, extra) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
  return {
    brass: m('#c79a4b', 1, 0.34),
    copper: m('#b4683f', 1, 0.36),
    iron: m('#3a3531', 0.85, 0.52),
    wood: m('#33201a', 0.05, 0.62),
    ivory: m('#e9dcc0', 0, 0.55),
    black: m('#15110e', 0.3, 0.5),
  };
};
export const lamp = (color = '#ffb04a') =>
  new THREE.MeshStandardMaterial({ color: '#4a3013', emissive: color, emissiveIntensity: 0, roughness: 0.25 });

export function environment(renderer, scene, intensity) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = intensity;
  pmrem.dispose();
}

export const box = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const cyl = (r, h, seg = 28, r2 = r) => new THREE.CylinderGeometry(r2, r, h, seg);

export function builder(shadows) {
  return (geo, mat, parent, [x = 0, y = 0, z = 0] = [], [rx = 0, ry = 0, rz = 0] = []) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = mesh.receiveShadow = shadows;
    parent.add(mesh);
    return mesh;
  };
}
