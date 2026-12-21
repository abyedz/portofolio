"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls, OrthographicCamera } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { memo, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useOffice } from "./store";
import { DEPTS, ELEV, FH, FLOORS, MEET_CENTER, PER_FLOOR, QIBLA_YAW, ROOM, TOTAL, deskPos, prayerSlot, seatPos } from "./world";

const GOLD = "#c9a24a";
const MARBLE = "#2a2d38";
const GLASS = "#1d2638";

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 14);
const ICO = new THREE.IcosahedronGeometry(1, 0);
const mats = new Map<string, THREE.Material>();
const std = (color: string, opts: { opacity?: number; emissive?: string; ei?: number } = {}) => {
  const key = `${color}|${opts.opacity ?? 1}|${opts.emissive ?? ""}|${opts.ei ?? 0}`;
  let m = mats.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color, flatShading: true, roughness: 0.55, metalness: color === GOLD ? 0.7 : 0.1,
      transparent: opts.opacity !== undefined && opts.opacity < 1, opacity: opts.opacity ?? 1,
      depthWrite: opts.opacity === undefined || opts.opacity >= 1,
      emissive: opts.emissive ?? "#000000", emissiveIntensity: opts.ei ?? 0,
    });
    mats.set(key, m);
  }
  return m;
};
const glow = (r: number, g: number, b: number) => {
  const key = `glow${r},${g},${b}`;
  let m = mats.get(key);
  if (!m) {
    m = new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), toneMapped: false });
    mats.set(key, m);
  }
  return m;
};

type V3 = [number, number, number];
function B({ p, s, c, o, m, r }: { p: V3; s: V3; c?: string; o?: number; m?: THREE.Material; r?: V3 }) {
  return <mesh geometry={BOX} material={m ?? std(c ?? "#888", { opacity: o })} position={p} scale={s} rotation={r} />;
}
const WARM = () => glow(1.9, 1.45, 0.85);

function Rig() {
  const { camera, size } = useThree();
  const controls = useThree((s) => s.controls) as unknown as { target: THREE.Vector3; update: () => void } | null;
  const anim = useRef(1.6);
  const focus = useOffice((s) => s.focus);
  const base = Math.max(10, Math.min(size.width / 27, size.height / 34));
  useEffect(() => { anim.current = 1.6; }, [focus, base]);
  useFrame((_, dt) => {
    if (!controls || anim.current <= 0) return;
    anim.current -= dt;
    const cam = camera as THREE.OrthographicCamera;
    const ty = focus === null ? (FLOORS * FH) / 2 - 0.5 : focus * FH + 1.6;
    const target = new THREE.Vector3(0, ty, 0);
    const k = Math.min(1, dt * 4.5);
    controls.target.lerp(target, k);
    cam.position.lerp(target.clone().add(new THREE.Vector3(15, 15, 15)), k);
    cam.zoom += ((focus === null ? base : base * 1.7) - cam.zoom) * k;
    cam.updateProjectionMatrix();
    controls.update();
  });
  return null;
}

const Desk = memo(function Desk({ k, y }: { k: number; y: number }) {
  const [x, z] = deskPos(k);
  const [sx, sz] = seatPos(k);
  return (
    <group>
      <group position={[x, y, z]}>
        <B p={[0, 0.76, 0]} s={[1.6, 0.06, 0.85]} c="#4a4e5c" />
        <B p={[0, 0.78, 0]} s={[1.6, 0.012, 0.85]} c={GOLD} o={0.95} />
        <B p={[-0.72, 0.38, 0]} s={[0.05, 0.76, 0.8]} c="#101114" />
        <B p={[0.72, 0.38, 0]} s={[0.05, 0.76, 0.8]} c="#101114" />
        <B p={[0, 1.08, 0.22]} s={[0.74, 0.44, 0.04]} c="#0c0d10" />
        <B p={[0, 1.08, 0.2]} s={[0.66, 0.36, 0.01]} m={glow(0.5, 1.3, 2.4)} />
      </group>
      <B p={[sx, y + 0.45, sz - 0.05]} s={[0.5, 0.08, 0.5]} c="#343744" />
      <B p={[sx, y + 0.78, sz - 0.3]} s={[0.5, 0.58, 0.06]} c="#343744" />
    </group>
  );
});

