"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePlayerStore } from "@/store";
import { FaPlay, FaPause } from "react-icons/fa";
import { HiOutlineMusicalNote } from "react-icons/hi2";

export default function Controller() {
  const [mounted, setMounted] = useState(false);
  const { isPlaying, togglePlay } = usePlayerStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const song = {
    name: ".DNA",
    singer: "Kendrick Lamar",
    image: "/assets/img/song.jpg",
  };

  return (
    <div
      className={`fixed ${
        isPlaying ? "bottom-5" : "bottom-[-100px]"
      } right-5 z-50 transition-all duration-500 ease-in-out`}>
      <div className="relative group">
        {/* Animated background glow */}
        <div
          className={`absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 ${isPlaying ? "opacity-40" : ""}`}></div>

        {/* Main container */}
        <div className="relative flex items-center gap-3 bg-[var(--bg-70)]/80 backdrop-blur-2xl shadow-2xl rounded-2xl px-3 py-2 transition-all duration-300 hover:scale-105">
          {/* Album art with pulse animation when playing */}
          <div className="relative">
            <div
              className={`w-12 h-12 relative overflow-hidden rounded-xl border-2 border-white/10 shadow-lg ${isPlaying ? "animate-pulse" : ""}`}>
              <Image
                src={song.image}
                alt={song.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="48px"
              />
            </div>
            {/* Small music note icon that appears on hover */}
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-purple-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <HiOutlineMusicalNote className="w-3 h-3 text-white" />
            </div>
          </div>

          {/* Song info */}
          <div className="flex flex-col mr-2">
            <p className="font-semibold text-sm leading-tight">{song.name}</p>
            <p className="text-xs opacity-50">{song.singer}</p>
          </div>

          {/* Play / Pause button */}
          <button
            onClick={togglePlay}
            className={`w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl 
                       transition-all duration-300 hover:scale-110 active:scale-95
                       ${
                         isPlaying
                           ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30"
                           : "bg-[var(--bg-50)]/50 backdrop-blur-sm text-[var(--foreground)] hover:bg-[var(--bg-50)]/70"
                       }`}>
            {isPlaying ? (
              <FaPause className="w-3 h-3" />
            ) : (
              <FaPlay className="w-3 h-3 ml-0.5" />
            )}
          </button>
        </div>

        {/* Small now playing indicator */}
        {isPlaying && (
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
            <span className="w-1 h-1 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-1 h-1 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-1 h-1 bg-purple-400 rounded-full animate-bounce"></span>
          </div>
        )}
      </div>
    </div>
  );
}
