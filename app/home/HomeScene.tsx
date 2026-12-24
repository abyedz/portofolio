"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { RefObject, Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type Mode = "intro" | "tour" | "walk";
/** scroll: piksel gulir yang belum dipakai (positif = maju) */
export type Input = { keys: Set<string>; scroll: number };

type Props = {
  mode: Mode;
  floor: 1 | 2;
  input: RefObject<Input>;
  onReady: () => void;
  onCaption: (text: string) => void;
  onStart: () => void;
  onFloor: (f: 1 | 2) => void;
};

const MODEL = "/assets/home/rumah.glb";
const F2 = 3; // tinggi lantai 2 (meter)
const EYE = 1.55;
const HINGE = new THREE.Vector3(-1.55, 0, 1.4);

/* ---------- tur digerakkan scroll: titik jalur t, posisi kamera, arah pandang ---------- */
type V = [number, number, number];
const TOUR: { t: number; p: V; l: V; say?: string; lin?: boolean }[] = [ // lin: laju rata, untuk naik tangga
  { t: 0, p: [0.2, 1.7, 8.2], l: [0, 2.4, 0], say: "Tampak depan dan carport" },
  { t: 4, p: [-2.6, 1.7, 6.4], l: [-2.9, 1.8, 0], say: "Garasi dan unit sebelah" },
  { t: 8, p: [-3.3, 1.6, 3.2], l: [-3.1, 1.4, 0] },
  { t: 11, p: [-4.15, 1.55, 1.4], l: [-4.1, 1.3, -0.6] },
  { t: 14, p: [-4.1, 1.6, 0.0], l: [-2.6, 0.8, -2.3], say: "Dapur dan ruang makan" },
  { t: 17, p: [-3.7, 1.6, -0.5], l: [-2.4, 0.9, -2.6] },
  { t: 19, p: [-4.15, 1.6, -0.1], l: [-4.1, 1.4, 1.6] },
  { t: 22, p: [-3.9, 1.6, 2.4], l: [-1.0, 1.4, 2.0] },
  { t: 26, p: [-0.7, 1.6, 4.2], l: [-1, 1.4, 1] },
  { t: 28.5, p: [-1.1, 1.55, 2.3], l: [-1.05, 1.35, 0], say: "Pintu depan terbuka" },
  { t: 31, p: [-0.9, 1.6, 0.9], l: [0.4, 0.9, -1.4], say: "Ruang tamu" },
  { t: 33, p: [-0.7, 1.6, -0.12], l: [-2.6, 1.2, -0.12], say: "Pintu ke dapur" },
  { t: 36, p: [-2.05, 1.6, -0.12], l: [-3.2, 0.9, -1.6], say: "Dapur dan ruang makan" },
  { t: 39, p: [-0.7, 1.6, -0.12], l: [1.4, 1.0, -0.4], say: "Ruang tamu" },
  { t: 44, p: [-0.45, 1.6, -0.6], l: [1.4, 1.0, -0.4] },
  { t: 48, p: [-0.3, 1.6, -1.6], l: [0.7, 0.8, -3.4], say: "Ruang makan dan dapur" },
  { t: 51, p: [-0.45, 1.55, -3.6], l: [-0.46, 1.1, -5.6], say: "Pintu belakang" },
  { t: 54, p: [-0.5, 1.6, -5.3], l: [-1.1, 0.8, -6.2], say: "Teras belakang" },
  { t: 57, p: [-0.45, 1.6, -5.7], l: [1.2, 0.8, -5.8], say: "Ruang cuci" },
  { t: 60, p: [0.35, 1.6, -5.65], l: [1.3, 0.5, -6.2] },
  { t: 62, p: [-0.45, 1.6, -5.65], l: [0.3, 1.0, -5.3] },
  { t: 65, p: [-0.45, 1.6, -4.4], l: [-0.1, 1.1, -1], say: "Kembali ke dalam" },
  { t: 68, p: [0.2, 1.5, -1.78], l: [-1.4, 0.7, -1.78], say: "Powder room di bawah tangga" },
  { t: 71, p: [-0.55, 1.55, -4.3], l: [-1.2, 1.2, -3] },
  { t: 73, p: [-1.2, 1.55, -4.45], l: [-1.2, 2.4, -2.5], say: "Naik tangga" },
  { t: 76, p: [-1.2, 2.55, -3.1], l: [-1.2, 3.6, -1.5], lin: true },
  { t: 79, p: [-1.2, 3.75, -2.1], l: [-1.2, 4.6, -0.4], lin: true },
  { t: 82, p: [-1.2, 4.55, -1.05], l: [-0.9, 4.3, 0.5], lin: true },
  { t: 84, p: [-0.6, 4.55, -0.45], l: [-2.5, 4.2, -0.42], say: "Kamar kedua" },
  { t: 87, p: [-2.15, 4.55, -0.42], l: [-4, 3.7, -1.8] },
  { t: 90, p: [-2.4, 4.55, -0.3], l: [-3, 3.8, -2.6] },
  { t: 93, p: [-2.15, 4.55, -0.42], l: [-1, 4.2, -0.42] },
  { t: 95, p: [-0.6, 4.55, -0.6], l: [0.6, 3.9, 0.4], say: "Kamar tidur utama" },
  { t: 98, p: [-0.7, F2 + 1.62, -1.65], l: [0, F2 + 0.9, 0.35] },
  { t: 101.999, p: [-0.5, F2 + 1.55, -0.9], l: [0.9, F2 + 0.6, 0.2] },
  { t: 105.999, p: [0.8, F2 + 1.55, -1.45], l: [0.8, F2 + 1.0, -3.2], say: "Kamar mandi" },
  { t: 108.999, p: [0.8, F2 + 1.6, -2.35], l: [0.95, F2 + 0.6, -3.4] },
];
const DOOR_OPEN = [27.5, 30]; // rentang t saat pintu membuka
const END = TOUR[TOUR.length - 1].t;
const PX_PER_T = 110; // piksel gulir untuk satu satuan t

