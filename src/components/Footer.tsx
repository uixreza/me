import React from "react";

export default function Footer() {
  return (
    <div className="flex justify-center bg-[var(--bg-70)] w-full rounded-2xl container p-2 items-center flex-col gap-2 py-8">
      <span className="opacity-80 text-[15px]">
        {" "}
        &copy; <span className="font-bold">
          {new Date().getFullYear()}
        </span>{" "}
        uixreza. All rights reserved.
      </span>
      <span className="text-[13px] opacity-70">
        Developed with 🤔 By Reza Kamali
      </span>
    </div>
  );
}
