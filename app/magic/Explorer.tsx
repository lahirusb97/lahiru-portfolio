"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { CharacterId } from "./content";
import { scrollState } from "./scroll";
import { nearestOnPath, path, stoneBoxes } from "./world";
import { makeSmokeTexture } from "./glyphs";
import ArcherModel from "./Archer";
import { buildArrow } from "./arrowModel";
import { TargetManager } from "./targets";
import { treeTrunks } from "./Sakura";

// KayKit Adventurers 2.0 (CC0): the Mage plus the shared "Rig_Medium" animation clips.
const MAGE = "/models/character/mage.glb";
const ANIM_MOVE = "/models/character/anim_movement.glb";
const ANIM_GENERAL = "/models/character/anim_general.glb";
// Mixamo characters share one skeleton, so they share one set of locomotion clips
// (Longbow Locomotion Pack: idle, walk/run in 4 directions, turn 90).
const MARIA = "/models/character/maria.glb";
const ERIKA = "/models/character/erika.glb";
[MAGE, ANIM_MOVE, ANIM_GENERAL, MARIA, ERIKA].forEach((u) => useGLTF.preload(u));
const MIXAMO_HEIGHT: Record<string, number> = { [MARIA]: 1.75, [ERIKA]: 1.7 };

const WALK_SPEED = 2.4; // the Mage
const RUN_SPEED = 5.2;
const ARCHER_WALK = 1.6; // Mixamo archers: matched to how fast their clips were authored
const ARCHER_RUN = 3.8;
const ARCHER_AIM = 1.1; // walking while aiming or drawing
const AIM_YAW = 0.1; // the drawn bow points ~6 degrees left of the body's forward
const LOOK_SENS = 0.0022; // radians per pixel of mouse movement while the pointer is locked
const MAX_ARROWS = 24;
const ARROW_SPEED = 42; // the Mage's instant shot; archers use draw power instead
const ARROW_GRAVITY = 7.5;
const ARROW_COOLDOWN = 0.5;
const ARROW_STUCK_LIFE = 9; // seconds a stuck arrow stays before vanishing
const BODY_RADIUS = 0.45; // keeps the walker out of the tree trunks
const MAX_FROM_PATH = 11; // soft edge: stay on the grass, out of the lake

const shortestAngle = (from: number, to: number) => {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};

const makeState = () => ({
  pos: new THREE.Vector3(),
  face: Math.PI,
  camYaw: Math.PI,
  camPitch: 0.18,
  camDist: 4.6,
  speed: 0,
  run: false,
  inFwd: 0, // input in the walker's own frame: +1 forward / -1 back
  inStr: 0, // +1 right / -1 left
  turn: 0, // turning in place: +1 left, -1 right
  aim: false, // right mouse held: zoom in over the shoulder
  aimK: 0, // eased 0..1 version of aim
  fire: false, // left click queued
  cool: 0, // seconds until the next arrow
  lmb: false, // left mouse held (the archer draws while it is down)
  drawing: false, // archer is nocking / drawing / holding / releasing
  charge: 0, // 0..1 hold charge
  holdT: 0, // seconds held at full draw
  aimPitch: 0, // pitch of the crosshair ray, radians (+ up)
  aimPoint: new THREE.Vector3(), // where the crosshair ray hits the world
  kick: 0, // camera recoil, decays to 0
  shot: { pending: false, power: 0, charge: 0, origin: new THREE.Vector3() }, // written by the archer at release
  camPos: new THREE.Vector3(),
  camInit: false,
  dir: new THREE.Vector3(),
  desired: new THREE.Vector3(),
});

const makeArrows = () =>
  Array.from({ length: MAX_ARROWS }, () => ({
    active: false,
    stuck: false,
    age: 0,
    stuckAt: 0,
    power: 1, // 0..1: damage and flight strength
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    quat: new THREE.Quaternion(),
  }));
type Arrow = ReturnType<typeof makeArrows>[number];

const FWD_Z = new THREE.Vector3(0, 0, 1);
const FWD_Y = new THREE.Vector3(0, 1, 0);
const tmpDir = new THREE.Vector3();
const tmpTip = new THREE.Vector3();
const tmpPrev = new THREE.Vector3();
const camFwd = new THREE.Vector3();
const camRight = new THREE.Vector3();
const tmpOrigin = new THREE.Vector3();
const tmpTarget = new THREE.Vector3();