/* ---------- tabrakan: kotak [x0, x1, z0, z1] yang tidak boleh dimasuki ---------- */
type Box = [number, number, number, number];
const BLOCK_1: Box[] = [
  [-1.65, -1.1, -1.3, -0.87], // kabinet marmer
  [-1.65, -0.75, -4.1, -1.25], // tangga
  [-0.35, 1.5, 0.45, 1.3], // sofa
  [0.05, 0.95, -0.65, 0.2], // meja kopi
  [1.0, 1.6, -0.55, 0.05], // pouf
  [0.0, 1.45, -3.1, -1.65], // meja makan
  [-0.05, 1.65, -5, -4.35], // dapur
  [-2.1, -1.83, 3.5, 3.7], // tiang garasi
  [-2.55, -2.15, 1.65, 3.05], // meteran air
  [-4.65, -1.75, -3.0, -2.4], // meja dapur dan kulkas sebelah
  [-3.55, -2.15, -1.8, -0.4], // meja makan sebelah
  [1.0, 1.65, -6.5, -5.87], // mesin cuci
  [0.25, 0.85, -6.5, -5.97], // bak cuci
  [1.25, 1.65, -5.55, -5.2], // keranjang
  [-1.55, -0.3, -6.4, -5.9], // jemuran
];
const BLOCK_2: Box[] = [
  [-0.1, 1.65, -0.75, 0.95], // kasur
  [-1.65, -0.85, -2.0, -1.1], // lubang tangga
  [-1.65, -1.15, 0.3, 1.25], // lemari
  [1.2, 1.65, -2.8, -2.15], // wastafel
  [0.3, 0.7, -3.66, -3.15], // kloset
];
const R = 0.14;
const inside = (x: number, z: number, b: Box) => x > b[0] - R && x < b[1] + R && z > b[2] - R && z < b[3] + R;

/** kamar kedua di unit sebelah (lantai 2) */
const BLOCK_ROOM: Box[] = [
  [-4.65, -2.6, -2.3, -0.8], // kasur
  [-3.3, -2.2, 0.2, 0.75], // meja belajar
  [-3.0, -1.8, -3.05, -2.45], // lemari
];
const onStairArea = (x: number, z: number) => x > -1.46 && x < -0.9 && z > -4.25 && z < -0.95;
const stairHeight = (z: number) => THREE.MathUtils.clamp((z + 4.1) / 3.05, 0, 1) * F2;

