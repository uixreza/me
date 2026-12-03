"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { HiMiniBars3, HiXMark } from "react-icons/hi2";
import { IoMoon, IoSunnyOutline } from "react-icons/io5";
import { PiWaveformFill, PiWaveformLight } from "react-icons/pi";
import { navigation } from "@/data/navigation";
import { usePlayerStore } from "@/store";

export default function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { isPlaying, play, pause } = usePlayerStore();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const toggleSound = () =>
    isPlaying ? pause() : play("/assets/sound/song.mp3");

  const isActive = (href: string) => pathname === href;
  const themeLabel = mounted && theme === "light" ? "Switch to dark theme" : "Switch to light theme";

  const isLightTheme = mounted && theme === "light";
  const compactLight = isLightTheme && scrolled;
  const darkTop = !mounted || (isLightTheme && !scrolled);

  const headerClassName = [
    "fixed top-0 z-[90] transition-all duration-500",
    compactLight
      ? "inset-x-0 border-b border-[var(--border)] bg-[var(--bg)] shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
      : darkTop
        ? "header-dark inset-x-0 border-b border-transparent bg-[#070a08]"
        : `inset-x-0 border-b bg-[var(--bg)] ${
            scrolled || menuOpen ? "border-[var(--border)]" : "border-transparent"
          }`,
  ].join(" ");

  return (
    <header className={headerClassName}>
      <div className="container-shell flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="Reza — home"
          className="group inline-flex items-center transition-transform duration-300 group-hover:-translate-y-0.5"
        >
          <Image
            src="/assets/img/Icon.png"
            alt="Reza"
            width={552}
            height={552}
            priority
            className="h-9 w-9 object-contain"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-accent hover:after:scale-x-100 ${
                isActive(item.href)
                  ? "text-accent after:scale-x-100"
                  : "text-[var(--text-60)]"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <span className="hidden h-4 w-px bg-[var(--border)] xl:block" />

          <div className="accent-green hidden items-center gap-2 xl:flex">
            <span className="status-dot" aria-hidden="true" />
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-accent">
              Available for work
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-60)] transition-colors duration-300 hover:text-accent"
            >
              {mounted && theme === "light" ? (
                <IoSunnyOutline className="h-4 w-4" aria-hidden="true" />
              ) : (
                <IoMoon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={isPlaying ? "Pause background sound" : "Play background sound"}
              aria-pressed={isPlaying}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-60)] transition-colors duration-300 hover:text-accent"
            >
              {isPlaying ? (
                <PiWaveformFill className="h-4 w-4 text-accent" aria-hidden="true" />
              ) : (
                <PiWaveformLight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-colors duration-300 hover:border-accent hover:text-accent lg:hidden"
        >
          {menuOpen ? (
            <HiXMark className="h-5 w-5" aria-hidden="true" />
          ) : (
            <HiMiniBars3 className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--bg-70)] lg:hidden"
        >
          <div className="container-shell flex flex-col py-5">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`border-b border-[var(--border)] py-4 text-sm font-semibold uppercase tracking-[0.16em] transition-colors ${
                  isActive(item.href) ? "text-accent" : "text-[var(--text-60)] hover:text-accent"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="flex items-center justify-between pt-5">
              <div className="accent-green flex items-center gap-2">
                <span className="status-dot" aria-hidden="true" />
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-accent">
                  Available for work
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={themeLabel}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-60)] transition-colors hover:text-accent"
                >
                  {mounted && theme === "light" ? (
                    <IoSunnyOutline className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <IoMoon className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={isPlaying ? "Pause background sound" : "Play background sound"}
                  aria-pressed={isPlaying}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-60)] transition-colors hover:text-accent"
                >
                  {isPlaying ? (
                    <PiWaveformFill className="h-4 w-4 text-accent" aria-hidden="true" />
                  ) : (
                    <PiWaveformLight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