function Plant({ p }: { p: V3 }) {
  return (
    <group position={p}>
      <mesh geometry={CYL} material={std("#2a2b31")} position={[0, 0.25, 0]} scale={[0.5, 0.5, 0.5]} />
      <mesh geometry={ICO} material={std("#2e7d52")} position={[0, 0.85, 0]} scale={[0.45, 0.55, 0.45]} />
    </group>
  );
}

function Floor({ f, shown }: { f: number; shown: boolean }) {
  const y = f * FH;
  const work = f > 0;
  const hw = ROOM.w / 2;
  const hd = ROOM.d / 2;
  const mull = [-6, -3, 0, 3, 6];
  return (
    <group>
      {/* slab: solid on the ground, tinted glass-marble above so lower floors stay visible */}
      <B p={[0, y - 0.11, 0]} s={[ROOM.w + 0.5, 0.22, ROOM.d + 0.5]} c={MARBLE} o={f === 0 ? 1 : 0.22} />
      <B p={[0, y - 0.02, hd + 0.25]} s={[ROOM.w + 0.5, 0.05, 0.06]} m={WARM()} />
      <B p={[hw + 0.25, y - 0.02, 0]} s={[0.06, 0.05, ROOM.d + 0.5]} m={WARM()} />
      {/* glass walls with gold mullions */}
      <B p={[0, y + FH / 2 - 0.1, -hd - 0.1]} s={[ROOM.w + 0.4, FH - 0.2, 0.12]} c={GLASS} o={0.32} />
      <B p={[-hw - 0.1, y + FH / 2 - 0.1, 0]} s={[0.12, FH - 0.2, ROOM.d]} c={GLASS} o={0.32} />
      {mull.map((x) => <B key={`mx${x}`} p={[x * 1.4, y + FH / 2 - 0.1, -hd - 0.1]} s={[0.07, FH - 0.2, 0.16]} c={GOLD} />)}
      {[-4.5, -1.5, 1.5, 4.5].map((z) => <B key={`mz${z}`} p={[-hw - 0.1, y + FH / 2 - 0.1, z * 1.4]} s={[0.16, FH - 0.2, 0.07]} c={GOLD} />)}
      {/* ceiling LED coves */}
      {[-4.5, -0.5, 4.3].map((z) => <B key={`led${z}`} p={[0, y + FH - 0.32, z]} s={[ROOM.w - 3, 0.05, 0.14]} m={WARM()} />)}
      <B p={[0, y + FH - 0.3, -hd + 0.15]} s={[ROOM.w, 0.05, 0.1]} m={glow(1.4, 1.1, 0.7)} />
      <pointLight position={[0, y + FH - 0.8, 0]} color="#ffd29a" intensity={38} distance={22} decay={2} />

      {work ? (
        <>
          <B p={[0, y + 0.012, 0]} s={[ROOM.w - 1, 0.02, ROOM.d - 1]} c="#2d303b" />
          <B p={[0, y + 0.03, 1.9]} s={[ROOM.w - 2, 0.02, 0.07]} c={GOLD} />
          {Array.from({ length: PER_FLOOR }, (_, k) => <Desk key={k} k={k} y={y} />)}
          <mesh geometry={CYL} material={std("#2b2d35")} position={[MEET_CENTER[0], y + 0.72, MEET_CENTER[1]]} scale={[2.1, 0.08, 2.1]} />
          <mesh geometry={CYL} material={std("#101114")} position={[MEET_CENTER[0], y + 0.36, MEET_CENTER[1]]} scale={[0.4, 0.72, 0.4]} />
          <mesh geometry={CYL} material={glow(0.9, 0.7, 0.4)} position={[MEET_CENTER[0], y + 0.77, MEET_CENTER[1]]} scale={[1.9, 0.01, 1.9]} />
          <Plant p={[8.3, y, 6]} />
          <Plant p={[-8.2, y, 6]} />
          <Plant p={[8.3, y, -6.2]} />
        </>
      ) : (
        <>
          {/* prayer hall: emerald carpet with gold border, cove light, mihrab, mimbar */}
          <B p={[-1.7, y + 0.02, 0]} s={[12.6, 0.04, 12.4]} c={GOLD} />
          <B p={[-1.7, y + 0.045, 0]} s={[12.2, 0.02, 12]} c="#0f5b3c" />
          {Array.from({ length: TOTAL }, (_, i) => {
            const [x, z] = prayerSlot(i);
            return <B key={i} p={[x, y + 0.07, z]} s={[0.75, 0.015, 1.0]} c="#e8dcb4" />;
          })}
          <B p={[-8.95, y + 1.3, 0]} s={[0.1, 2.6, 3]} m={glow(2.2, 1.7, 0.9)} />
          <B p={[-8.88, y + 1.3, 0]} s={[0.12, 2.3, 2.6]} c="#0c3d2a" />
          <B p={[-8.82, y + 2.7, 0]} s={[0.14, 0.12, 3.3]} c={GOLD} />
          <B p={[-8.82, y + 1.3, -1.6]} s={[0.14, 2.6, 0.12]} c={GOLD} />
          <B p={[-8.82, y + 1.3, 1.6]} s={[0.14, 2.6, 0.12]} c={GOLD} />
          <B p={[-8.2, y + 0.2, 4.4]} s={[1.1, 0.4, 1.2]} c="#8a5a2b" />
          <B p={[-8.2, y + 0.6, 4.4]} s={[0.7, 0.4, 0.9]} c="#a06a35" />
          <mesh position={[-1.7, y + FH - 0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[3.2, 0.07, 6, 40]} />
            <primitive object={glow(2.8, 2.1, 1.2)} attach="material" />
          </mesh>
          {/* reception */}
          <B p={[7, y + 0.5, 0]} s={[1.2, 1.0, 5]} c="#1d1e24" />
          <B p={[6.4, y + 0.5, 0]} s={[0.05, 0.9, 4.8]} c={GOLD} />
          <B p={[7, y + 1.03, 0]} s={[1.3, 0.06, 5.1]} c="#e6e1d6" />
          <Plant p={[8.3, y, 6]} />
          <Plant p={[8.3, y, -6.2]} />
        </>
      )}
      {shown && (
        <Html position={[-hw - 0.4, y + 1.6, 5.2]} center style={{ pointerEvents: "none" }}>
          <span className="office-floor">{f === 0 ? "G" : `L${f}`} · {DEPTS[f].name}</span>
        </Html>
      )}
    </group>
  );
}

function Building() {
  const H = FLOORS * FH;
  const focus = useOffice((s) => s.focus);
  return (
    <group>
      {/* when a floor is focused, floors above it are hidden so the interior is unobstructed */}
      {Array.from({ length: FLOORS }, (_, f) => (
        <group key={f} visible={focus === null || f <= focus}><Floor f={f} shown={focus === null || f <= focus} /></group>
      ))}
      <group visible={focus === null}>
      {/* roof slab + crown light */}
      <B p={[0, H - 0.04, 0]} s={[ROOM.w + 0.9, 0.2, ROOM.d + 0.9]} c={MARBLE} o={0.35} />
      <B p={[0, H + 0.08, ROOM.d / 2 + 0.45]} s={[ROOM.w + 0.9, 0.1, 0.08]} m={glow(2.8, 2.1, 1.2)} />
      <B p={[ROOM.w / 2 + 0.45, H + 0.08, 0]} s={[0.08, 0.1, ROOM.d + 0.9]} m={glow(2.8, 2.1, 1.2)} />
      {focus === null && (
        <Html position={[0, H + 1.1, -ROOM.d / 2]} center style={{ pointerEvents: "none" }}>
          <span className="office-crown">ABID YASIR · AGENTIC TOWER</span>
        </Html>
      )}
      </group>
      {/* glass lift shaft with gold frame */}
      <B p={[ELEV[0], H / 2, -6.1]} s={[1.5, H, 1.5]} c="#7fd3ff" o={0.1} />
      {[-0.75, 0.75].flatMap((dx) => [-0.75, 0.75].map((dz) => <B key={`${dx}${dz}`} p={[ELEV[0] + dx, H / 2, -6.1 + dz]} s={[0.07, H, 0.07]} c={GOLD} />))}
      {/* podium glow */}
      <B p={[0, -0.4, 0]} s={[ROOM.w + 3, 0.5, ROOM.d + 3]} c="#0c0d11" />
      <B p={[0, -0.12, ROOM.d / 2 + 1.5]} s={[ROOM.w + 3, 0.04, 0.05]} m={glow(1.8, 1.3, 0.7)} />
    </group>
  );
}

const damp = (cur: number, to: number, dt: number) => cur + (to - cur) * Math.min(1, dt * 9);
const turn = (cur: number, to: number, dt: number) => {
  let d = ((to - cur + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return cur + d * Math.min(1, dt * 8);
};
const STATUS_GLOW: Record<string, [number, number, number]> = {
  idle: [0.7, 0.7, 0.7], working: [0.4, 2.2, 0.9], meeting: [0.5, 1.2, 2.6], praying: [2.6, 1.9, 0.5],
};
type Pose = { bx: number; by: number; ll: number; lr: number; al: number; ar: number; alz: number; arz: number };
const ZERO: Pose = { bx: 0, by: 0, ll: 0, lr: 0, al: 0, ar: 0, alz: 0, arz: 0 };

const AgentMesh = memo(function AgentMesh({ id }: { id: string }) {
  const root = useRef<THREE.Group>(null!);
  const body = useRef<THREE.Group>(null!);
  const legL = useRef<THREE.Group>(null!);
  const legR = useRef<THREE.Group>(null!);
  const armL = useRef<THREE.Group>(null!);
  const armR = useRef<THREE.Group>(null!);
  const lamp = useRef<THREE.Mesh>(null!);
  const agent = useOffice((s) => s.agents[Number(id.slice(1))]);
  const showTag = useOffice((s) => s.selected === id);
  const focus = useOffice((s) => s.focus);
  const pose = useRef<Pose>({ ...ZERO });
  const yaw = useRef(0);
  const route = useRef<V3[]>([]);
  const lastTv = useRef(-1);
  const lastStatus = useRef("");
  const shirt = useMemo(() => std(agent.color), [agent.color]);
  const start = useRef<V3>([agent.home[0], agent.floor * FH, agent.home[1]]);

  useFrame((state, dt) => {
    const a = useOffice.getState().agents[Number(id.slice(1))];
    const g = root.current;
    if (!g) return;
    if (a.tv !== lastTv.current) {
      lastTv.current = a.tv;
      const cur = Math.round(g.position.y / FH);
      const r: V3[] = [];
      if (cur !== a.tfloor) {
        r.push([ELEV[0], cur * FH, ELEV[1]], [ELEV[0], a.tfloor * FH, ELEV[1]]);
      }
      r.push([a.target[0], a.tfloor * FH, a.target[1]]);
      route.current = r;
    }
    const t = state.clock.elapsedTime;
    let walking = false;
    const w = route.current[0];
    if (w) {
      const dx = w[0] - g.position.x;
      const dz = w[2] - g.position.z;
      const dh = Math.hypot(dx, dz);
      const dv = w[1] - g.position.y;
      if (dh > 0.06) {
        const step = Math.min(dh, 4.2 * dt);
        g.position.x += (dx / dh) * step;
        g.position.z += (dz / dh) * step;
        yaw.current = turn(yaw.current, Math.atan2(dx, dz), dt);
        walking = true;
      } else if (Math.abs(dv) > 0.05) {
        g.position.y += Math.sign(dv) * Math.min(Math.abs(dv), 6 * dt);
      } else {
        route.current.shift();
      }
    }
    if (!walking) {
      const face =
        a.status === "praying" ? QIBLA_YAW
        : a.status === "meeting" ? Math.atan2(MEET_CENTER[0] - g.position.x, MEET_CENTER[1] - g.position.z)
        : 0;
      yaw.current = turn(yaw.current, face, dt);
    }
    g.rotation.y = yaw.current;
    const fc = useOffice.getState().focus;
    g.visible = fc === null || Math.round(g.position.y / FH) <= fc;

    const atRest = !walking && route.current.length === 0;
    let to = ZERO;
    if (walking) {
      const sw = Math.sin(t * 10 + a.slot) * 0.7;
      to = { ...ZERO, bx: 0.05, ll: sw, lr: -sw, al: -sw * 0.8, ar: sw * 0.8 };
    } else if (!atRest) {
      to = ZERO;
    } else if (a.status === "praying") {
      const phase = ((t * 0.17 + a.slot * 0.003) % 1) * 6;
      if (phase < 2) to = { ...ZERO, al: -1.0, ar: -1.0, alz: 0.5, arz: -0.5 };
      else if (phase < 3) to = { ...ZERO, bx: 1.4, al: -0.1, ar: -0.1 };
      else if (phase < 4) to = { ...ZERO, al: -1.0, ar: -1.0, alz: 0.5, arz: -0.5 };
      else to = { bx: 1.65, by: -0.3, ll: -0.6, lr: -0.6, al: -1.6, ar: -1.6, alz: 0, arz: 0 };
    } else if (a.status === "working") {
      const k = Math.sin(t * 14 + a.slot) * 0.12;
      to = { ...ZERO, bx: 0.08, by: -0.12, ll: -1.45, lr: -1.45, al: -1.25 + k, ar: -1.25 - k };
    } else if (a.status === "meeting") {
      to = { ...ZERO, al: -0.9 + Math.sin(t * 3 + a.slot) * 0.4, ar: -0.2 };
    } else {
      to = { ...ZERO, bx: Math.sin(t * 1.6 + a.slot) * 0.04 };
    }
    const p = pose.current;
    (Object.keys(to) as (keyof Pose)[]).forEach((key) => (p[key] = damp(p[key], to[key], dt)));
    body.current.rotation.x = p.bx;
    body.current.position.y = 0.5 + p.by;
    legL.current.rotation.x = p.ll;
    legR.current.rotation.x = p.lr;
    armL.current.rotation.x = p.al;
    armR.current.rotation.x = p.ar;
    armL.current.rotation.z = p.alz;
    armR.current.rotation.z = p.arz;
    if (lastStatus.current !== a.status) {
      lastStatus.current = a.status;
      lamp.current.material = glow(...STATUS_GLOW[a.status]);
    }
  });

  return (
    <group
      ref={root}
      position={start.current}
      onClick={(e) => {
        e.stopPropagation();
        useOffice.getState().select(id);
      }}
    >
      <group ref={legL} position={[-0.1, 0.5, 0]}><B p={[0, -0.25, 0]} s={[0.15, 0.5, 0.17]} c="#222633" /></group>
      <group ref={legR} position={[0.1, 0.5, 0]}><B p={[0, -0.25, 0]} s={[0.15, 0.5, 0.17]} c="#222633" /></group>
      <group ref={body} position={[0, 0.5, 0]}>
        <B p={[0, 0.27, 0]} s={[0.46, 0.54, 0.27]} m={shirt} />
        <mesh geometry={ICO} material={std("#f0c9a4")} position={[0, 0.72, 0]} scale={0.18} />
        <B p={[0, 0.8, -0.02]} s={[0.36, 0.14, 0.34]} c="#241a12" />
        <group ref={armL} position={[-0.3, 0.5, 0]}><B p={[0, -0.2, 0]} s={[0.11, 0.42, 0.12]} m={shirt} /></group>
        <group ref={armR} position={[0.3, 0.5, 0]}><B p={[0, -0.2, 0]} s={[0.11, 0.42, 0.12]} m={shirt} /></group>
      </group>
      <mesh ref={lamp} geometry={ICO} material={glow(0.7, 0.7, 0.7)} position={[0, 1.55, 0]} scale={0.07} />
      {(showTag || (agent.say && focus === agent.floor)) && (
        <Html position={[0, 1.95, 0]} center style={{ pointerEvents: "none" }} zIndexRange={[20, 0]}>
          <div className="office-tag">
            {agent.say && <span className="office-say">{agent.say}</span>}
            <b>{agent.name}</b> · {agent.role}
          </div>
        </Html>
      )}
    </group>
  );
});

export default function OfficeScene() {
  const ids = useMemo(() => Array.from({ length: TOTAL }, (_, i) => `a${i}`), []);
  return (
    <Canvas dpr={[1, 1.75]} gl={{ antialias: true }} onPointerMissed={() => useOffice.getState().select(null)}>
      <OrthographicCamera makeDefault position={[15, 15, 15]} near={-120} far={240} zoom={14} />
      <OrbitControls makeDefault enableRotate={false} zoomSpeed={0.7} minZoom={8} maxZoom={90} screenSpacePanning />
      <Rig />
      <ambientLight intensity={0.55} color="#aab6ff" />
      <hemisphereLight args={["#b9c6ff", "#3a2c1c", 0.5]} />
      <directionalLight position={[10, 24, 8]} intensity={0.6} color="#ffe9c9" />
      <Building />
      {ids.map((id) => <AgentMesh key={id} id={id} />)}
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.55} luminanceThreshold={1.0} luminanceSmoothing={0.2} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}
