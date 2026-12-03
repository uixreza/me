import type { Metadata } from "next";
import Experience from "@/components/sections/Experience";

export const metadata: Metadata = {
  title: "Experience | Reza Kamali",
  description:
    "Professional roles, responsibilities, and technologies from Reza Kamali's development journey.",
};

export default function ExperiencePage() {
  return (
    <main className="pt-24">
      <Experience />
    </main>
  );
}
