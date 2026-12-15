import * as THREE from "three";

// Shootable targets: soft glowing crystals, orbs, rings and gems that drift down from the sky
// ahead of you, in the exact colours of the cherry blossoms. Hit one and it shatters into a
// burst of petal-coloured light; any that reach the ground melt away. New ones keep falling.

const TARGET_COUNT = 9;
const MAX_PARTS = 140;

// The same (linear) colours the cherry blossoms are painted with in Sakura.tsx.
const BLOSSOM = [
  new THREE.Color(0.96, 0.33, 0.47), // petal pink
  new THREE.Color(1.0, 0.6, 0.7), // pale blush
  new THREE.Color(0.78, 0.12, 0.3), // bud rose
  new THREE.Color(0.95, 0.32, 0.48), // bud tip
  new THREE.Color(0.55, 0.05, 0.16), // deep eye
];
const WEIGHTS = [0.34, 0.28, 0.16, 0.14, 0.08];

const geo = {
  crystal: new THREE.OctahedronGeometry(0.34, 0),
  orb: new THREE.IcosahedronGeometry(0.3, 1),
  ring: new THREE.TorusGeometry(0.27, 0.07, 12, 32),
  gem: new THREE.DodecahedronGeometry(0.3, 0),
  cube: new THREE.BoxGeometry(0.4, 0.4, 0.4),
};
type Shape = keyof typeof geo;
const SHAPES: Shape[] = ["crystal", "orb", "ring", "gem", "cube", "crystal", "orb"];

type State = "spawning" | "falling" | "dying" | "dead";

type Target = {
  group: THREE.Group;
  mesh: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
  halo: THREE.Sprite;
  state: State;
  t: number;
  scale: number;
  fall: number; // m/s
  phase: number;
  pos: THREE.Vector3;
  drift: THREE.Vector3;
  spin: THREE.Vector3;
  base: THREE.Color;
  flash: number;
};

function pickColor() {
  let r = Math.random();
  for (let i = 0; i < BLOSSOM.length; i++) {
    r -= WEIGHTS[i];
    if (r <= 0) return BLOSSOM[i];
  }
  return BLOSSOM[0];
}

function buildTarget(glowTex: THREE.Texture): Target {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.28, metalness: 0.15 });
  const mesh = new THREE.Mesh(geo.orb, mat);
  mesh.castShadow = true;
  group.add(mesh);
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  group.add(halo);
  group.visible = false;
  return {
    group,
    mesh,
    mat,
    halo,
    state: "dead",
    t: 0,
    scale: 1,
    fall: 2,
    phase: 0,
    pos: new THREE.Vector3(),
    drift: new THREE.Vector3(),
    spin: new THREE.Vector3(),
    base: new THREE.Color(),
    flash: 0,
  };
}

type Part = { sprite: THREE.Sprite; vel: THREE.Vector3; life: number; max: number; active: boolean };

const tmp = new THREE.Vector3();
const tmp2 = new THREE.Vector3();

export class TargetManager {
  root = new THREE.Group();
  kills = 0;
  private targets: Target[];
  private parts: Part[];
  private spawnTimer = 0.4;

