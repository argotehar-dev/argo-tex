"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

type Vec3 = [number, number, number];
type Keyframe = { p: number; pos: Vec3; look: Vec3 };

// Camera path across the whole page scroll (0..1), one stop per section:
// Hero (frontal curve) -> Manifiesto (shift right) -> Problemas/Demos
// (centered, behind the glass cards) -> Cierre (open vortex, pushed in).
const KEYFRAMES: Keyframe[] = [
  { p: 0, pos: [0, 0.2, 6.5], look: [0, 0, 0] },
  { p: 0.22, pos: [3.4, 0.6, 5.2], look: [0.6, 0, 0] },
  { p: 0.55, pos: [0, -0.4, 7.2], look: [0, -0.2, 0] },
  { p: 0.82, pos: [0, 0.3, 6.8], look: [0, 0, 0] },
  { p: 1, pos: [0, 0, 1.4], look: [0, 0, -5] },
];

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function sampleKeyframes(p: number): { pos: Vec3; look: Vec3 } {
  const clamped = clamp01(p);
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (clamped >= a.p && clamped <= b.p) {
      const span = b.p - a.p || 1;
      const t = (clamped - a.p) / span;
      const pos = a.pos.map((v, idx) => v + (b.pos[idx] - v) * t) as Vec3;
      const look = a.look.map((v, idx) => v + (b.look[idx] - v) * t) as Vec3;
      return { pos, look };
    }
  }
  const last = KEYFRAMES[KEYFRAMES.length - 1];
  return { pos: last.pos, look: last.look };
}

function SpiralSculpture({ spin }: { spin: boolean }) {
  const group = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const turns = 4.5;
    const height = 7;
    const steps = 420;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * turns * Math.PI * 2;
      const radius = 1.9 - t * 1.15;
      points.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          (t - 0.5) * height,
          Math.sin(angle) * radius,
        ),
      );
    }
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, steps, 0.055, 8, false);
  }, []);

  useFrame((_, delta) => {
    if (group.current && spin) {
      group.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#c3c8de"
          emissive="#1b1d4d"
          emissiveIntensity={0.35}
          metalness={0.55}
          roughness={0.32}
        />
      </mesh>
    </group>
  );
}

function CameraRig({ progressRef }: { progressRef: { current: number } }) {
  useFrame(({ camera }) => {
    const { pos, look } = sampleKeyframes(progressRef.current);
    camera.position.x += (pos[0] - camera.position.x) * 0.055;
    camera.position.y += (pos[1] - camera.position.y) * 0.055;
    camera.position.z += (pos[2] - camera.position.z) * 0.055;
    camera.lookAt(look[0], look[1], look[2]);
  });
  return null;
}

/**
 * Fixed full-viewport 3D background: a metallic spiral sculpture whose camera
 * is driven directly by the page's scroll progress (0..1), read via rAF from
 * window.scrollY rather than React state so the Canvas never re-renders on
 * scroll — only the camera inside it moves.
 */
export function Scene3D() {
  const progressRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current = max > 0 ? window.scrollY / max : 0;
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.2, 6.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={["#080808"]} />
        <hemisphereLight args={["#aab4ff", "#080808", 0.6]} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[4, 6, 5]} intensity={3.2} color="#ffffff" />
        <directionalLight position={[-5, -3, -4]} intensity={1.6} color="#5b5bff" />
        <pointLight position={[0, 0, 4]} intensity={1.2} color="#8b8dff" />
        <SpiralSculpture spin={!prefersReducedMotion} />
        <CameraRig progressRef={progressRef} />
      </Canvas>
    </div>
  );
}
