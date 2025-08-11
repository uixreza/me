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
      <a className="flex flex-row items-center gap-4">
        <Image
          src={image}
          width={70}
          height={70}
          alt="Hominex Company"
          className="rounded-full p-3 bg-[var(--bg-50)] md:w-[70px] md:h-[70px] w-[50px] h-[50px]"
        />
        <div className="flex flex-col gap-1">
          <span className="text-[15px] md:text-[18px]">{name}</span>
          <span className="opacity-50 text-[10px] md:text-[15px]">{role}</span>
        </div>
      </a>
      <IoIosArrowForward className="md:text-[1.3rem] text-[1rem] opacity-70" />
    </li>
  );
}
