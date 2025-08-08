import React from "react";

export default function loading() {
  return (
    <div className="flex justify-center items-center fixed top-0 left-0 w-full h-full z-20 bg-[var(--bg-100)]">
      <span className="loading loading-ring loading-xl"></span>
    </div>
  );
}
