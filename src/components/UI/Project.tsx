import React from "react";
import Image from "next/image";
import { IoIosArrowForward } from "react-icons/io";

type Props = {
  image: string;
  name: string;
  role: string;
};

export default function Project({ image, name, role }: Props) {
  return (
    <li className="group h-full shadow  rounded-sm">
      <div className="block h-full">
        <div className="h-full bg-[var(--bg-30)]/30 backdrop-blur-sm rounded-2xl p-4 transition-all duration-300 hover:bg-[var(--bg-30)]/50 hover:translate-y-[-2px]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--bg-50)]/50 backdrop-blur-sm overflow-hidden flex-shrink-0">
              <Image
                src={image}
                width={40}
                height={40}
                unoptimized
                alt={name}
                className="w-full h-full object-cover p-1.5"
              />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium truncate">{name}</h3>
              <p className="text-xs opacity-40 truncate">{role}</p>
            </div>

            <IoIosArrowForward className="text-xs opacity-30 group-hover:opacity-60 group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>
    </li>
  );
}
