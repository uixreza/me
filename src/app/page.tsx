"use client";
import { Green } from "@/components/UI/Badges";
import Image from "next/image";
import Project from "@/components/UI/Project";
import { useEffect, useState, useRef } from "react";
import BlurText from "@/blocks/TextAnimations/BlurText/BlurText";
import { TbCircleDashedCheck } from "react-icons/tb";
import {
  HireButton,
  CopyEmailButton,
  ViewAllButton,
} from "@/components/UI/Buttons";
export default function Home() {
  const imageBoxRef = useRef<HTMLDivElement>(null);
  const [copy, setCopy] = useState(false);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = imageBoxRef.current;
    if (!box) return;

    const rect = box.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX = e.clientX - centerX;
    const offsetY = e.clientY - centerY;

    const rotateX = (-offsetY / 20).toFixed(2); // negative to lean towards
    const rotateY = (offsetX / 20).toFixed(2);

    box.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    box.style.transition = "transform 0.1s ease-out";
  };

  const handleMouseLeave = () => {
    const box = imageBoxRef.current;
    if (box) {
      box.style.transform = "rotateX(0deg) rotateY(0deg)";
      box.style.transition = "transform 0.3s ease";
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("rezakamali_@outlook.com");
      setCopy(true);
      setTimeout(() => setCopy(false), 2000); // reset after 2s
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };
  return (
    <div
      className="bg-[var(--bg-70)] backdrop-blur-3xl w-full rounded-2xl container p-2 flex flex-col gap-20 py-10"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}>
      <div className="flex flex-row items-center justify-between md:px-10 px-5">
        <span className="opacity-70 text-[10px] md:text-[15px] px-2.5 py-0.5 gap-2 inline-flex justify-center items-center">
          <span className="w-2 h-2 me-1 bg-white/70 border-2 border-black/70 rounded-full"></span>
          Full - Stack Developer 👾
        </span>
        <Green text="OPEN TO WORK" />
      </div>

      {/* info */}
      <div className="flex md:flex-row flex-col items-center md:justify-between justify-center gap-10 md:gap-0 md:px-10 px-5">
        <div className="flex flex-col items-center md:items-start justify-center gap-5">
          <BlurText
            text="I'm Reza K."
            delay={150}
            animateBy="words"
            direction="top"
            className="text-5xl font-bold"
          />
          <p className="leading-7 text-center md:text-left opacity-70">
            Web & App developer from Iran 🇮🇷. <br />
            Currently coding at Hominex company.
          </p>
          <div className="relative flex flex-row items-center justify-center gap-3">
            <HireButton />
            <CopyEmailButton handleCopy={handleCopy} />
            <TbCircleDashedCheck
              className={`${
                copy ? "opacity-100 blur-none" : "opacity-0 blur-2xl"
              } transition-all text-green-600 duration-700 ml-[-0.4rem] absolute right-[-1.5rem]`}
            />
          </div>
        </div>
        <div className="relative" ref={imageBoxRef}>
          <Image
            src={"/assets/img/me.png"}
            width={200}
            height={200}
            alt={"me"}
            className="max-w-[20rem]"
          />
          <div className="absolute top-[-1rem] left-[-1rem] shadow-2xl w-[5rem] h-[5rem] rounded-xl bg-[var(--bg-50)]/10 backdrop-blur-sm"></div>
          <div className="absolute bottom-[-1rem] right-[0] shadow-2xl w-[5rem] h-[5rem] rounded-xl bg-[var(--bg-50)]/10 backdrop-blur-sm"></div>
        </div>
      </div>

      {/* Projects */}
      <div className="bg-[var(--bg-50)] rounded-2xl py-5">
        <div className="flex flex-row items-center justify-between md:px-9 px-5">
          <span className="opacity-70 px-2.5 py-0.5 gap-2 inline-flex justify-center items-center">
            <span className="w-2 h-2 me-1 bg-white/70 border-2 border-black/70 rounded-full"></span>
            Projects
          </span>
          <ViewAllButton />
        </div>

        {/* projects demo */}
        <ul className="md:px-9 px-5 py-4 mt-4 flex flex-col gap-2">
          {[1].map((item, i) => (
            <Project
              key={i}
              image={"/assets/img/projects/Hominex.png"}
              name={"Hominex Co."}
              role={"Front End Web Developer"}
              link={""}
            />
          ))}
        </ul>
      </div>

      {/* let's work */}
      <div className="flex flex-col justify-center">
        <div className="flex flex-col justify-center items-center gap-3">
          <h1 className=" font-bold text-2xl">Let's Work Together.</h1>
          <p className="opacity-70">Creating a full functional Web & App.</p>
        </div>
      </div>
    </div>
  );
}
