"use client";
/* eslint-disable */
import React from "react";
import { IoSunnyOutline, IoMoon } from "react-icons/io5";
import { PiWaveformLight, PiWaveformFill } from "react-icons/pi";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { HireButton } from "./UI/Buttons";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Image from "next/image";
import Link from "next/link";
import { usePlayerStore } from "@/store";
import { HiMiniBars3, HiXMark } from "react-icons/hi2";
import { GoDotFill } from "react-icons/go";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isPlaying, currentSong, play, pause, togglePlay, setVolume } =
    usePlayerStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close menu on resize (mobile -> desktop)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const playSwitchSound = () => {
    const audio = new Audio("/assets/sound/switch.mp3");
    audio.play();
  };

  // Render skeleton while mounting
  if (!mounted) {
    return (
      <div className="fixed top-4 sm:top-5 md:top-6 left-1/2 -translate-x-1/2 w-[95%] sm:w-[92%] md:w-[90%] max-w-[46.5rem] z-[9999]">
        <div className="bg-[var(--bg-70)]/80 backdrop-blur-xl rounded-2xl shadow-2xl shadow-purple-500/5 p-3 sm:p-4">
          <div className="flex flex-row items-center justify-between">
            <Skeleton circle height={40} width={40} />
            <div className="flex flex-row items-center gap-3 sm:gap-4">
              <Skeleton circle height={24} width={24} />
              <Skeleton circle height={24} width={24} />
              <Skeleton height={36} width={90} borderRadius={9999} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <header className="fixed top-6 py-3 sm:py-0  lg:top-8 left-1/2 -translate-x-1/2 w-[95%] sm:w-[92%] md:w-[90%] max-w-[46.5rem] z-[9999]">
        <div className="relative">
          {/* Main Header */}
          <div className="relative bg-[var(--bg-70)]/70 backdrop-blur-xl rounded-2xl shadow-2xl shadow-purple-500/10">
            {/* Inner gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.07] to-transparent rounded-2xl pointer-events-none" />

            <div className="relative flex items-center justify-between p-2 sm:p-3 md:p-3.5">
              {/* Logo with glow */}
              <Link href="/" className="relative group">
                <div className="absolute -inset-2 bg-purple-500/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11">
                  <Image
                    src="/assets/img/Icon.png"
                    alt="Reza's Logo"
                    fill
                    className="object-contain rounded-lg shadow-xl group-hover:scale-105 transition-transform duration-300"
                    priority
                  />
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:w-4 transition-all duration-300" />
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-1 lg:gap-2">
                {/* Theme Toggle */}
                <button
                  onClick={() => {
                    setTheme(theme === "dark" ? "light" : "dark");
                    playSwitchSound();
                  }}
                  className="relative p-2.5 rounded-xl hover:bg-purple-500/10 transition-all duration-300 group"
                  aria-label="Toggle theme">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  {theme === "dark" ? (
                    <IoMoon className="w-4 h-4 lg:w-5 lg:h-5 text-[var(--text-60)] group-hover:text-purple-400 group-hover:rotate-12 transition-all" />
                  ) : (
                    <IoSunnyOutline className="w-4 h-4 lg:w-5 lg:h-5 text-[var(--text-60)] group-hover:text-yellow-500 group-hover:rotate-90 transition-all" />
                  )}
                </button>

                {/* Music Toggle */}
                <button
                  onClick={() => play("/assets/sound/song.mp3")}
                  className={`relative p-2.5 rounded-xl hover:bg-purple-500/10 transition-all duration-300 group ${
                    isPlaying ? "text-purple-400" : ""
                  }`}
                  aria-label="Play music">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <PiWaveformLight
                    className={`w-4 h-4 lg:w-5 lg:h-5 transition-all group-hover:scale-110 ${
                      isPlaying
                        ? "text-purple-400"
                        : "text-[var(--text-60)] group-hover:text-purple-400"
                    }`}
                  />
                  {isPlaying && (
                    <>
                      <span className="absolute -top-0.5 -right-0.5 w-2 h-2">
                        <span className="absolute inset-0 bg-purple-400 rounded-full animate-ping" />
                        <span className="absolute inset-0 bg-purple-400 rounded-full" />
                      </span>
                    </>
                  )}
                </button>

                <div className="ml-2">
                  <HireButton />
                </div>
              </nav>

              {/* Mobile Menu Button */}
              <div className="flex items-center gap-1 md:hidden">
                <button
                  onClick={() => play("/assets/sound/song.mp3")}
                  className={`relative p-2.5 rounded-xl hover:bg-purple-500/10 transition-all duration-300 ${
                    isPlaying ? "text-purple-400" : ""
                  }`}
                  aria-label="Play music">
                  <PiWaveformLight
                    className={`w-5 h-5 ${
                      isPlaying ? "text-purple-400" : "text-[var(--text-60)]"
                    }`}
                  />
                  {isPlaying && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2">
                      <span className="absolute inset-0 bg-purple-400 rounded-full animate-ping" />
                      <span className="absolute inset-0 bg-purple-400 rounded-full" />
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="relative p-2.5 rounded-xl hover:bg-purple-500/10 transition-all duration-300 group"
                  aria-label="Toggle menu">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isMenuOpen ? (
                    <HiXMark className="w-5 h-5 text-[var(--text-60)] group-hover:text-purple-400 group-hover:rotate-90 transition-all" />
                  ) : (
                    <HiMiniBars3 className="w-5 h-5 text-[var(--text-60)] group-hover:text-purple-400 transition-all" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[9998] md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Menu Panel */}
          <div className="absolute -bottom-1 left-0 right-0 transform transition-transform duration-500 ease-out translate-y-0 animate-slide-up">
            {/* Gradient Orbs */}
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow" />
            <div className="absolute -bottom-10 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />

            {/* Menu Content */}
            <div className="relative bg-[var(--bg-70)]/95 backdrop-blur-xl rounded-t-3xl shadow-2xl shadow-purple-500/20 border-t border-purple-500/20">
              {/* Inner gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent rounded-t-3xl pointer-events-none" />

              <div className="relative p-6 space-y-6">
                {/* Header with indicator */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-6 bg-gradient-to-b from-purple-400 to-purple-600 rounded-full" />
                    <h3 className="text-lg font-semibold bg-gradient-to-r from-[var(--text)] to-[var(--text-60)] bg-clip-text text-transparent">
                      Menu
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 rounded-xl hover:bg-purple-500/10 transition-all duration-300 group">
                    <HiXMark className="w-5 h-5 text-[var(--text-60)] group-hover:text-purple-400 group-hover:rotate-90 transition-all" />
                  </button>
                </div>

                {/* Pull indicator */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-purple-500/30 rounded-full" />

                {/* Menu Items */}
                <div className="space-y-3">
                  {/* Theme Toggle */}
                  <button
                    onClick={() => {
                      setTheme(theme === "dark" ? "light" : "dark");
                      playSwitchSound();
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-between p-4 rounded-xl bg-[var(--bg-80)]/50 hover:bg-purple-500/10 border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300 group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        {theme === "dark" ? (
                          <IoMoon className="w-4 h-4 text-purple-400" />
                        ) : (
                          <IoSunnyOutline className="w-4 h-4 text-yellow-500" />
                        )}
                      </div>
                      <span className="text-[var(--text)] font-medium">
                        Theme
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-[var(--text-40)]">
                        {theme === "dark" ? "Dark" : "Light"}
                      </span>
                      <GoDotFill
                        className={`w-2 h-2 ${theme === "dark" ? "text-purple-400" : "text-yellow-500"}`}
                      />
                    </div>
                  </button>

                  {/* Music Toggle */}
                  <button
                    onClick={() => {
                      play("/assets/sound/song.mp3");
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-between p-4 rounded-xl bg-[var(--bg-80)]/50 hover:bg-purple-500/10 border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300 group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <PiWaveformLight
                          className={`w-4 h-4 ${isPlaying ? "text-purple-400" : "text-[var(--text-40)]"}`}
                        />
                      </div>
                      <span className="text-[var(--text)] font-medium">
                        Background Music
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {isPlaying && (
                        <>
                          <span className="text-xs text-purple-400">
                            Playing
                          </span>
                          <span className="relative w-2 h-2">
                            <span className="absolute inset-0 bg-purple-400 rounded-full animate-ping" />
                            <span className="absolute inset-0 bg-purple-400 rounded-full" />
                          </span>
                        </>
                      )}
                    </div>
                  </button>

                  {/* Custom Hire Button for Mobile */}
                  <div className="pt-2">
                    <Link href="/contact" className="block w-full">
                      <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/25">
                        Hire Me
                      </button>
                    </Link>
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-4 text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/5 border border-purple-500/10">
                    <span className="text-xs text-[var(--text-30)]">
                      © {new Date().getFullYear()}
                    </span>
                    <span className="w-1 h-1 bg-purple-400/30 rounded-full" />
                    <span className="text-xs text-purple-400">Reza Kamali</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.5s cubic-bezier(0.2, 0.9, 0.3, 1);
        }
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
