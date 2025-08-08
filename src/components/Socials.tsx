import React from "react";
import { LuInstagram } from "react-icons/lu";
import { RiTelegramLine } from "react-icons/ri";
import { VscGithub } from "react-icons/vsc";

export default function Socials() {
  return (
    <div className="bg-[var(--bg-70)] w-full rounded-2xl container p-2 flex flex-col gap-20 py-5">
      <div className="flex flex-row items-center justify-between px-10">
        <span className="opacity-70 px-2.5 py-0.5 gap-2 inline-flex justify-center items-center">
          <span className="w-2 h-2 me-1 bg-white/70 rounded-full"></span>
          Follow Me 🏃‍➡️
        </span>
        <div className="flex flex-row items-center gap-4 ">
          <a
            href="https://instagram.com/uixreza"
            className="[&>*]:opacity-70 [&>*]:cursor-pointer [&>*]:w-5 [&>*]:h-5 [&>*]:bg-[var(--bg-100)] [&>*]:rounded-full [&>*]:p-3 [&>*]:box-content">
            <LuInstagram className="hover:opacity-100" />
          </a>
          <a
            href="https://t.me/uixreza"
            className="[&>*]:opacity-70 [&>*]:cursor-pointer [&>*]:w-5 [&>*]:h-5 [&>*]:bg-[var(--bg-100)] [&>*]:rounded-full [&>*]:p-3 [&>*]:box-content">
            <RiTelegramLine className="hover:opacity-100" />
          </a>
          <a
            href="https://github.com/uixreza"
            className="[&>*]:opacity-70 [&>*]:cursor-pointer [&>*]:w-5 [&>*]:h-5 [&>*]:bg-[var(--bg-100)] [&>*]:rounded-full [&>*]:p-3 [&>*]:box-content">
            <VscGithub className="hover:opacity-100" />
          </a>
        </div>
      </div>
    </div>
  );
}
