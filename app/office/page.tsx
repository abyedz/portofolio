import type { Metadata } from "next";
import OfficeClient from "./OfficeClient";

export const metadata: Metadata = {
  title: "Agentic Virtual Office · Abid Yasir",
  description: "Isometric 3D office where every character is an AI agent with its own task queue.",
};

export default function OfficePage() {
  return <OfficeClient />;
}
