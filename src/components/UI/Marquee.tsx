import React from "react";
import TextType from "@/blocks/TextAnimations/TextType/TextType";
import { Marqs } from "../../../public/dt";
export default function Marquee() {
  return (
    <TextType
      text={Marqs}
      typingSpeed={75}
      pauseDuration={4000}
      showCursor={true}
      loop={true}
      cursorCharacter="_"
      className="fixed md:text-[15px] text-[10px] top-0 w-full h-fit py-1 z-50 bg-black text-white text-center"
    />
  );
}
