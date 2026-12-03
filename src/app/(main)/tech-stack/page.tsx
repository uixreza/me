import type { Metadata } from "next";
import TechStack from "@/components/sections/TechStack";

export const metadata: Metadata = {
  title: "Tech Stack | Reza Kamali",
  description:
    "A curated toolkit of frontend, backend, data, and development technologies used to build digital products.",
};

export default function TechStackPage() {
  return (
    <main className="pt-24">
      <TechStack />
    </main>
  );
}