function allowed(floor: 1 | 2, x: number, z: number) {
  if (floor === 2) {
    if (x > -2.0 && x <= -1.4 && z > -0.68 && z < -0.16) return true; // pintu kamar kedua
    if (x < -1.75) return x > -4.45 && z > -2.85 && z < 0.55 && !BLOCK_ROOM.some((b) => inside(x, z, b));
    if (BLOCK_2.some((b) => inside(x, z, b))) return false;
    if (z <= -1.85 && z > -2.25) return x > 0.55 && x < 1.05; // pintu kamar mandi
    if (z <= -2.25) return x > 0.27 && x < 1.5 && z > -3.5;
    return x > -1.45 && x < 1.45 && z < 1.15;
  }
  if (BLOCK_1.some((b) => inside(x, z, b))) return false;
  if (x > -2.0 && x <= -1.4 && z > -0.42 && z < 0.17) return true; // pintu ke dapur
  if (x < -1.75) {
    if (z >= 0.75) return x > -4.5 && z < 7.5; // garasi
    if (z > 0.25) return x > -4.3 && x < -4.0; // pintu ruang depan
    return x > -4.45 && x < -1.93 && z > -2.85; // dapur sebelah
  }
  if (z > 1.2 && z < 1.6) return x > -1.45 && x < -0.78; // hanya lewat pintu
  if (z >= 1.6) return x < 1.55 && z < 7.5;
  if (z <= -4.8 && z > -5.25) return x > -0.76 && x < -0.18; // pintu belakang
  if (z <= -5.25) {
    if (x > -0.04 && x < 0.3) return z > -5.92 && z < -5.48; // pintu ruang cuci
    return x > -0.72 && x < 1.5 && z > -6.3;
  }
  return x > -1.45 && x < 1.45;
}

function smooth(a: number, b: number, v: number) {
  const k = THREE.MathUtils.clamp((v - a) / (b - a), 0, 1);
  return k * k * (3 - 2 * k);
}

