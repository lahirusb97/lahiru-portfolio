import * as THREE from "three";

// Shared geometry/materials: arrows are small and numerous.
let shared: {
  shaft: THREE.CylinderGeometry;
  head: THREE.ConeGeometry;
  fletch: THREE.PlaneGeometry;
  streak: THREE.BoxGeometry;
  wood: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  feather: THREE.MeshStandardMaterial;
  streakMat: THREE.MeshBasicMaterial;
} | null = null;

function getShared() {
  if (!shared) {
    shared = {
      shaft: new THREE.CylinderGeometry(0.011, 0.011, 0.9, 6),
      head: new THREE.ConeGeometry(0.03, 0.14, 8),
      fletch: new THREE.PlaneGeometry(0.16, 0.09),
      streak: new THREE.BoxGeometry(0.025, 0.025, 1.9),
      wood: new THREE.MeshStandardMaterial({ color: "#8a6a45", roughness: 0.8 }),
      steel: new THREE.MeshStandardMaterial({ color: "#cfd8e3", metalness: 0.7, roughness: 0.35 }),
      feather: new THREE.MeshStandardMaterial({ color: "#e8f6ff", side: THREE.DoubleSide }),
      streakMat: new THREE.MeshBasicMaterial({
        color: "#5fdcff",
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    };
  }
  return shared;
}

// One arrow, built along +Z: tip at +0.52, fletching at the tail. `userData.glow` is a group
// holding the magical tip glow and trailing streak, shown only while the arrow is flying
// (or charged, for the arrow on the string).
export function buildArrow(glowTex: THREE.Texture) {
  const s = getShared();
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(s.shaft, s.wood);
  shaft.rotation.x = Math.PI / 2;
  const head = new THREE.Mesh(s.head, s.steel);
  head.position.z = 0.52;
  head.rotation.x = Math.PI / 2;
  g.add(shaft, head);
  for (const r of [0, Math.PI / 2]) {
    const holder = new THREE.Group();
    holder.position.z = -0.38;
    holder.rotation.z = r;
    const f = new THREE.Mesh(s.fletch, s.feather);
    f.rotation.y = Math.PI / 2;
    holder.add(f);
    g.add(holder);
  }
  const glow = new THREE.Group();
  const tip = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      color: "#7fe9ff",
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  tip.position.z = 0.56;
  tip.scale.set(0.55, 0.55, 1);
  const streak = new THREE.Mesh(s.streak, s.streakMat);
  streak.position.z = -1.0;
  glow.add(tip, streak);
  g.add(glow);
  g.userData.glow = glow;
  g.userData.tip = tip;
  g.visible = false;
  return g;
}
