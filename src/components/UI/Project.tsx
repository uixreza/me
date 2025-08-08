import React from "react";
import Image from "next/image";
import { IoIosArrowForward } from "react-icons/io";

type Props = {
  image: string;
  name: string;
  role: string;
  link?: string;
};

export default function Project({ image, name, role, link }: Props) {
  return (
    <li className="bg-[var(--bg-30)] border cursor-pointer hover:shadow-md border-[var(--bg-100)] transition-shadow py-3 px-5 flex flex-row items-center justify-between rounded-2xl">
      <div className="flex flex-row items-center gap-4">
        <Image
          src={image}
          width={70}
          height={70}
          alt="Hominex Company"
          className="rounded-full p-3 bg-[var(--bg-50)]"
        />
        <div className="flex flex-col gap-1">
          <span className="text-[1rem]">{name}</span>
          <span className="opacity-50">{role}</span>
        </div>
      </div>
      <IoIosArrowForward className="text-[1.3rem] opacity-70" />
    </li>
  );
}
