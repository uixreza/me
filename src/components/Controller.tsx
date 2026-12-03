"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaPause } from "react-icons/fa";
import { HiOutlineMusicalNote } from "react-icons/hi2";
import { usePlayerStore } from "@/store";

export default function Controller() {
  const [mounted, setMounted] = useState(false);
  const { isPlaying, togglePlay } = usePlayerStore();

  useEffect(() => setMounted(true), []);

  if (!mounted || !isPlaying) return null;

  const song = {
    name: ".DNA",
    singer: "Kendrick Lamar",
    image: "/assets/img/song.jpg",
  };

  return (
    <div className="accent-green fixed bottom-5 right-5 z-[80] flex items-center gap-3 border border-[var(--border)] bg-[var(--bg-glass)] px-3 py-2 shadow-[0_0_30px_var(--accent-glow)] backdrop-blur-xl">
      <div className="relative">
        <div className="relative h-10 w-10 overflow-hidden border border-[var(--border)]">
          <Image
            src={song.image}
            alt={song.name}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>
        <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-accent-contrast">
          <HiOutlineMusicalNote className="h-3 w-3" aria-hidden="true" />
        </span>
      </div>

      <div className="mr-2 flex flex-col">
        <p className="text-sm font-semibold leading-tight">{song.name}</p>
        <p className="text-xs text-muted">{song.singer}</p>
      </div>

      <button
        type="button"
        onClick={togglePlay}
        aria-label="Pause background sound"
        className="flex h-9 w-9 items-center justify-center bg-accent text-accent-contrast transition-transform duration-300 hover:scale-105"
      >
        <FaPause className="h-3 w-3" aria-hidden="true" />
      </button>
    </div>
  );
}
