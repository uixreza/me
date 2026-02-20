import React from "react";
import Image from "next/image";
export default function loading() {
  return (
    <div className="flex justify-center flex-col gap-3 items-center fixed top-0 left-0 w-full h-full z-20 bg-[var(--bg-100)]/50 backdrop-blur-2xl">
      <Image
        src={"/assets/img/Icon.png"}
        width={100}
        height={100}
        alt="logo"
        className="shadow-2xl"
      />
    </div>
  );
}
