"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { ExplorerState } from "./Explorer";
import { buildArrow } from "./arrowModel";
import { makeSmokeTexture } from "./glyphs";
import { scrollState } from "./scroll";

// Mixamo "Pro Longbow Pack" clips, shared by every Mixamo character (they share one skeleton).
const LONGBOW = "/models/character/longbow.glb";
const BOW = "/models/character/props/bow.glb"; // KayKit (CC0)
[LONGBOW, BOW].forEach((u) => useGLTF.preload(u));

// ---- measured from the clips (see blender analysis) -------------------------------------
// ground speed each locomotion clip was authored at, m/s
const SPEED: Record<string, number> = {
  WalkF: 1.125, WalkB: 0.92, WalkL: 1.45, WalkR: 1.55,
  RunF: 3.5, RunB: 2.76, RunL: 3.07, RunR: 3.1,
  AimWalkF: 1.125, AimWalkB: 0.92, AimWalkL: 1.45, AimWalkR: 1.44,
};
// where in each loop the left foot is at its highest: lines every gait up on one shared phase
const MARKER: Record<string, number> = {
  WalkF: 0.97, WalkB: 0.98, WalkL: 0.14, WalkR: 0.92,
  RunF: 0.85, RunB: 0.14, RunL: 0.19, RunR: 0.83,
  AimWalkF: 0.97, AimWalkB: 0.0, AimWalkL: 0.08, AimWalkR: 0.93,
};
const WALK = ["WalkF", "WalkB", "WalkL", "WalkR"];
const RUN = ["RunF", "RunB", "RunL", "RunR"];
const AIM = ["AimWalkF", "AimWalkB", "AimWalkL", "AimWalkR"];
const GAIT_ALL = [...WALK, ...RUN, ...AIM];
const ALL_CLIPS = [...GAIT_ALL, "Idle", "TurnL", "TurnR", "Draw", "Overdraw", "Recoil"];

// Shooting timeline, seconds into each clip (frames / 30)
const GRAB_AT = 0.33; // right hand reaches over the shoulder: arrow appears in the hand
const NOCK_AT = 0.57; // hands meet at the bow: arrow nocked, string starts to pull
const DRAW_TIME = 0.85; // seconds to charge from nocked to full draw while aiming
const SNAP_TIME = 0.22; // a quick unaimed shot draws this fast
const RELOAD_RATE = 1.5; // the grab-and-nock reload plays this much faster than the clip
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const RELEASE_AT = 0.08; // in the recoil clip: the string is let go, the arrow leaves

// ---- bow geometry (KayKit bow: long axis Z, arrows fly along +X, string side is -X) ------
const BOW_SCALE = 0.73; // 1.98 m model -> a 1.45 m longbow
const BOW_GRIP = new THREE.Vector3(0.03, 0, 0); // riser centre, bow-local
const BOW_BASE = new THREE.Quaternion().setFromRotationMatrix(
  // bow +X (arrow direction) -> character forward (+Z), bow +Z (long axis) -> up (+Y)
  new THREE.Matrix4().set(0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1),
);
const QUIVER_TILT = 0.38; // radians: top leans toward the right shoulder

const LOWER_RE = /^mixamorig(Hips|Spine)\.|^mixamorig(Left|Right)(UpLeg|Leg|Foot|Toe)/;
const smoothstep = THREE.MathUtils.smoothstep;
const AXIS_RIGHT = new THREE.Vector3(-1, 0, 0); // model space: the character's right is -X

type Mode = "loaded" | "reload" | "draw" | "hold" | "release";

