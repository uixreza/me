import React from "react";
import { LuInstagram } from "react-icons/lu";
import { RiTelegramLine } from "react-icons/ri";
import { VscGithub } from "react-icons/vsc";
import { socials } from "../../public/dt";
export default function Socials() {
  return (
    <div className="bg-[var(--bg-70)] w-full rounded-2xl container p-2 flex flex-col gap-20 py-5">
      <div className="flex flex-row items-center justify-between md:px-10 px-5">
        <span className="group relative px-3 py-1.5 text-sm font-medium  transition-all duration-300">
          <span className="absolute inset-0  bg-[var(--bg-50)] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></span>
          <span className="relative flex items-center gap-2">
            <span className="w-2 h-2 bg-gradient-to-r from-pink-500 text-[var(--text)] to-orange-500 rounded-full animate-pulse"></span>
            Follow Me
            <span className="text-lg animate-bounce">🏃</span>
          </span>
        </span>
        <div className="flex flex-row items-center md:gap-4 gap-2 ">
          <a
            href={socials.instagram}
            className="[&>*]:opacity-70 [&>*]:cursor-pointer [&>*]:w-5 [&>*]:h-5 [&>*]:bg-[var(--bg-100)] [&>*]:rounded-lg  [&>*]:box-content">
            <LuInstagram className="hover:opacity-100 md:p-3 p-2 transition-all duration-300 hover:scale-110 hover:rotate-6 hover:shadow-lg hover:shadow-pink-500/20" />
          </a>
          <a
            href={socials.telegram}
            className="[&>*]:opacity-70 [&>*]:cursor-pointer [&>*]:w-5 [&>*]:h-5 [&>*]:bg-[var(--bg-100)] [&>*]:rounded-lg  [&>*]:box-content">
            <RiTelegramLine className="hover:opacity-100 md:p-3 p-2 transition-all duration-300 hover:scale-110 hover:-rotate-6 hover:shadow-lg hover:shadow-blue-500/20" />
          </a>
          <a
            href={socials.github}
            className="[&>*]:opacity-70 [&>*]:cursor-pointer [&>*]:w-5 [&>*]:h-5 [&>*]:bg-[var(--bg-100)] [&>*]:rounded-lg  [&>*]:box-content">
            <VscGithub className="hover:opacity-100 md:p-3 p-2 transition-all duration-300 hover:scale-110 hover:translate-y-[-2px] hover:shadow-lg hover:shadow-gray-500/20" />
          </a>
        </div>
      </div>
    </div>
  );
}
