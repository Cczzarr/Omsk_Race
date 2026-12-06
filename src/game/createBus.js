import * as THREE from 'three';

export function createBus() {
  const bus = new THREE.Group();

  // Кузов (белый верх, оранжевый низ — классика)
  const bodyGeo = new THREE.BoxGeometry(2.2, 2.2, 4.5);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf5b000 });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 1.6;
  body.castShadow = true;
  bus.add(body);

  // Крыша белая
  const roofGeo = new THREE.BoxGeometry(2.2, 0.2, 4.5);
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.position.y = 2.8;
  bus.add(roof);

  // Полоса по низу
  const stripeGeo = new THREE.BoxGeometry(2.22, 0.4, 4.52);
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0x202020 });
  const stripe = new THREE.Mesh(stripeGeo, stripeMat);
  stripe.position.y = 0.9;
  bus.add(stripe);

  // Окна (одна полоса)
  const winGeo = new THREE.BoxGeometry(2.24, 0.6, 4.0);
  const winMat = new THREE.MeshStandardMaterial({
    color: 0x3a4a5a, metalness: 0.6, roughness: 0.2,
  });
  const win = new THREE.Mesh(winGeo, winMat);
  win.position.y = 2.2;
  bus.add(win);

  // Колёса
  const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.4, 16);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
  const wheelPositions = [
    [-1.1, 0.4, 1.4], [1.1, 0.4, 1.4],
    [-1.1, 0.4, -1.4], [1.1, 0.4, -1.4],
  ];
  wheelPositions.forEach(([x, y, z]) => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(x, y, z);
    bus.add(w);
  });

  // Фары
  const headGeo = new THREE.CircleGeometry(0.15, 12);
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xffffcc, emissive: 0xffffaa, emissiveIntensity: 0.8,
  });
  [-0.6, 0.6].forEach(x => {
    const h = new THREE.Mesh(headGeo, headMat);
    h.position.set(x, 1.4, 2.26);
    bus.add(h);
  });

  bus.userData.halfW = 1.1;
  bus.userData.halfL = 2.25;
  return bus;
}