  constructor(glowTex: THREE.Texture) {
    this.targets = Array.from({ length: TARGET_COUNT + 3 }, () => buildTarget(glowTex));
    for (const t of this.targets) this.root.add(t.group);
    this.parts = Array.from({ length: MAX_PARTS }, () => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      sprite.visible = false;
      this.root.add(sprite);
      return { sprite, vel: new THREE.Vector3(), life: 0, max: 1, active: false };
    });
  }

  private burst(at: THREE.Vector3, color: THREE.Color, count: number, speed = 3) {
    let n = 0;
    for (const p of this.parts) {
      if (p.active) continue;
      p.active = true;
      p.max = p.life = 0.55 + Math.random() * 0.6;
      p.sprite.visible = true;
      p.sprite.position.copy(at);
      const mat = p.sprite.material as THREE.SpriteMaterial;
      // mostly the target's own colour, with pale blush and white glints in the mix
      const r = Math.random();
      if (r < 0.62) mat.color.copy(color);
      else if (r < 0.9) mat.color.copy(BLOSSOM[1]);
      else mat.color.set("#ffffff");
      p.vel.set((Math.random() - 0.5) * speed, (Math.random() - 0.2) * speed, (Math.random() - 0.5) * speed);
      if (++n >= count) break;
    }
  }

  private spawn(player: THREE.Vector3, yaw: number) {
    const t = this.targets.find((x) => x.state === "dead");
    if (!t) return;
    // ahead of where you are looking, high up, so they float down through your view
    const a = yaw + (Math.random() - 0.5) * 1.9;
    const r = 8 + Math.random() * 13;
    t.pos.set(player.x + Math.sin(a) * r, 9 + Math.random() * 9, player.z + Math.cos(a) * r);
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    t.mesh.geometry = geo[shape];
    t.mat.flatShading = shape === "crystal" || shape === "gem" || shape === "cube";
    t.mat.needsUpdate = true;
    t.base.copy(pickColor());
    t.mat.color.copy(t.base);
    t.mat.emissive.copy(t.base).multiplyScalar(0.35);
    (t.halo.material as THREE.SpriteMaterial).color.copy(t.base);
    t.mesh.scale.set(1, shape === "crystal" ? 1.55 : 1, 1);
    t.scale = 0.9 + Math.random() * 0.5;
    t.fall = 1.6 + Math.random() * 1.4;
    t.phase = Math.random() * 6.28;
    t.drift.set((Math.random() - 0.5) * 0.8, 0, (Math.random() - 0.5) * 0.8);
    t.spin.set((Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 2.6, (Math.random() - 0.5) * 2.2);
    t.flash = 0;
    t.t = 0;
    t.state = "spawning";
    t.group.visible = true;
    t.group.scale.setScalar(0.001);
    t.halo.scale.setScalar(1.5 * t.scale);
  }

  private pop(t: Target) {
    t.state = "dying";
    t.t = 0;
    this.kills++;
    this.burst(t.pos, t.base, 26, 4.2);
  }

  // Sweep an arrow tip from a to b. Returns true if it struck a target.
  hit(a: THREE.Vector3, b: THREE.Vector3) {
    tmp2.copy(b).sub(a);
    const len2 = tmp2.lengthSq() || 1e-6;
    for (const t of this.targets) {
      if (t.state !== "falling" && t.state !== "spawning") continue;
      tmp.copy(t.pos).sub(a);
      const k = THREE.MathUtils.clamp(tmp.dot(tmp2) / len2, 0, 1);
      tmp.addScaledVector(tmp2, -k); // from the closest point on the segment to the centre
      const r = 0.48 * t.scale;
      if (tmp.lengthSq() < r * r) {
        this.pop(t);
        return true;
      }
    }
    return false;
  }

  // Distance along a ray to the nearest target (a generous radius: the crosshair's aim assist).
  rayT(o: THREE.Vector3, d: THREE.Vector3, maxT: number) {
    let best = maxT;
    for (const t of this.targets) {
      if (t.state !== "falling") continue;
      tmp.copy(t.pos).sub(o);
      const proj = tmp.dot(d);
      if (proj <= 0 || proj >= best) continue;
      const r = 0.7 * t.scale;
      if (tmp.addScaledVector(d, -proj).lengthSq() < r * r) best = proj;
    }
    return best;
  }

  update(dt: number, time: number, player: THREE.Vector3, yaw: number) {
    this.spawnTimer -= dt;
    const live = this.targets.filter((t) => t.state === "falling" || t.state === "spawning").length;
    if (live < TARGET_COUNT && this.spawnTimer <= 0) {
      this.spawn(player, yaw);
      this.spawnTimer = 0.55;
    }

    for (const t of this.targets) {
      if (t.state === "dead") continue;
      t.t += dt;
      const g = t.group;

      if (t.state === "dying") {
        const k = Math.min(1, t.t / 0.22);
        g.scale.setScalar(t.scale * (1 + 0.25 * k) * (1 - k));
        if (k >= 1) {
          t.state = "dead";
          g.visible = false;
        }
        continue;
      }

      // drift down with a lazy sway, tumbling gently
      t.pos.y -= t.fall * dt;
      t.pos.x += (t.drift.x + Math.sin(time * 0.8 + t.phase) * 0.45) * dt;
      t.pos.z += (t.drift.z + Math.cos(time * 0.7 + t.phase) * 0.45) * dt;
      g.position.copy(t.pos);
      t.mesh.rotation.x += t.spin.x * dt;
      t.mesh.rotation.y += t.spin.y * dt;
      t.mesh.rotation.z += t.spin.z * dt;

      if (t.state === "spawning") {
        const k = Math.min(1, t.t / 0.5);
        g.scale.setScalar(t.scale * (1 - Math.pow(1 - k, 3)));
        if (k >= 1) t.state = "falling";
      } else {
        g.scale.setScalar(t.scale);
      }
      const pulse = 0.85 + 0.15 * Math.sin(time * 3 + t.phase);
      (t.halo.material as THREE.SpriteMaterial).opacity = 0.38 * pulse;
      t.mat.emissive.copy(t.base).multiplyScalar(0.35 * pulse);

      // reached the ground without being hit: melt into soft light
      if (t.pos.y <= 0.3) {
        this.burst(t.pos, t.base, 10, 2);
        t.state = "dead";
        g.visible = false;
      }
    }

    for (const p of this.parts) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.sprite.visible = false;
        continue;
      }
      p.vel.y -= 2.2 * dt;
      p.sprite.position.addScaledVector(p.vel, dt);
      const k = p.life / p.max;
      p.sprite.scale.setScalar(0.12 + 0.3 * k);
      (p.sprite.material as THREE.SpriteMaterial).opacity = k;
    }
  }
}