// Retarget the pack clips onto this character, flatten their forward root travel (the game
// moves the body), then split every clip into a lower-body and an upper-body clip so the legs
// and the arms can be driven by different animations at once.
function buildRig(src: THREE.AnimationClip[], from: THREE.Vector3, to: THREE.Vector3) {
  const off = [to.x - from.x, to.y - from.y, to.z - from.z];
  const clips: THREE.AnimationClip[] = [];
  const dur: Record<string, number> = {};
  for (const c of src) {
    const clip = c.clone();
    dur[c.name] = c.duration;
    clip.tracks.forEach((tr) => {
      if (tr.name.endsWith("Hips.position")) {
        const v = tr.values;
        const n = v.length / 3;
        let best = 0;
        let bestRange = 0;
        for (let a = 0; a < 3; a++) {
          let lo = Infinity;
          let hi = -Infinity;
          for (let i = 0; i < n; i++) {
            lo = Math.min(lo, v[i * 3 + a]);
            hi = Math.max(hi, v[i * 3 + a]);
          }
          if (hi - lo > bestRange) {
            bestRange = hi - lo;
            best = a;
          }
        }
        const travels = bestRange > 20; // cm over the clip
        for (let i = 0; i < n; i++) {
          for (let a = 0; a < 3; a++) {
            v[i * 3 + a] = travels && a === best ? to.getComponent(a) : v[i * 3 + a] + off[a];
          }
        }
      } else if (clip.name.startsWith("Turn") && tr.name.endsWith("Hips.quaternion")) {
        const v = tr.values; // the explorer turns the body itself; don't turn it twice
        for (let i = 4; i < v.length; i++) v[i] = v[i % 4];
      }
    });
    const lower: THREE.KeyframeTrack[] = [];
    const upper: THREE.KeyframeTrack[] = [];
    clip.tracks.forEach((tr) => (LOWER_RE.test(tr.name) ? lower : upper).push(tr));
    clips.push(new THREE.AnimationClip(c.name + ":L", c.duration, lower));
    clips.push(new THREE.AnimationClip(c.name + ":U", c.duration, upper));
  }
  return { clips, dur };
}

const restCache = new Map<string, THREE.Vector3>();
function hipsRest(key: string, scene: THREE.Object3D) {
  let v = restCache.get(key);
  if (!v) {
    const h = scene.getObjectByName("mixamorigHips");
    v = h ? h.position.clone() : new THREE.Vector3();
    restCache.set(key, v);
  }
  return v;
}

// We set every clip's time ourselves (so the legs stay on one shared gait phase), so the
// mixer must never advance them on its own.
const freezeClip = (a: THREE.AnimationAction) => {
  a.paused = true;
};
const setClipTime = (a: THREE.AnimationAction, t: number) => {
  a.time = t;
};

// Clean, matte materials chosen to sit with the dark leather outfit (the KayKit props use a
// shared palette texture whose orange and neon green looked out of place next to a realistic
// character).
const leather = new THREE.MeshStandardMaterial({ color: "#3a2a20", roughness: 0.85 });
const brass = new THREE.MeshStandardMaterial({ color: "#9a7b3c", roughness: 0.45, metalness: 0.6 });
const wood = new THREE.MeshStandardMaterial({ color: "#8a6a45", roughness: 0.8 });
const feather = new THREE.MeshStandardMaterial({ color: "#e4ecf1", roughness: 0.9, side: THREE.DoubleSide });
const walnut = new THREE.MeshStandardMaterial({ color: "#4a3222", roughness: 0.6 });

// A leather quiver (0.6 m tall, origin at its centre) with a few arrows showing at the top.
function buildQuiver() {
  const g = new THREE.Group();
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.06, 0.6, 18, 1, true), leather);
  tube.material = leather.clone();
  tube.material.side = THREE.DoubleSide;
  g.add(tube);
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(0.06, 18), leather);
  bottom.rotation.x = Math.PI / 2;
  bottom.position.y = -0.3;
  g.add(bottom);
  const dark = new THREE.Mesh(
    new THREE.CircleGeometry(0.083, 18),
    new THREE.MeshStandardMaterial({ color: "#16100c", roughness: 1 }),
  );
  dark.rotation.x = -Math.PI / 2;
  dark.position.y = 0.25;
  g.add(dark);
  for (const [y, r] of [[0.3, 0.088], [0.12, 0.078], [-0.27, 0.062]] as const) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.01, 8, 24), brass);
    band.rotation.x = Math.PI / 2;
    band.position.y = y;
    g.add(band);
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const arrow = new THREE.Group();
    arrow.position.set(Math.cos(a) * 0.035, 0, Math.sin(a) * 0.035);
    arrow.rotation.set(Math.sin(a) * 0.08, 0, -Math.cos(a) * 0.08); // fan out slightly
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.62, 6), wood);
    shaft.position.y = 0.22;
    arrow.add(shaft);
    for (const rot of [0, Math.PI / 2]) {
      const f = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.1), feather);
      f.position.y = 0.46;
      f.rotation.y = rot;
      arrow.add(f);
    }
    g.add(arrow);
  }
  return g;
}

