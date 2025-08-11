import React from "react";
import TextType from "@/blocks/TextAnimations/TextType/TextType";
export default function Marquee() {
  return (
    <TextType
      text={[
        "Checkout my Instagram for more content.",
        "For more projects visit my Github.",
      ]}
      typingSpeed={75}
      pauseDuration={4000}
      showCursor={true}
      loop={true}
      cursorCharacter="_"
      className="fixed md:text-[15px] text-[10px] top-0 w-full h-fit py-1 z-10 bg-black text-white text-center"
    />
  );
}
