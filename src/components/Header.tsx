"use client";

import React from "react";
import { IoSunnyOutline } from "react-icons/io5";
import { PiMoonLight } from "react-icons/pi";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { HireButton } from "./UI/Buttons";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Image from "next/image";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [switchThemeIcon, setSwitchThemeIcon] = useState(theme);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setSwitchThemeIcon(switchThemeIcon === "dark" ? "light" : "dark");
  }, [theme]);
  // Render skeleton while mounting
  if (!mounted) {
    return (
      <div className=" bg-[var(--bg-70)] fixed max-w-[46.5rem] w-[96%] mx-10 top-5 z-10 rounded-xl p-3 flex flex-row items-center justify-between shadow-sm">
        <div className="flex flex-row items-center gap-4">
          <Skeleton circle height={20} width={20} />
          <Skeleton circle height={20} width={20} />
          <Skeleton circle height={20} width={20} />
          <Skeleton circle height={20} width={20} />
        </div>
        <div className="flex flex-row items-center gap-4">
          <Skeleton circle height={20} width={20} />
          <Skeleton height={32} width={90} borderRadius={8} />
        </div>
      </div>
    );
  }
  const playSwitchSound = () => {
    const audio = new Audio("/assets/sound/switch.mp3"); // put your file in /public
    audio.play();
  };
  return (
    <div className="fixed max-w-[46.5rem] w-[96%] mx-10 top-8 z-10 bg-[var(--bg-70)]/50 backdrop-blur-2xl rounded-xl p-3 flex flex-row items-center justify-between shadow-sm">
      <div>
        <Image
          src={"/assets/img/Icon.png"}
          alt="Reza's Logo"
          width={40}
          height={40}
          className="shadow-2xl border-3 border-[var(--bg-50)] rounded-lg"
        />
      </div>
      {/* <div className="flex flex-row items-center gap-4 ">
        <Link href={"/"} className="[&>*]:w-5 [&>*]:h-5 [&>*]:cursor-pointer ">
          <RiHome6Line
            className={`${pathname === "/" ? "opacity-100" : "opacity-70"}`}
          />
        </Link>
        <Link
          href={"/profile"}
          className="[&>*]:w-5 [&>*]:h-5 [&>*]:cursor-pointer ">
          <CgProfile
            className={`${
              pathname === "/profile" ? "opacity-100" : "opacity-70"
            }`}
          />
        </Link>
        <Link
          href={"/projects"}
          className="[&>*]:w-5 [&>*]:h-5 [&>*]:cursor-pointer ">
          <GoBrowser
            className={`${
              pathname === "/projects" ? "opacity-100" : "opacity-70"
            }`}
          />
        </Link>
        <Link
          href={"/course"}
          className="[&>*]:w-5 [&>*]:h-5 [&>*]:cursor-pointer ">
          <HiOutlineShoppingBag
            className={`${
              pathname === "/course" ? "opacity-100" : "opacity-70"
            }`}
          />
        </Link>
      </div> */}
      <div className="flex flex-row items-center gap-4 [&>*]:cursor-pointer">
        {switchThemeIcon === "dark" ? (
          <PiMoonLight
            className="w-5 h-5"
            onClick={() => {
              setTheme("dark");
              playSwitchSound();
            }}
          />
        ) : (
          <IoSunnyOutline
            className="w-5 h-5"
            onClick={() => {
              setTheme("light");
              playSwitchSound();
            }}
          />
        )}
        <HireButton />
      </div>
    </div>
  );
}
