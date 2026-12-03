import type { Metadata } from "next";
import About from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About | Reza Kamali",
  description:
    "The approach behind the work: meaningful digital products, clean architecture, and thoughtful full-stack development.",
};

export default function AboutPage() {
  return (
    <main className="pt-24">
      <About />
    </main>
  );
}
