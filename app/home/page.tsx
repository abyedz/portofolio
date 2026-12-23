import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Rumah 3D · Abid Yasir",
  description: "Tur 3D interaktif rumah dua lantai 3,3 × 10,5 m.",
};

export default function HomePage() {
  return <HomeClient />;
}
