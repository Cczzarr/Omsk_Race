import * as THREE from 'three';

export function createRoad() {
  const geo = new THREE.PlaneGeometry(12, 400, 1, 1);

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uRoadColor:      { value: new THREE.Color(0x404045) },
      uStripeColor:    { value: new THREE.Color(0xf0f0f0) },
      uStripeLength:   { value: 6.0 },
      uStripeGap:      { value: 4.0 },
      uStripeThickness:{ value: 0.35 },
      uOffset:         { value: 0.0 },
    },
    vertexShader: /* glsl */`
      varying vec2 vUv;
      varying vec3 vLocal;
      void main() {
        vUv = uv;
        vLocal = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uRoadColor;
      uniform vec3 uStripeColor;
      uniform float uStripeLength;
      uniform float uStripeGap;
      uniform float uStripeThickness;
      uniform float uOffset;
      varying vec2 vUv;
      varying vec3 vLocal;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

      void main() {
        float cross = vLocal.x / 6.0;           // -1..1 поперёк (ширина 12)
        float absCross = abs(cross);
        float along = vLocal.y + uOffset;       // вдоль дороги

        // асфальт с лёгким шумом
        float n = hash(vec2(vLocal.x * 8.0, along * 0.4));
        vec3 color = uRoadColor * (0.85 + n * 0.15);

        // центральная прерывистая разметка
        float dash = step(mod(along, uStripeLength + uStripeGap), uStripeLength);
        float isCenter = step(absCross, uStripeThickness / 6.0);
        color = mix(color, uStripeColor, dash * isCenter * 0.9);

        // краевые белые линии
        float edgeMask = step(1.0 - 0.06, absCross);
        color = mix(color, uStripeColor, edgeMask * 0.8);

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}
