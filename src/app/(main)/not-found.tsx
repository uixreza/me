import React from "react";
import { BackToHome } from "@/components/UI/Buttons";

export default function notFound() {
  return (
    <div className="bg-[var(--bg-70)] w-full rounded-2xl container p-2 flex flex-col gap-20 py-10">
      <div className="flex flex-col gap-3 justify-center items-center">
        <span className="text-7xl">👀</span>
        <span className="text-4xl">Page not found.</span>
        <span className="opacity-70 mb-10">The page does not exist.</span>
        <BackToHome />
      </div>
    </div>
  );
}