// Where an arrow's tip hit something, or null while it is still flying.
function arrowHit(tip: THREE.Vector3): boolean {
  if (tip.y <= 0.03) return true;
  if (tip.y < 7) {
    for (const t of treeTrunks) {
      const dx = tip.x - t.x;
      const dz = tip.z - t.z;
      const rr = t.r + 0.03;
      if (dx * dx + dz * dz < rr * rr) return true;
    }
  }
  if (tip.y < 5.6) {
    for (const b of stoneBoxes) {
      const dx = tip.x - b.x;
      const dz = tip.z - b.z;
      const s = Math.sin(b.yaw);
      const c = Math.cos(b.yaw);
      if (Math.abs(dx * c - dz * s) < b.hw && Math.abs(dx * s + dz * c) < b.hd) return true;
    }
  }
  return false;
}

const stickArrow = (a: Arrow, tip: THREE.Vector3, dir: THREE.Vector3) => {
  a.stuck = true;
  a.stuckAt = a.age;
  a.pos.copy(tip).addScaledVector(dir, -0.3); // tip sinks a little into what it hit
};

// Distance along a ray (origin o, unit direction d) to the nearest thing an arrow can hit.
function rayHit(o: THREE.Vector3, d: THREE.Vector3, maxT: number) {
  let t = maxT;
  if (d.y < -1e-4) {
    const tg = -o.y / d.y;
    if (tg > 0 && tg < t) t = tg;
  }
  for (const tr of treeTrunks) {
    const ox = o.x - tr.x;
    const oz = o.z - tr.z;
    const a = d.x * d.x + d.z * d.z;
    if (a < 1e-6) continue;
    const b = ox * d.x + oz * d.z;
    const c = ox * ox + oz * oz - tr.r * tr.r;
    const disc = b * b - a * c;
    if (disc < 0) continue;
    const sT = (-b - Math.sqrt(disc)) / a;
    if (sT > 0 && sT < t) {
      const y = o.y + d.y * sT;
      if (y > 0 && y < 7) t = sT;
    }
  }
  for (const b of stoneBoxes) {
    const s = Math.sin(b.yaw);
    const c = Math.cos(b.yaw);
    const dx = o.x - b.x;
    const dz = o.z - b.z;
    const lo = [dx * c - dz * s, dx * s + dz * c];
    const ld = [d.x * c - d.z * s, d.x * s + d.z * c];
    const half = [b.hw, b.hd];
    let t0 = 0;
    let t1 = t;
    let ok = true;
    for (let i = 0; i < 2 && ok; i++) {
      if (Math.abs(ld[i]) < 1e-6) {
        if (Math.abs(lo[i]) > half[i]) ok = false;
      } else {
        let a0 = (-half[i] - lo[i]) / ld[i];
        let a1 = (half[i] - lo[i]) / ld[i];
        if (a0 > a1) [a0, a1] = [a1, a0];
        t0 = Math.max(t0, a0);
        t1 = Math.min(t1, a1);
        if (t0 > t1) ok = false;
      }
    }
    if (ok && t0 > 0 && t0 < t) {
      const y = o.y + d.y * t0;
      if (y > 0 && y < 5.6) t = t0;
    }
  }
  return t;
}

export type ExplorerState = ReturnType<typeof makeState>;
type State = ExplorerState;
type ClipNames = {
  idle?: string;
  walk: string;
  run: string;
  walkSpeed?: number; // ground speed the clip was authored at, m/s, to stop feet sliding
  runSpeed?: number;
};

const setTimeScale = (action: THREE.AnimationAction, v: number) => {
  action.timeScale = v;
};

const freezeOnPassingPose = (action: THREE.AnimationAction) => {
  action.time = action.getClip().duration * 0.25;
  action.paused = true;
};

// Cross-fades idle / walk / run from the explorer's speed. If a character has no idle clip,
// the walk clip is frozen on its passing pose as a stand-in.
function useCrossfade(
  actions: Record<string, THREE.AnimationAction | null>,
  stRef: React.RefObject<State>,
  names: ClipNames,
) {
  const current = useRef("");
  useFrame(() => {
    const st = stRef.current;
    const moving = st.speed > 0.35;
    const want = moving ? (st.run ? names.run : names.walk) : (names.idle ?? "__idle_fallback");
    // match the playback rate to how fast the explorer is really moving
    const natural = st.run ? names.runSpeed : names.walkSpeed;
    if (moving && natural && actions[want]) {
      setTimeScale(actions[want]!, THREE.MathUtils.clamp(st.speed / natural, 0.6, 1.8));
    }
    if (want === current.current) return;
    const key = want === "__idle_fallback" ? names.walk : want;
    const next = actions[key];
    if (!next) return;
    const prevKey = current.current === "__idle_fallback" ? names.walk : current.current;
    const prev = prevKey ? actions[prevKey] : null;
    next.reset().fadeIn(0.25).play();
    if (want === "__idle_fallback") freezeOnPassingPose(next);
    if (prev && prev !== next) prev.fadeOut(0.25);
    current.current = want;
  });
}

