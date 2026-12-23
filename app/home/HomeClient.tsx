"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Input, Mode } from "./HomeScene";
import s from "./home.module.css";

const HomeScene = dynamic(() => import("./HomeScene"), { ssr: false });

const PAD = [
  { key: "w", label: "↑", area: "up", name: "Maju" },
  { key: "a", label: "←", area: "left", name: "Geser kiri" },
  { key: "s", label: "↓", area: "down", name: "Mundur" },
  { key: "d", label: "→", area: "right", name: "Geser kanan" },
];

export default function HomeClient() {
  const [mode, setMode] = useState<Mode>("intro");
  const [floor, setFloor] = useState<1 | 2>(1);
  const [ready, setReady] = useState(false);
  const [caption, setCaption] = useState("");
  const input = useRef<Input>({ keys: new Set(), scroll: 0 });

  const walk = (f: 1 | 2) => {
    setFloor(f);
    setCaption("");
    setMode("walk");
  };

  return (
    <main className={s.stage}>
      <HomeScene
        mode={mode}
        floor={floor}
        input={input}
        onReady={() => setReady(true)}
        onCaption={setCaption}
        onStart={() => setMode("tour")}
        onFloor={setFloor}
      />

      <Link href="/" className={s.back}>
        ← Beranda
      </Link>

      {mode === "intro" && (
        <div className={s.intro}>
          <h1>Rumah 3,3 × 10,5 m</h1>
          <p>Dua lantai. Scroll untuk berjalan masuk lewat pintu depan.</p>
          <button type="button" className={s.primary} disabled={!ready} onClick={() => setMode("tour")}>
            {ready ? "Masuk rumah" : "Memuat model…"}
          </button>
        </div>
      )}

      {mode === "tour" && (
        <div className={s.bottom}>
          <p className={s.caption} aria-live="polite">
            {caption} · scroll untuk maju / mundur
          </p>
          <button type="button" onClick={() => walk(floor)}>
            Keliling bebas
          </button>
        </div>
      )}

      {mode === "walk" && (
        <>
          <div className={s.bottom}>
            <p className={s.caption}>Scroll atau WASD untuk jalan, geser layar untuk menoleh.</p>
            <div className={s.row}>
              <button type="button" aria-pressed={floor === 1} onClick={() => walk(1)}>
                Lantai 1
              </button>
              <button type="button" aria-pressed={floor === 2} onClick={() => walk(2)}>
                Lantai 2
              </button>
              <button type="button" onClick={() => setMode("tour")}>
                Ulangi tur
              </button>
            </div>
          </div>
          <div className={s.pad}>
            {PAD.map((b) => (
              <button
                key={b.key}
                type="button"
                aria-label={b.name}
                style={{ gridArea: b.area }}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  input.current.keys.add(b.key);
                }}
                onPointerUp={() => input.current.keys.delete(b.key)}
                onPointerCancel={() => input.current.keys.delete(b.key)}
                onContextMenu={(e) => e.preventDefault()}
              >
                {b.label}
              </button>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
