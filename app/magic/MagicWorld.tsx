"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { CHARACTERS, type CharacterId } from "./content";
import { scrollState } from "./scroll";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

// A sakura valley to walk through: the 3D world fills the screen, with a character picker
// and a controls hint on top.
export default function MagicWorld() {
  const [character, setCharacter] = useState<CharacterId>("mage");
  const crossRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const killsRef = useRef<HTMLDivElement>(null);

  // crosshair + hint follow the pointer-lock state without re-rendering React
  useEffect(() => {
    let raf = 0;
    let lastHint = "";
    let lastDeg = -1;
    let lastKills = -1;
    const tick = () => {
      const locked = scrollState.pointerLocked;
      if (crossRef.current) {
        crossRef.current.style.opacity = locked ? "1" : "0";
        // the reticle tightens when aiming and as the draw charges
        // wide = inaccurate, tight = the charge has built up
        const squeeze = scrollState.aiming ? 1.35 - 0.85 * scrollState.charge : 1.35;
        crossRef.current.style.transform = `translate(-50%, -50%) scale(${squeeze})`;
      }
      const deg = Math.round(scrollState.charge * 360);
      if (ringRef.current && deg !== lastDeg) {
        lastDeg = deg;
        ringRef.current.style.opacity = deg > 0 && deg < 360 ? "1" : "0"; // only while reloading
        ringRef.current.style.background = `conic-gradient(rgba(127,233,255,0.95) ${deg}deg, rgba(255,255,255,0.12) 0)`;
      }
      if (killsRef.current && scrollState.kills !== lastKills) {
        lastKills = scrollState.kills;
        killsRef.current.textContent = `Targets hit: ${lastKills}`;
      }
      const hint = locked
        ? "WASD move · shift run · hold right-click to aim and charge · left-click or space to shoot · esc free the mouse"
        : "click the scene to capture the mouse · WASD / arrows move · shift run · wheel zoom";
      if (hintRef.current && hint !== lastHint) {
        hintRef.current.textContent = hint;
        lastHint = hint;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const webgl = useSyncExternalStore(
    () => () => {},
    hasWebGL,
    () => null,
  );

  return (
    <main className="relative h-screen overflow-hidden bg-[#a3ada8] text-slate-100">
      <div className="absolute inset-0 z-0">
        {webgl && <Scene character={character} />}
        {webgl === false && (
          <div className="flex h-full items-center justify-center p-6 text-center text-slate-800">
            <p>
              3D needs WebGL, which is unavailable here.{" "}
              <a href="/classic" className="underline">
                View the classic site
              </a>
            </p>
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="pointer-events-auto absolute right-5 top-5 flex gap-2">
          {CHARACTERS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCharacter(c.id)}
              className={`rounded-full border px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] backdrop-blur-md transition ${
                character === c.id
                  ? "border-white/80 bg-white/30 text-white"
                  : "border-white/40 bg-black/20 text-white/80 hover:bg-white/15"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div
          ref={crossRef}
          className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/90 opacity-0 shadow-[0_0_6px_rgba(0,0,0,0.5)] transition-[transform,opacity] duration-150"
        >
          <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
          {/* draw-charge ring: fills as the bow is held at full draw */}
          <div
            ref={ringRef}
            className="absolute -inset-2 rounded-full opacity-0"
            style={{
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
            }}
          />
        </div>
        <div
          ref={killsRef}
          className="absolute left-5 top-5 rounded-full bg-black/25 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-white/90 backdrop-blur-md"
        >
          Targets hit: 0
        </div>
        <p
          ref={hintRef}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/25 px-4 py-2 text-center text-[11px] uppercase tracking-[0.3em] text-white/90 backdrop-blur-md"
        />
      </div>
    </main>
  );
}