// scratch objects
const v1 = new THREE.Vector3();
const v2 = new THREE.Vector3();
const v3 = new THREE.Vector3();
const qa = new THREE.Quaternion();
const qb = new THREE.Quaternion();
const qc = new THREE.Quaternion();
const Z = new THREE.Vector3(0, 0, 1);
const nockV = new THREE.Vector3();
const tailV = new THREE.Vector3();
const bowFwd = new THREE.Vector3();

// Rotate `bone` about the character's right axis by `angle` (+ = pitch up), whatever the
// bone's own axes are.
function pitchBone(bone: THREE.Object3D | null | undefined, angle: number, modelQ: THREE.Quaternion) {
  if (!bone || !bone.parent || Math.abs(angle) < 1e-5) return;
  qa.setFromAxisAngle(AXIS_RIGHT, angle); // model space
  qb.copy(modelQ).multiply(qa).multiply(qc.copy(modelQ).invert()); // same rotation in world space
  bone.parent.getWorldQuaternion(qc);
  qa.copy(qc).invert().multiply(qb).multiply(qc); // into the parent's space
  bone.quaternion.premultiply(qa);
}

const palm = (hand: THREE.Object3D | null, finger: THREE.Object3D | null, out: THREE.Vector3) => {
  if (!hand) return out;
  hand.getWorldPosition(out);
  if (finger) out.add(finger.getWorldPosition(v3)).multiplyScalar(0.5);
  return out;
};