function MageModel({ stRef }: { stRef: React.RefObject<State> }) {
  const root = useRef<THREE.Group>(null);
  const { scene } = useGLTF(MAGE);
  const moveGltf = useGLTF(ANIM_MOVE);
  const generalGltf = useGLTF(ANIM_GENERAL);
  const clips = useMemo(
    () => [...moveGltf.animations, ...generalGltf.animations],
    [moveGltf.animations, generalGltf.animations],
  );
  const { actions } = useAnimations(clips, root);
  useEffect(() => {
    scene.traverse((o) => {
      o.frustumCulled = false; // skinned meshes must not pop out near the screen edge
      o.castShadow = true;
    });
  }, [scene]);
  useCrossfade(actions, stRef, { idle: "Idle_A", walk: "Walking_A", run: "Running_B" });
  return (
    <group ref={root}>
      <primitive object={scene} />
    </group>
  );
}

// Third-person walking: arrows / WASD to move, Shift to run, drag to look, wheel to zoom.
// Progress along the valley is mirrored into scrollState.smooth.
export default function Explorer({ character }: { character: CharacterId }) {
  const group = useRef<THREE.Group>(null);
  const model = useRef<THREE.Group>(null);
  const gl = useThree((s) => s.gl);

  const keys = useRef(new Set<string>());
  const drag = useRef({ on: false, x: 0, y: 0 });
  const stRef = useRef(makeState());
  const arrows = useRef(makeArrows());
  const glowTex = useMemo(() => makeSmokeTexture(5), []);
  const monsters = useMemo(() => new TargetManager(glowTex), [glowTex]);
  const pool = useMemo(() => Array.from({ length: MAX_ARROWS }, () => buildArrow(glowTex)), [glowTex]);

  // Start where the tour camera was, facing down the valley.
  useEffect(() => {
    const st = stRef.current;
    const u = Math.min(0.97, Math.max(0, scrollState.smooth));
    st.pos.copy(path.getPointAt(u));
    const tan = path.getTangentAt(u);
    st.face = Math.atan2(tan.x, tan.z);
    st.camYaw = st.face;
  }, []);

  // Input: FPS-style mouse look (pointer lock), left click shoots, right click aims.
  useEffect(() => {
    const st = stRef.current;
    const k = keys.current;
    const block = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"]);
    const down = (e: KeyboardEvent) => {
      if (block.has(e.code)) e.preventDefault();
      k.add(e.code);
      if ((e.code === "Space" || e.code === "KeyF") && !e.repeat && document.pointerLockElement) {
        st.fire = true; // keyboard shot, for hardware that can't chord right + left click
      }
    };
    const up = (e: KeyboardEvent) => k.delete(e.code);
    const blur = () => k.clear();
    const el = gl.domElement;
    const locked = () => document.pointerLockElement === el;
    const mDown = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest?.("button")) return; // HUD buttons keep their own clicks
      if (e.button === 2) {
        st.aim = true;
        scrollState.aiming = true;
        return;
      }
      if (e.button !== 0 && e.button !== 1) return; // left or middle click
      if (locked()) {
        st.fire = true; // the Mage shoots instantly
        st.lmb = true; // the archer draws while this stays down
        return;
      }
      // first click captures the mouse; dragging still works if capture is refused
      drag.current = { on: true, x: e.clientX, y: e.clientY };
      try {
        void el.requestPointerLock();
      } catch {
        /* unsupported: drag-to-look keeps working */
      }
    };
    const pMove = (e: PointerEvent) => {
      if (locked()) {
        // Chorded presses (right held, then left) may not arrive as a mousedown on every
        // browser, so also read the real button mask: a new left press here is a shot.
        const lmbNow = (e.buttons & 5) !== 0; // left or middle
        if (lmbNow && !st.lmb) st.fire = true;
        st.lmb = lmbNow;
        st.aim = (e.buttons & 2) !== 0; // right still down
        scrollState.aiming = st.aim;
        st.camYaw -= e.movementX * LOOK_SENS; // mouse right -> look right
        st.camPitch = Math.min(1.1, Math.max(-0.95, st.camPitch + e.movementY * LOOK_SENS));
        return;
      }
      if (!drag.current.on) return;
      st.camYaw += (e.clientX - drag.current.x) * 0.005;
      st.camPitch = Math.min(1.1, Math.max(-0.95, st.camPitch + (e.clientY - drag.current.y) * 0.004));
      drag.current.x = e.clientX;
      drag.current.y = e.clientY;
    };
    const mUp = (e: MouseEvent) => {
      if (e.button === 0 || e.button === 1) st.lmb = false;
      if (e.button === 2) {
        st.aim = false;
        scrollState.aiming = false;
      }
      drag.current.on = false;
    };
    const onLockChange = () => {
      scrollState.pointerLocked = locked();
      if (!locked()) {
        st.aim = false;
        st.lmb = false;
        scrollState.aiming = false;
      }
    };
    const noMenu = (e: Event) => e.preventDefault();
    const wheel = (e: WheelEvent) => {
      st.camDist = Math.min(8, Math.max(2.4, st.camDist + e.deltaY * 0.004));
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    document.addEventListener("pointerlockchange", onLockChange);
    window.addEventListener("mousedown", mDown);
    el.addEventListener("pointermove", pMove);
    window.addEventListener("mouseup", mUp);
    el.addEventListener("contextmenu", noMenu);
    el.addEventListener("wheel", wheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
      document.removeEventListener("pointerlockchange", onLockChange);
      window.removeEventListener("mousedown", mDown);
      el.removeEventListener("pointermove", pMove);
      window.removeEventListener("mouseup", mUp);
      el.removeEventListener("contextmenu", noMenu);
      el.removeEventListener("wheel", wheel);
      if (locked()) document.exitPointerLock();
      scrollState.pointerLocked = false;
      scrollState.aiming = false;
    };
  }, [gl]);

  useFrame(({ camera, clock }, rawDt) => {
    const st = stRef.current;
    const archer = character !== "mage";
    const dt = Math.min(rawDt, 0.05);
    const k = keys.current;
    const fwd = (k.has("KeyW") || k.has("ArrowUp") ? 1 : 0) - (k.has("KeyS") || k.has("ArrowDown") ? 1 : 0);
    const str = (k.has("KeyD") || k.has("ArrowRight") ? 1 : 0) - (k.has("KeyA") || k.has("ArrowLeft") ? 1 : 0);
    const aimish = st.aim || st.drawing;
    // archers can't sprint with a drawn bow
    const run = (k.has("ShiftLeft") || k.has("ShiftRight")) && !(archer && aimish);

    // movement is relative to where the camera looks
    const sy = Math.sin(st.camYaw);
    const cy = Math.cos(st.camYaw);
    st.dir.set(sy * fwd - cy * str, 0, cy * fwd + sy * str);
    const moving = st.dir.lengthSq() > 0;
    if (moving) st.dir.normalize();
    const targetSpeed = !moving
      ? 0
      : archer
        ? aimish
          ? ARCHER_AIM
          : run
            ? ARCHER_RUN
            : ARCHER_WALK
        : run
          ? RUN_SPEED
          : WALK_SPEED;
    st.speed += (targetSpeed - st.speed) * (1 - Math.exp(-dt * 10));
    st.inFwd = fwd;
    st.inStr = str;
    if (moving) st.pos.addScaledVector(st.dir, st.speed * dt);
    if (archer) {
      // Standard shooter: the body always faces where the camera looks, so strafe/back clips
      // play instead of spinning round. With the bow up it snaps on target (the drawn bow
      // points a little left of the body's front).
      const want = st.camYaw - (aimish ? AIM_YAW : 0);
      st.turn = 0;
      st.face += shortestAngle(st.face, want) * (1 - Math.exp(-dt * (aimish ? 20 : 12)));
    } else if (st.aimK > 0.5) {
      st.face += shortestAngle(st.face, st.camYaw) * (1 - Math.exp(-dt * 12));
    } else if (moving) {
      st.face += shortestAngle(st.face, Math.atan2(st.dir.x, st.dir.z)) * (1 - Math.exp(-dt * 12));
    }

    // walk around the cherry trunks
    for (const t of treeTrunks) {
      const dx = st.pos.x - t.x;
      const dz = st.pos.z - t.z;
      const min = t.r + BODY_RADIUS;
      const d2 = dx * dx + dz * dz;
      if (d2 < min * min && d2 > 1e-6) {
        const k2 = min / Math.sqrt(d2);
        st.pos.x = t.x + dx * k2;
        st.pos.z = t.z + dz * k2;
      }
    }

    // soft walls: stay within the valley, and report progress to the rest of the scene
    const near = nearestOnPath(st.pos.x, st.pos.z);
    if (near.dist > MAX_FROM_PATH) {
      const k2 = MAX_FROM_PATH / near.dist;
      st.pos.x = near.point.x + (st.pos.x - near.point.x) * k2;
      st.pos.z = near.point.z + (st.pos.z - near.point.z) * k2;
    }
    scrollState.smooth += (near.u - scrollState.smooth) * (1 - Math.exp(-dt * 6));
    scrollState.target = scrollState.smooth;

    if (group.current) group.current.position.copy(st.pos);
    if (model.current) model.current.rotation.y = st.face;

    st.run = run;

    // --- aim: what the crosshair is pointing at ---
    monsters.update(dt, clock.elapsedTime, st.pos, st.camYaw);
    scrollState.kills = monsters.kills;
    camera.getWorldDirection(tmpDir);
    st.aimPitch = Math.asin(THREE.MathUtils.clamp(tmpDir.y, -1, 1));
    // the crosshair snaps onto an imp it is (nearly) over, so shots land where you point
    const tAim = monsters.rayT(camera.position, tmpDir, rayHit(camera.position, tmpDir, 120));
    st.aimPoint.copy(camera.position).addScaledVector(tmpDir, tAim);

    // --- arrows ---
    const launch = (origin: THREE.Vector3, speed: number, spread: number, power: number) => {
      tmpTarget.copy(st.aimPoint).sub(origin);
      // the arrow may start closer to the target than to the camera line: keep a sane direction
      if (tmpTarget.lengthSq() < 1) tmpTarget.copy(tmpDir);
      tmpTarget.normalize();
      if (spread > 0) {
        tmpTip.crossVectors(tmpTarget, FWD_Y).normalize(); // sideways
        tmpOrigin.crossVectors(tmpTarget, tmpTip); // up-ish
        const th = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * Math.tan(spread);
        tmpTarget.addScaledVector(tmpTip, Math.cos(th) * r).addScaledVector(tmpOrigin, Math.sin(th) * r).normalize();
      }
      const list = arrows.current;
      let slot = list.find((a) => !a.active);
      if (!slot) slot = list.reduce((o, a) => (a.age > o.age ? a : o), list[0]);
      slot.active = true;
      slot.stuck = false;
      slot.age = 0;
      slot.power = power;
      slot.pos.copy(origin);
      slot.vel.copy(tmpTarget).multiplyScalar(speed);
    };

    st.cool -= dt;
    if (archer) {
      if (st.shot.pending) {
        // released: the arrow leaves exactly where it sat on the string
        st.shot.pending = false;
        const p = st.shot.power;
        // accuracy builds with the draw: a snap shot wanders ~4 degrees, a full draw is near-true
        const spread = 0.003 + 0.07 * Math.pow(1 - st.shot.charge, 1.3);
        launch(st.shot.origin, 16 + (58 - 16) * Math.pow(p, 0.9), spread, p);
        st.kick = 1;
      }
    } else if (st.fire) {
      st.fire = false;
      if (st.cool <= 0 && scrollState.pointerLocked) {
        tmpOrigin.set(st.pos.x + Math.sin(st.camYaw) * 0.45, st.pos.y + 1.4, st.pos.z + Math.cos(st.camYaw) * 0.45);
        launch(tmpOrigin.clone(), ARROW_SPEED, 0, 1);
        st.cool = ARROW_COOLDOWN;
        st.face = st.camYaw;
        st.kick = 0.6;
      }
    }
    arrows.current.forEach((a, i) => {
      const g = pool[i];
      if (!a.active) {
        g.visible = false;
        return;
      }
      a.age += dt;
      if (!a.stuck) {
        for (let sub = 0; sub < 2 && !a.stuck; sub++) {
          tmpDir.copy(a.vel).normalize();
          tmpPrev.copy(a.pos).addScaledVector(tmpDir, 0.52); // tip before this step
          a.vel.y -= (ARROW_GRAVITY * dt) / 2;
          a.pos.addScaledVector(a.vel, dt / 2);
          tmpDir.copy(a.vel).normalize();
          tmpTip.copy(a.pos).addScaledVector(tmpDir, 0.52);
          if (monsters.hit(tmpPrev, tmpTip)) {
            a.active = false; // the arrow is spent on the imp
            break;
          }
          if (arrowHit(tmpTip)) stickArrow(a, tmpTip, tmpDir);
        }
        if (!a.active) {
          g.visible = false;
          return;
        }
        tmpDir.copy(a.vel).normalize();
        a.quat.setFromUnitVectors(FWD_Z, tmpDir);
        if (a.pos.distanceToSquared(st.pos) > 220 * 220) a.active = false;
      } else if (a.age - a.stuckAt > ARROW_STUCK_LIFE) {
        a.active = false;
      }
      g.visible = a.active;
      g.position.copy(a.pos);
      g.quaternion.copy(a.quat);
      const glow = g.userData.glow as THREE.Group;
      glow.visible = !a.stuck;
      glow.children[1].visible = true; // the trailing streak shows only in flight
      (g.userData.tip as THREE.Sprite).material.opacity = 0.9;
    });

    // --- follow camera (zooms in over the right shoulder while aiming) ---
    st.aimK += ((st.aim ? 1 : 0) - st.aimK) * (1 - Math.exp(-dt * 10));
    st.kick *= Math.exp(-dt * 11);
    // holding a full draw too long tires the archer: the aim slowly wanders
    const tired = THREE.MathUtils.smoothstep(st.holdT, 2.0, 3.4) * 0.0035;
    const swayYaw = Math.sin(clock.elapsedTime * 1.7) * tired * 2;
    const swayPitch = Math.sin(clock.elapsedTime * 2.3 + 1) * tired * 2;
    const yawEff = st.camYaw + swayYaw;
    const pitchEff = st.camPitch + swayPitch - st.kick * 0.035; // + = looking down
    const cp = Math.cos(pitchEff);
    // Over-the-shoulder camera, as in a standard third-person shooter: it sits behind and to
    // the right of the character and looks straight along the aim direction, so the crosshair
    // is a clean line out to the target and the character stands left of centre.
    camFwd.set(Math.sin(yawEff) * cp, -Math.sin(pitchEff), Math.cos(yawEff) * cp);
    camRight.set(-Math.cos(yawEff), 0, Math.sin(yawEff));
    const pivotY = st.pos.y + 1.55;
    let dist = st.camDist + (2.4 - st.camDist) * st.aimK; // aiming pulls the camera in close
    if (camFwd.y > 0.02) dist = Math.min(dist, Math.max(0.8, (pivotY - 0.45) / camFwd.y)); // looking up: stay off the ground
    const shoulder = 0.55 + 0.2 * st.aimK;
    st.desired.set(
      st.pos.x - camFwd.x * dist + camRight.x * shoulder,
      pivotY - camFwd.y * dist + 0.1,
      st.pos.z - camFwd.z * dist + camRight.z * shoulder,
    );
    if (!st.camInit) {
      st.camPos.copy(st.desired); // start behind the walker, not inside them
      st.camInit = true;
    }
    st.camPos.lerp(st.desired, 1 - Math.exp(-dt * 14));
    camera.position.copy(st.camPos);
    const cam = camera as THREE.PerspectiveCamera;
    const fov = 58 + (42 - 58) * st.aimK - 4 * st.charge * st.aimK + st.kick * 1.2;
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    camera.lookAt(camera.position.x + camFwd.x, camera.position.y + camFwd.y, camera.position.z + camFwd.z);
  });

  return (
    <>
      <primitive object={monsters.root} />
      {pool.map((o, i) => (
        <primitive key={i} object={o} />
      ))}
      <group ref={group}>
        <group ref={model}>
          {character === "maria" ? (
            <ArcherModel url={MARIA} height={MIXAMO_HEIGHT[MARIA]} stRef={stRef} />
          ) : character === "erika" ? (
            <ArcherModel url={ERIKA} height={MIXAMO_HEIGHT[ERIKA]} stRef={stRef} />
          ) : (
            <MageModel stRef={stRef} />
          )}
        </group>
      </group>
    </>
  );
}
