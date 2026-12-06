import * as THREE from 'three';

const palette = [0xcc2222, 0x2266cc, 0x22aa44, 0x888888, 0xaa3388];

export function createObstacle(type = 'car') {
  if (type === 'car') {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 1.2, 3.2),
      new THREE.MeshStandardMaterial({
        color: palette[Math.floor(Math.random() * palette.length)],
      })
    );
    body.position.y = 0.9;
    body.castShadow = true;
    g.add(body);
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.7, 1.8),
      new THREE.MeshStandardMaterial({ color: 0x222222 })
    );
    top.position.y = 1.85;
    g.add(top);
    g.userData.halfW = 0.9;
    g.userData.halfL = 1.6;
    return g;
  }
  if (type === 'cone') {
    const g = new THREE.Mesh(
      new THREE.ConeGeometry(0.25, 0.7, 12),
      new THREE.MeshStandardMaterial({ color: 0xff6a00 })
    );
    g.position.y = 0.35;
    g.userData.halfW = 0.25;
    g.userData.halfL = 0.25;
    return g;
  }
  // default: pothole (яма) — невидимая коллизия, визуальная — тёмный круг
  const g = new THREE.Mesh(
    new THREE.CircleGeometry(0.8, 16),
    new THREE.MeshBasicMaterial({ color: 0x101010 })
  );
  g.rotation.x = -Math.PI / 2;
  g.position.y = 0.02;
  g.userData.halfW = 0.8;
  g.userData.halfL = 0.8;
  return g;
}