function House({ mode, floor, input, onReady, onCaption, onStart, onFloor }: Props) {
  const { scene } = useGLTF(MODEL, false, true);
  const { camera, gl, size } = useThree();
  const clock = useRef(0);
  const goal = useRef(0); // posisi jalur yang diminta scroll
  const look = useRef({ yaw: 0, pitch: 0 });
  const said = useRef("");
  const door = useRef(0);
  const climbing = useRef(false); // sedang di tangga saat jalan bebas
  const level = useRef<1 | 2>(floor);
  const byStairs = useRef(false); // lantai berubah karena naik / turun tangga, jangan dipindahkan

  const parts = useMemo(() => {
    const facade: THREE.Object3D[] = [];
    const leaf: THREE.Object3D[] = [];
    scene.traverse((o) => {
      // GLTFLoader membuang karakter "|" dari nama, jadi pakai nama asli di userData
      const name: string = o.userData.name ?? o.name;
      if (name.startsWith("Fasad|")) facade.push(o);
      if (name === "Dinding_L1|kayu_pintu") leaf.push(o);
      if (o instanceof THREE.Mesh) {
        o.castShadow = o.receiveShadow = true;
        const m = o.material as THREE.MeshPhysicalMaterial;
        // kaca transmisi menambah satu render penuh per frame; diganti tembus pandang biasa
        if (m.transmission > 0) {
          m.transmission = 0;
          m.transparent = true;
          m.opacity = Math.min(m.opacity, 0.25);
          m.depthWrite = false;
          o.castShadow = false;
        }
      }
    });
    return { facade, leaf };
  }, [scene]);

  useEffect(() => {
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.needsUpdate = true;
    onReady();
  }, [gl, onReady]);

  const setDoor = (open: number) => {
    if (Math.abs(open - door.current) < 0.001) return;
    door.current = open;
    const q = new THREE.Quaternion().setFromAxisAngle(THREE.Object3D.DEFAULT_UP, THREE.MathUtils.degToRad(100) * open);
    for (const o of parts.leaf) {
      o.quaternion.copy(q);
      o.position.copy(HINGE).sub(HINGE.clone().applyQuaternion(q));
    }
    gl.shadowMap.needsUpdate = true;
  };

  const face = (target: THREE.Vector3) => {
    camera.lookAt(target);
    const e = new THREE.Euler().setFromQuaternion(camera.quaternion, "YXZ");
    look.current = { yaw: e.y, pitch: e.x };
  };

  // pindah mode / lantai
  const prevMode = useRef<Mode>("intro");
  useEffect(() => {
    level.current = floor;
    if (byStairs.current && prevMode.current === mode) {
      byStairs.current = false;
      return;
    }
    byStairs.current = climbing.current = false;
    const entered = prevMode.current !== mode;
    prevMode.current = mode;
    if (mode === "tour" && entered) {
      clock.current = goal.current = 0;
      said.current = "";
      setDoor(0);
    }
    if (entered) input.current.scroll = 0;
    if (mode === "walk") {
      setDoor(1);
      if (floor === 2) camera.position.set(-0.3, F2 + EYE, -1.6);
      else camera.position.set(-0.6, EYE, 0.7);
      face(new THREE.Vector3(floor === 2 ? 0.1 : 0.2, camera.position.y - 0.45, floor === 2 ? 0.5 : -2));
    }
  }, [mode, floor]); // eslint-disable-line react-hooks/exhaustive-deps

  // layar tegak perlu sudut pandang lebih lebar
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = size.height > size.width ? 82 : 66;
    cam.updateProjectionMatrix();
  }, [camera, size]);

  const modeRef = useRef(mode);
  modeRef.current = mode;

  // keyboard, scroll, dan geser untuk menoleh
  useEffect(() => {
    const keys = input.current.keys;
    const alias: Record<string, string> = { arrowup: "w", arrowdown: "s", arrowleft: "a", arrowright: "d" };
    const name = (e: KeyboardEvent) => alias[e.key.toLowerCase()] ?? e.key.toLowerCase();
    const down = (e: KeyboardEvent) => {
      if (e.key.startsWith("Arrow")) e.preventDefault();
      keys.add(name(e));
    };
    const up = (e: KeyboardEvent) => keys.delete(name(e));
    const clear = () => keys.clear();
    const el = gl.domElement;
    let last: { id: number; x: number; y: number } | null = null;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      // deltaMode 1 = baris (Firefox), selain itu piksel
      input.current.scroll += e.deltaY * (e.deltaMode === 1 ? 32 : 1);
    };
    const start = (e: PointerEvent) => {
      last = { id: e.pointerId, x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!last || last.id !== e.pointerId) return;
      // saat tur, usap ke atas di layar sentuh sama dengan scroll maju
      if (modeRef.current !== "walk") {
        if (e.pointerType === "touch") input.current.scroll += (last.y - e.clientY) * 3;
        last = { id: e.pointerId, x: e.clientX, y: e.clientY };
        return;
      }
      look.current.yaw += (e.clientX - last.x) * 0.004;
      look.current.pitch = THREE.MathUtils.clamp(look.current.pitch + (e.clientY - last.y) * 0.004, -1.2, 1.2);
      last = { id: e.pointerId, x: e.clientX, y: e.clientY };
    };
    const end = () => (last = null);
    addEventListener("wheel", wheel, { passive: false });
    addEventListener("keydown", down);
    addEventListener("keyup", up);
    addEventListener("blur", clear);
    el.addEventListener("pointerdown", start);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    return () => {
      removeEventListener("wheel", wheel);
      removeEventListener("keydown", down);
      removeEventListener("keyup", up);
      removeEventListener("blur", clear);
      el.removeEventListener("pointerdown", start);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", end);
      el.removeEventListener("pointercancel", end);
    };
  }, [gl, input]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const scrolled = input.current.scroll;
    input.current.scroll = 0;
    if (mode === "intro") {
      if (scrolled > 0) onStart();
      camera.position.set(0.2, 1.7, 8.2);
      camera.lookAt(0, 2.4, 0);
    } else if (mode === "tour") {
      // panah / WASD juga menggerakkan jalur
      const keys = input.current.keys;
      const arrows = Number(keys.has("w")) - Number(keys.has("s"));
      goal.current = THREE.MathUtils.clamp(goal.current + scrolled / PX_PER_T + arrows * 4 * dt, 0, END);
      clock.current = THREE.MathUtils.damp(clock.current, goal.current, 6, dt);
      const t = clock.current;
      let i = 0;
      while (i < TOUR.length - 2 && t >= TOUR[i + 1].t) i++;
      const a = TOUR[i];
      const b = TOUR[i + 1];
      const k = b.lin ? THREE.MathUtils.clamp((t - a.t) / (b.t - a.t), 0, 1) : smooth(a.t, b.t, t);
      camera.position.fromArray(a.p).lerp(new THREE.Vector3(...b.p), k);
      face(new THREE.Vector3(...a.l).lerp(new THREE.Vector3(...b.l), k));
      const say = TOUR.slice(0, i + 1).reverse().find((s) => s.say)?.say ?? "";
      if (say !== said.current) {
        said.current = say;
        onCaption(say);
      }
      setDoor(smooth(DOOR_OPEN[0], DOOR_OPEN[1], t));
      onFloor(t > TOUR[TOUR.findIndex((s) => s.p[1] > F2) - 1].t + 0.0005 ? 2 : 1);
    } else {
      const keys = input.current.keys;
      const f = Number(keys.has("w")) - Number(keys.has("s"));
      const r = Number(keys.has("d")) - Number(keys.has("a"));
      const { yaw } = look.current;
      const p = camera.position;
      // langkah dipecah kecil supaya scroll kencang tidak menembus perabot
      const move = (ahead: number, side: number) => {
        const n = Math.max(1, Math.ceil(Math.hypot(ahead, side) / 0.05));
        for (let i = 0; i < n; i++) {
          const dx = (-Math.sin(yaw) * ahead + Math.cos(yaw) * side) / n;
          const dz = (-Math.cos(yaw) * ahead - Math.sin(yaw) * side) / n;
          const x = p.x + dx;
          const z = p.z + dz;
          // naik tangga hanya dari ujung bawah, turun hanya dari ujung atas
          if (!climbing.current && onStairArea(x, z) && (level.current === 1 ? p.z <= -4.24 : p.z >= -0.96)) {
            climbing.current = true;
          }
          if (climbing.current) {
            if (x > -1.46 && x < -0.9) p.x = x;
            p.z = z;
            if (z <= -4.25 || z >= -0.95) {
              climbing.current = false;
              const next = z >= -0.95 ? 2 : 1;
              if (next !== level.current) {
                level.current = next;
                byStairs.current = true;
                onFloor(next);
              }
            }
          } else {
            if (allowed(level.current, x, p.z)) p.x = x;
            if (allowed(level.current, p.x, z)) p.z = z;
          }
          p.y = EYE + (climbing.current ? stairHeight(p.z) : level.current === 2 ? F2 : 0);
        }
      };
      if (f || r) {
        const step = (1.6 * dt) / Math.hypot(f, r);
        move(f * step, r * step);
      }
      if (scrolled) move(THREE.MathUtils.clamp(scrolled * 0.004, -0.6, 0.6), 0);
      camera.rotation.set(look.current.pitch, look.current.yaw, 0, "YXZ");
    }
    // di lantai 2, hiasan fasad menutupi jendela kamar
    const upstairs = camera.position.y > F2 && camera.position.z < 1.4;
    for (const o of parts.facade) o.visible = !upstairs;
  });

  return <primitive object={scene} />;
}

function Lights() {
  return (
    <>
      <hemisphereLight args={["#fff3e6", "#8a7a68", 1.1]} />
      <directionalLight
        position={[-5, 8, 10]}
        intensity={2.2}
        color="#ffd8ad"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={10}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      {(
        [
          [0.45, 2.5, -0.3, 5],
          [0.45, 2.5, -3, 5],
          [0.66, 1.6, -2.35, 1.2],
          [0.1, F2 + 2.3, -0.4, 3.5],
          [0.8, F2 + 2.2, -2.8, 2],
          [-1.2, 2.1, -1.75, 0.6],
          [0.9, 2.2, -5.75, 1.8],
          [-3.2, 2.4, -1.2, 4],
          [-3.2, 5.2, -1.2, 4],
        ] as const
      ).map(([x, y, z, i]) => (
        <pointLight key={`${x}${y}${z}`} position={[x, y, z]} intensity={i} distance={6} color="#ffc489" />
      ))}
    </>
  );
}

export default function HomeScene(props: Props) {
  return (
    <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0.2, 1.7, 8.2], fov: 66, near: 0.05, far: 120 }}>
      <color attach="background" args={["#aecbea"]} />
      <Lights />
      <Suspense fallback={null}>
        <House {...props} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MODEL, false, true);