// A Mixamo character with a longbow: layered locomotion + the full draw / hold / release cycle.
export default function ArcherModel({
  url,
  height,
  stRef,
}: {
  url: string;
  height: number;
  stRef: React.RefObject<ExplorerState>;
}) {
  const root = useRef<THREE.Group>(null);
  const fit = useRef<THREE.Group>(null);
  const { scene: src } = useGLTF(url);
  const pack = useGLTF(LONGBOW);
  const bowGltf = useGLTF(BOW);
  const glowTex = useMemo(() => makeSmokeTexture(5), []);

  // each mount gets a fresh copy of the skeleton, so props are fitted on the bind pose
  const model = useMemo(() => cloneSkinned(src), [src]);
  const rig = useMemo(
    () => buildRig(pack.animations, hipsRest(LONGBOW, pack.scene), hipsRest(url, src)),
    [pack.animations, pack.scene, src, url],
  );
  const mixer = useMemo(() => new THREE.AnimationMixer(model), [model]);
  const actions = useMemo(() => {
    const m: Record<string, THREE.AnimationAction> = {};
    for (const c of rig.clips) {
      const a = mixer.clipAction(c);
      a.setLoop(THREE.LoopRepeat, Infinity);
      m[c.name] = a;
    }
    return m;
  }, [mixer, rig]);

  const bones = useMemo(() => {
    const g = (n: string) => model.getObjectByName("mixamorig" + n) ?? null;
    return {
      spine1: g("Spine1"), spine2: g("Spine2"), neck: g("Neck"),
      handL: g("LeftHand"), handR: g("RightHand"),
      midL: g("LeftHandMiddle1"), midR: g("RightHandMiddle1"),
    };
  }, [model]);

  // props live in refs so the frame loop can drive them
  const pureQ = useRef(new Map<THREE.Object3D, THREE.Quaternion>());
  const props = useRef<{
    bow: THREE.Group | null;
    string: THREE.Line | null;
    tipTop: THREE.Vector3;
    tipBottom: THREE.Vector3;
    arrow: THREE.Group | null;
  }>({ bow: null, string: null, tipTop: new THREE.Vector3(), tipBottom: new THREE.Vector3(), arrow: null });

  const a = useRef({
    mode: "loaded" as Mode,
    modeT: 0,
    holdT: 0,
    power: 0,
    fired: false,
    fireQueued: false,
    queueAge: 0,
    snap: false, // a quick, unaimed shot
    charge: 0,
    phi: 0,
    idleT: 0,
    turnT: 0,
    prevTurn: 0,
    tDraw: 0,
    tOver: 0,
    tRecoil: 0,
    aimBlend: 0,
    weights: {} as Record<string, number>,
    arrowPos: new THREE.Vector3(),
  });

  // ---- one-time setup: height, bow, quiver, string, arrow in hand ----
  useEffect(() => {
    const r = root.current;
    const f = fit.current;
    if (!r || !f) return;

    // React dev mode mounts effects twice and the cleanup below stops the mixer, so the clips
    // are (re)started here, and everything this effect adds is removed again on cleanup.
    for (const c of rig.clips) {
      const act = actions[c.name];
      act.play();
      freezeClip(act);
      act.setEffectiveWeight(0);
    }
    const created: THREE.Object3D[] = [];
    const P0 = props.current; // captured now: the cleanup must reset the same object
    f.scale.setScalar(1);
    f.position.set(0, 0, 0);

    // Mixamo exports are in odd units: measure the skinned mesh, scale to a real height and
    // stand the feet on the ground.
    model.traverse((o) => {
      o.frustumCulled = false;
      o.castShadow = true;
    });
    f.updateWorldMatrix(true, true);
    let skinned: THREE.SkinnedMesh | null = null;
    model.traverse((o) => {
      if (!skinned && (o as THREE.SkinnedMesh).isSkinnedMesh) skinned = o as THREE.SkinnedMesh;
    });
    if (skinned) {
      const box = new THREE.Box3().setFromObject(skinned, true);
      const h = box.max.y - box.min.y;
      if (h > 0.01) {
        const k = height / h;
        f.scale.setScalar(k);
        f.position.y = -box.min.y * k;
      }
    }
    f.updateWorldMatrix(true, true);
    const modelQ = f.getWorldQuaternion(new THREE.Quaternion());

    // quiver on the back, fitted from the bind pose so it never depends on bone axes
    const spine2 = bones.spine2;
    if (spine2) {
      const q = buildQuiver();
      const holder = new THREE.Group();
      const spineQ = spine2.getWorldQuaternion(new THREE.Quaternion());
      const spineS = spine2.getWorldScale(new THREE.Vector3()).x || 1;
      const want = spine2.getWorldPosition(new THREE.Vector3());
      want.add(v1.set(0, 0, -0.16).applyQuaternion(modelQ)).add(v2.set(0.02, 0.02, 0).applyQuaternion(modelQ));
      holder.position.copy(spine2.worldToLocal(want.clone()));
      holder.quaternion
        .copy(spineQ)
        .invert()
        .multiply(modelQ)
        .multiply(qa.setFromAxisAngle(Z, QUIVER_TILT));
      holder.scale.setScalar(1 / spineS);
      q.traverse((o) => {
        o.castShadow = true;
      });
      holder.add(q);
      spine2.add(holder);
      created.push(holder);
    }

    // bow in the left hand, held upright at full draw
    const handL = bones.handL;
    if (handL) {
      // evaluate the full-draw pose once to see how the hand sits
      for (const n of ["Overdraw:L", "Overdraw:U"]) {
        actions[n].setEffectiveWeight(1);
        setClipTime(actions[n], 1.5);
      }
      mixer.update(0);
      f.updateWorldMatrix(true, true);
      const handQ = handL.getWorldQuaternion(new THREE.Quaternion());
      const handS = handL.getWorldScale(new THREE.Vector3()).x || 1;
      const palmW = palm(handL, bones.midL, new THREE.Vector3());

      const holder = new THREE.Group(); // origin at the palm, axes = character frame
      holder.position.copy(handL.worldToLocal(palmW.clone()));
      holder.quaternion.copy(handQ).invert().multiply(modelQ);
      holder.scale.setScalar(1 / handS);

      const bow = bowGltf.scene.clone(true);
      bow.traverse((o) => {
        o.castShadow = true;
        const m = o as THREE.Mesh;
        if (m.isMesh) m.material = walnut; // clean matte wood instead of the palette texture
      });
      const wrap = new THREE.Group(); // bow-local -> holder space
      wrap.quaternion.copy(BOW_BASE);
      wrap.scale.setScalar(BOW_SCALE);
      wrap.position.copy(BOW_GRIP).multiplyScalar(-BOW_SCALE).applyQuaternion(BOW_BASE);
      wrap.add(bow);
      holder.add(wrap);
      handL.add(holder);
      created.push(holder);

      // string tips = the far ends of the bow along its long axis
      let top: THREE.Vector3 | null = null;
      let bottom: THREE.Vector3 | null = null;
      bow.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        const pos = m.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          v1.fromBufferAttribute(pos, i);
          if (!top || v1.z > top.z) top = v1.clone();
          if (!bottom || v1.z < bottom.z) bottom = v1.clone();
        }
      });
      if (top && bottom) {
        props.current.tipTop.copy(top);
        props.current.tipBottom.copy(bottom);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(9), 3));
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: "#efe6cf" }));
      line.frustumCulled = false;
      wrap.add(line); // bow-local space, so it scales and turns with the bow
      props.current.bow = wrap;
      props.current.string = line;
    }

    // the arrow held on the string
    const arrow = buildArrow(glowTex);
    r.add(arrow);
    props.current.arrow = arrow;
    created.push(arrow);

    // reset the pose probe
    for (const n of ["Overdraw:L", "Overdraw:U"]) actions[n].setEffectiveWeight(0);
    mixer.update(0); // clear the probe so the bind pose is back before the first frame
    return () => {
      created.forEach((o) => o.removeFromParent());
      P0.bow = null;
      P0.string = null;
      P0.arrow = null;
      mixer.stopAllAction();
    };
  }, [model, actions, mixer, rig, bones, bowGltf.scene, glowTex, height]);

  useFrame((_, delta) => {
    const st = stRef.current;
    const s = a.current;
    const dt = Math.min(delta, 0.05);

    // ---------------- shooting state machine ----------------
    // Bow in the style of the Assassin's Creed games: an arrow is always on the string.
    // Hold right mouse to aim and charge (accuracy and power build as the string comes back);
    // left click looses at the current charge. Clicking without aiming snaps off a quick, weaker
    // shot. After every shot the archer grabs a fresh arrow from the quiver and nocks it.
    if (st.fire) {
      s.fireQueued = true; // one click is buffered, so a click during a reload still fires
      s.queueAge = 0;
      st.fire = false;
    }
    if (s.fireQueued) {
      s.queueAge += dt;
      if (s.queueAge > 0.4) s.fireQueued = false; // a stale click must not fire a surprise shot
    }
    const rmb = st.aim && scrollState.pointerLocked;
    const dDraw = rig.dur.Draw ?? 1.03;
    const dRecoil = rig.dur.Recoil ?? 0.73;
    const dOver = rig.dur.Overdraw ?? 3.77;
    const drawSpan = dDraw - NOCK_AT;
    const loose = (charge: number) => {
      s.mode = "release";
      s.modeT = 0;
      s.fired = false;
      s.charge = charge;
      s.power = 0.5 + 0.5 * charge;
      s.tRecoil = 0;
      s.fireQueued = false;
    };
    switch (s.mode) {
      case "loaded":
        s.tOver = 0;
        s.charge = 0;
        if (s.fireQueued || rmb) {
          s.mode = "draw";
          s.modeT = NOCK_AT; // the string is already nocked: start from the pull
          s.snap = !rmb;
        }
        break;
      case "draw":
        s.modeT += dt * (drawSpan / (s.snap ? SNAP_TIME : DRAW_TIME));
        s.tDraw = Math.min(s.modeT, dDraw - 0.001);
        s.charge = s.snap ? 0.3 : clamp01((s.modeT - NOCK_AT) / drawSpan);
        if (s.fireQueued && !s.snap) {
          loose(s.charge); // click while aiming: release at whatever charge it has reached
        } else if (s.modeT >= dDraw) {
          if (s.snap || s.fireQueued) loose(s.snap ? 0.3 : 1);
          else {
            s.mode = "hold";
            s.holdT = 0;
            s.charge = 1;
          }
        } else if (!rmb && !s.snap) {
          s.mode = "loaded"; // let the string down without shooting
        }
        break;
      case "hold":
        s.holdT += dt;
        s.tOver = Math.min(s.holdT, dOver - 0.001);
        s.charge = 1;
        if (s.fireQueued) loose(1);
        else if (!rmb) s.mode = "loaded";
        break;
      case "release":
        s.modeT += dt;
        s.tRecoil = Math.min(s.modeT, dRecoil - 0.001);
        if (!s.fired && s.modeT >= RELEASE_AT) {
          s.fired = true;
          st.shot.pending = true;
          st.shot.power = s.power;
          st.shot.charge = s.charge;
          st.shot.origin.copy(s.arrowPos);
        }
        if (s.modeT >= dRecoil) {
          s.mode = "reload"; // automatic: grab the next arrow and nock it
          s.modeT = 0;
          s.charge = 0;
        }
        break;
      case "reload":
        s.modeT += dt * RELOAD_RATE;
        s.tDraw = Math.min(s.modeT, NOCK_AT);
        if (s.modeT >= NOCK_AT) {
          s.mode = "loaded";
          s.charge = 0;
        }
        break;
    }
    st.drawing = s.mode !== "loaded";
    st.holdT = s.mode === "hold" && rmb ? s.holdT : 0;
    st.charge = s.mode === "draw" || s.mode === "hold" ? s.charge : 0;
    scrollState.charge = st.charge;

    // ---------------- which clips drive which half of the body ----------------
    const input = Math.abs(st.inFwd) + Math.abs(st.inStr) > 0;
    const moving = input && st.speed > 0.15;
    const aimish = st.aim || s.mode !== "loaded";
    const turning = st.turn !== 0 && !moving && !aimish;
    if (turning && st.turn !== s.prevTurn) s.turnT = 0;
    s.prevTurn = st.turn;
    if (turning) s.turnT += dt;
    s.idleT += dt;

    const f = Math.max(0, st.inFwd);
    const b = Math.max(0, -st.inFwd);
    const r = Math.max(0, st.inStr);
    const l = Math.max(0, -st.inStr);
    const sum = f + b + r + l || 1;
    const dir = [f / sum, b / sum, l / sum, r / sum]; // F, B, L, R

    const lower: Record<string, number> = {};
    const upper: Record<string, number> = {};
    const gait = aimish ? AIM : st.run ? RUN : WALK;
    const addDir = (bus: Record<string, number>, names: string[]) =>
      names.forEach((n, i) => {
        bus[n] = dir[i];
      });
    const turnName = st.turn === 1 ? "TurnL" : "TurnR";

    if (turning) lower[turnName] = 1;
    else if (!moving && (s.mode === "draw" || s.mode === "reload")) lower.Draw = 1;
    else if (!moving && s.mode === "hold") lower.Overdraw = 1;
    else if (!moving && s.mode === "release") lower.Recoil = 1;
    else if (aimish) {
      if (moving) addDir(lower, AIM);
      else lower.Overdraw = 1; // archer's stance
    } else if (moving) addDir(lower, gait);
    else lower.Idle = 1;

    if (s.mode === "draw" || s.mode === "reload") upper.Draw = 1;
    else if (s.mode === "hold") upper.Overdraw = 1;
    else if (s.mode === "release") upper.Recoil = 1;
    else if (aimish) {
      if (moving) addDir(upper, AIM);
      else upper.AimWalkF = 1;
    } else if (turning) upper[turnName] = 1;
    else if (moving) addDir(upper, gait);
    else upper.Idle = 1;

    // shared gait phase: stride-weighted so blended directions keep their feet together
    let stride = 0;
    let wsum = 0;
    for (const n of GAIT_ALL) {
      const w = s.weights[n + ":L"] ?? 0;
      stride += w * SPEED[n] * (rig.dur[n] ?? 1);
      wsum += w;
    }
    if (moving && wsum > 0.01) s.phi = (s.phi + (st.speed / (stride / wsum)) * dt) % 1;

    // ---------------- apply weights and clip times ----------------
    const k = 1 - Math.exp(-dt * 12);
    const kFast = 1 - Math.exp(-dt * 40);
    for (const bus of ["L", "U"] as const) {
      const targets = bus === "L" ? lower : upper;
      for (const n of ALL_CLIPS) {
        const key = n + ":" + bus;
        const act = actions[key];
        if (!act) continue;
        const cur = s.weights[key] ?? 0;
        const next = cur + ((targets[n] ?? 0) - cur) * (n === "Recoil" ? kFast : k);
        s.weights[key] = next;
        if (next < 0.002 && (targets[n] ?? 0) === 0) {
          act.setEffectiveWeight(0);
          continue;
        }
        act.setEffectiveWeight(next);
        const d = rig.dur[n] ?? 1;
        let t = 0;
        if (n in MARKER) t = ((s.phi + MARKER[n]) % 1) * d;
        else if (n === "Idle") t = s.idleT % d;
        else if (n === "TurnL" || n === "TurnR") t = Math.min(s.turnT, d - 0.001);
        else if (n === "Draw") t = s.tDraw;
        else if (n === "Overdraw") t = s.tOver;
        else if (n === "Recoil") t = s.tRecoil;
        setClipTime(act, t);
      }
    }
    // The mixer only rewrites a bone when its animated value changes, so an offset added on top
    // of a held pose would pile up every frame (the body spinning). Put the pure pose back first.
    const aimBones = [bones.spine1, bones.spine2, bones.neck];
    for (const bone of aimBones) {
      const q = bone && pureQ.current.get(bone);
      if (bone && q) bone.quaternion.copy(q);
    }
    mixer.update(0);
    for (const bone of aimBones) {
      if (!bone) continue;
      const q = pureQ.current.get(bone) ?? new THREE.Quaternion();
      q.copy(bone.quaternion);
      pureQ.current.set(bone, q);
    }

    // ---------------- procedural aim: pitch the spine so the bow follows the crosshair ----------------
    const fitG = fit.current;
    if (!fitG) return;
    fitG.updateWorldMatrix(true, true);
    const modelQ = fitG.getWorldQuaternion(qa);
    qc.copy(modelQ); // pitchBone uses qa/qb/qc as scratch, so keep our own copy
    const mq = new THREE.Quaternion().copy(modelQ);
    s.aimBlend += ((aimish ? 1 : 0.2) - s.aimBlend) * (1 - Math.exp(-dt * 8));
    const pitch = THREE.MathUtils.clamp(st.aimPitch, -0.9, 0.9) * s.aimBlend;
    pitchBone(bones.spine1, pitch * 0.3, mq);
    pitchBone(bones.spine2, pitch * 0.4, mq);
    pitchBone(bones.neck, pitch * 0.3, mq);

    // ---------------- props that follow the pose ----------------
    fitG.updateWorldMatrix(true, true);
    const rightPalm = palm(bones.handR, bones.midR, v1).clone();
    const leftPalm = palm(bones.handL, bones.midL, v2).clone();
    const P = props.current;

    // how far the string is drawn back toward the right hand (0 = at rest)
    let pull = 0;
    if (s.mode === "draw") pull = smoothstep(s.charge, 0, 1);
    else if (s.mode === "hold") pull = 1;
    else if (s.mode === "release") pull = s.fired ? 1 - smoothstep(s.modeT, RELEASE_AT, RELEASE_AT + 0.06) : 1;

    // The arrow is always on the string. After a shot it appears in the right hand as it is
    // pulled from the quiver, then rests on the bow; while drawing its tail follows the hand.
    if (P.arrow && root.current && P.bow && P.string) {
      const hasArrow = s.mode === "reload" ? s.modeT >= GRAB_AT : s.mode === "release" ? !s.fired : true;
      P.arrow.visible = hasArrow;
      if (hasArrow) {
        P.bow.updateWorldMatrix(true, false);
        nockV.copy(P.tipTop).add(P.tipBottom).multiplyScalar(0.5);
        P.bow.localToWorld(nockV); // the nock point on the resting string
        bowFwd.set(1, 0, 0).transformDirection(P.bow.matrixWorld); // the way the bow shoots
        const inHand = s.mode === "reload" && s.modeT < NOCK_AT;
        const k = inHand ? 1 : pull;
        tailV.copy(nockV).lerp(rightPalm, k);
        v3.copy(leftPalm).sub(tailV).normalize(); // aim along the hands once drawn
        bowFwd.lerp(v3, k).normalize();
        const center = tailV.clone().addScaledVector(bowFwd, 0.4);
        s.arrowPos.copy(center);
        qb.setFromUnitVectors(Z, bowFwd);
        root.current.updateWorldMatrix(true, false);
        P.arrow.position.copy(root.current.worldToLocal(center.clone()));
        root.current.getWorldQuaternion(qc).invert();
        P.arrow.quaternion.copy(qc).multiply(qb);
        const glow = P.arrow.userData.glow as THREE.Object3D;
        const tip = P.arrow.userData.tip as THREE.Sprite;
        glow.visible = st.charge > 0.05; // the tip glows as the draw builds
        tip.material.opacity = 0.2 + 0.7 * st.charge;
        (glow.children[1] as THREE.Object3D).visible = false; // no streak until it flies
      }
    }

    // bowstring: straight between the tips, dragged to the hand while drawing
    if (P.string && P.bow) {
      P.bow.updateWorldMatrix(true, false);
      const hand = P.bow.worldToLocal(rightPalm.clone());
      const mid = v3.copy(P.tipTop).add(P.tipBottom).multiplyScalar(0.5);
      mid.lerp(hand, pull);
      const arr = (P.string.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
      arr.set([P.tipTop.x, P.tipTop.y, P.tipTop.z, mid.x, mid.y, mid.z, P.tipBottom.x, P.tipBottom.y, P.tipBottom.z]);
      P.string.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={root}>
      <group ref={fit}>
        <primitive object={model} />
      </group>
    </group>
  );
}
