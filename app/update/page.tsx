import type { Metadata } from "next";
import UpdateShell from "./UpdateShell";

export const metadata: Metadata = {
  title: "Blog & Berita · Abid Yasir",
  description: "Catatan, cerita, dan kabar terbaru dari Muhammad Abid Yasir.",
};

export default function UpdatePage() {
  return <UpdateShell />;
}
