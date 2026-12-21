"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrthographicCamera } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { DESKS, MEET_CENTER, PRAYER, QIBLA_YAW, ROOM, SEATS } from "./world";
import { useOffice } from "./store";
import type { Agent } from "./types";

type V3 = [number, number, number];
function Box({ p, s, c, r }: { p: V3; s: V3; c: string; r?: V3 }) {
  return (
    <mesh position={p} rotation={r}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} flatShading />
    </mesh>
  );
}

function Fit() {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.OrthographicCamera;
    cam.zoom = Math.max(16, Math.min(size.width / 25, size.height / 17));
    cam.lookAt(0, 0, 0);
    cam.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

function Desk({ x, z, dark }: { x: number; z: number; dark: boolean }) {
  return (
    <group position={[x, 0, z]}>
      <Box p={[0, 0.72, 0]} s={[1.1, 0.08, 2]} c={dark ? "#5a4a3a" : "#c9a678"} />
      {[-0.45, 0.45].flatMap((dx) => [-0.9, 0.9].map((dz) => <Box key={`${dx}${dz}`} p={[dx, 0.36, dz]} s={[0.08, 0.72, 0.08]} c="#3a3a3a" />))}
      <Box p={[0.25, 1.05, 0]} s={[0.06, 0.55, 0.9]} c="#1b1c1f" />
      <Box p={[0.22, 1.05, 0]} s={[0.02, 0.45, 0.8]} c="#4aa3ff" />
      <Box p={[-0.1, 0.78, 0]} s={[0.3, 0.03, 0.7]} c="#9aa0a6" />
    </group>
  );
}

function Room({ dark }: { dark: boolean }) {
  const floor = dark ? "#23252a" : "#e4dfd5";
  const wall = dark ? "#2e3036" : "#f4f1ea";
  return (
    <group>
      <Box p={[0, -0.15, 0]} s={[ROOM.w, 0.3, ROOM.d]} c={floor} />
      <Box p={[0, 1.5, -ROOM.d / 2 - 0.1]} s={[ROOM.w, 3, 0.2]} c={wall} />
      <Box p={[-ROOM.w / 2 - 0.1, 1.5, 0]} s={[0.2, 3, ROOM.d]} c={wall} />
      {/* prayer area: carpet, qibla niche, mimbar */}
      <Box p={[-5, 0.02, 0]} s={[5.4, 0.04, 9]} c="#1f7a4d" />
      <Box p={[-5, 0.045, 0]} s={[5, 0.01, 8.6]} c="#2a9561" />
      {PRAYER.map(([x, z], i) => <Box key={i} p={[x, 0.06, z]} s={[0.9, 0.02, 1.7]} c="#f2e9c9" />)}
      <Box p={[-8.85, 1.2, 0]} s={[0.1, 2.2, 2.4]} c="#14573a" />
      <Box p={[-8.3, 0.2, 3]} s={[0.9, 0.4, 1.1]} c="#8a5a2b" />
      <Box p={[-8.3, 0.55, 3]} s={[0.6, 0.3, 0.8]} c="#a06a35" />
      <Html position={[-8.4, 2.6, 0]} center style={{ pointerEvents: "none" }}><span className="office-tag qibla">QIBLA</span></Html>
      {/* meeting table */}
      <mesh position={[MEET_CENTER[0], 0.7, MEET_CENTER[1]]}>
        <cylinderGeometry args={[1.05, 1.05, 0.08, 8]} />
        <meshStandardMaterial color={dark ? "#5a4a3a" : "#c9a678"} flatShading />
      </mesh>
      <mesh position={[MEET_CENTER[0], 0.35, MEET_CENTER[1]]}>
        <cylinderGeometry args={[0.15, 0.25, 0.7, 6]} />
        <meshStandardMaterial color="#3a3a3a" flatShading />
      </mesh>
      {DESKS.map(([x, z], i) => <Desk key={i} x={x} z={z} dark={dark} />)}
      {SEATS.map(([x, z], i) => <Box key={i} p={[x - 0.1, 0.4, z]} s={[0.5, 0.08, 0.5]} c="#33363b" />)}
    </group>
  );
}

const damp = (cur: number, to: number, dt: number) => cur + (to - cur) * Math.min(1, dt * 9);
const turn = (cur: number, to: number, dt: number) => {
  let d = ((to - cur + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return cur + d * Math.min(1, dt * 8);
};

function AgentMesh({ id }: { id: string }) {
  const root = useRef<THREE.Group>(null!);
  const body = useRef<THREE.Group>(null!);
  const legL = useRef<THREE.Group>(null!);
  const legR = useRef<THREE.Group>(null!);
  const armL = useRef<THREE.Group>(null!);
  const armR = useRef<THREE.Group>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const agent = useOffice((s) => s.agents.find((a) => a.id === id)) as Agent;
  const selected = useOffice((s) => s.selected === id);
  const pose = useRef({ bx: 0, by: 0, ll: 0, lr: 0, al: 0, ar: 0, alz: 0, arz: 0 });
  const yaw = useRef(Math.PI / 2);
  const start = useRef(agent.home);

  useFrame((state, dt) => {
    const a = useOffice.getState().agents.find((x) => x.id === id);
    if (!a || !root.current) return;
    const g = root.current;
    const t = state.clock.elapsedTime;
    const dx = a.target[0] - g.position.x;
    const dz = a.target[1] - g.position.z;
    const dist = Math.hypot(dx, dz);
    const walking = dist > 0.06;
    if (walking) {
      const step = Math.min(dist, 2.8 * dt);
      g.position.x += (dx / dist) * step;
      g.position.z += (dz / dist) * step;
      yaw.current = turn(yaw.current, Math.atan2(dx, dz), dt);
    } else {
      const face =
        a.status === "praying" ? QIBLA_YAW
        : a.status === "meeting" ? Math.atan2(MEET_CENTER[0] - g.position.x, MEET_CENTER[1] - g.position.z)
        : Math.PI / 2;
      yaw.current = turn(yaw.current, face, dt);
    }
    g.rotation.y = yaw.current;

    const p = pose.current;
    let to = { bx: 0, by: 0, ll: 0, lr: 0, al: 0, ar: 0, alz: 0, arz: 0 };
    if (walking) {
      const sw = Math.sin(t * 9) * 0.7;
      to = { bx: 0.05, by: 0, ll: sw, lr: -sw, al: -sw * 0.8, ar: sw * 0.8, alz: 0, arz: 0 };
    } else if (a.status === "praying") {
      const phase = ((t * 0.17) % 1) * 6;
      if (phase < 2) to = { bx: 0, by: 0, ll: 0, lr: 0, al: -1.0, ar: -1.0, alz: 0.5, arz: -0.5 };
      else if (phase < 3) to = { bx: 1.4, by: 0, ll: 0, lr: 0, al: -0.1, ar: -0.1, alz: 0, arz: 0 };
      else if (phase < 4) to = { bx: 0, by: 0, ll: 0, lr: 0, al: -1.0, ar: -1.0, alz: 0.5, arz: -0.5 };
      else to = { bx: 1.65, by: -0.3, ll: -0.6, lr: -0.6, al: -1.6, ar: -1.6, alz: 0, arz: 0 };
    } else if (a.status === "working") {
      const k = Math.sin(t * 14) * 0.12;
      to = { bx: 0.08, by: -0.12, ll: -1.45, lr: -1.45, al: -1.25 + k, ar: -1.25 - k, alz: 0, arz: 0 };
    } else if (a.status === "meeting") {
      const k = Math.sin(t * 3) * 0.4;
      to = { bx: 0, by: 0, ll: 0, lr: 0, al: -0.9 + k, ar: -0.2, alz: 0, arz: 0 };
    } else {
      const k = Math.sin(t * 1.6) * 0.04;
      to = { bx: k, by: 0, ll: 0, lr: 0, al: 0, ar: 0, alz: 0, arz: 0 };
    }
    (Object.keys(to) as (keyof typeof to)[]).forEach((key) => (p[key] = damp(p[key], to[key], dt)));
    body.current.rotation.x = p.bx;
    body.current.position.y = 0.5 + p.by;
    legL.current.rotation.x = p.ll;
    legR.current.rotation.x = p.lr;
    armL.current.rotation.x = p.al;
    armR.current.rotation.x = p.ar;
    armL.current.rotation.z = p.alz;
    armR.current.rotation.z = p.arz;
    if (ring.current) ring.current.rotation.z = t;
  });

  const ringColor = { idle: "#9aa0a6", working: "#2ecc71", meeting: "#4aa3ff", praying: "#f5c542" }[agent.status];
  const skin = "#f0c9a4";
  return (
    <group
      ref={root}
      position={[start.current[0], 0, start.current[1]]}
      onClick={(e) => {
        e.stopPropagation();
        useOffice.getState().select(id);
      }}
    >
      <mesh ref={ring} rotation-x={-Math.PI / 2} position-y={0.03}>
        <ringGeometry args={[selected ? 0.5 : 0.38, selected ? 0.6 : 0.46, 6]} />
        <meshBasicMaterial color={ringColor} side={THREE.DoubleSide} />
      </mesh>
      <group ref={legL} position={[-0.1, 0.5, 0]}><Box p={[0, -0.25, 0]} s={[0.15, 0.5, 0.17]} c="#2d3340" /></group>
      <group ref={legR} position={[0.1, 0.5, 0]}><Box p={[0, -0.25, 0]} s={[0.15, 0.5, 0.17]} c="#2d3340" /></group>
      <group ref={body} position={[0, 0.5, 0]}>
        <Box p={[0, 0.27, 0]} s={[0.46, 0.54, 0.27]} c={agent.color} />
        <mesh position={[0, 0.72, 0]}>
          <icosahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial color={skin} flatShading />
        </mesh>
        <Box p={[0, 0.8, -0.02]} s={[0.36, 0.16, 0.34]} c="#2b2118" />
        <group ref={armL} position={[-0.3, 0.5, 0]}><Box p={[0, -0.2, 0]} s={[0.11, 0.42, 0.12]} c={agent.color} /></group>
        <group ref={armR} position={[0.3, 0.5, 0]}><Box p={[0, -0.2, 0]} s={[0.11, 0.42, 0.12]} c={agent.color} /></group>
      </group>
      <Html position={[0, 1.95, 0]} center style={{ pointerEvents: "none" }} zIndexRange={[20, 0]}>
        <div className="office-tag">
          {agent.say && <span className="office-say">{agent.say}</span>}
          <b>{agent.name}</b> · {agent.role}
        </div>
      </Html>
    </group>
  );
}

export default function OfficeScene({ dark }: { dark: boolean }) {
  const ids = useOffice((s) => s.agents.map((a) => a.id).join(","));
  return (
    <Canvas dpr={[1, 2]} onPointerMissed={() => useOffice.getState().select(null)}>
      <OrthographicCamera makeDefault position={[13, 13, 13]} near={-60} far={120} />
      <Fit />
      <ambientLight intensity={dark ? 0.7 : 1.0} />
      <directionalLight position={[8, 14, 6]} intensity={dark ? 1.1 : 1.5} />
      <Room dark={dark} />
      {ids.split(",").map((id) => <AgentMesh key={id} id={id} />)}
    </Canvas>
  );
}
