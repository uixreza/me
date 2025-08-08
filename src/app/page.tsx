"use client";
import { Green } from "@/components/UI/Badges";
import Image from "next/image";
import Project from "@/components/UI/Project";
import {
  HireButton,
  CopyEmailButton,
  ViewAllButton,
} from "@/components/UI/Buttons";
export default function Home() {
  return (
    <div className="bg-[var(--bg-70)] w-full rounded-2xl container p-2 flex flex-col gap-20 py-10">
      <div className="flex flex-row items-center justify-between px-10">
        <span className="opacity-70 px-2.5 py-0.5 gap-2 inline-flex justify-center items-center">
          <span className="w-2 h-2 me-1 bg-white/70 rounded-full"></span> Full -
          Stack Developer 👾
        </span>
        <Green text="AVAILABLE FOR WORK" />
      </div>

      {/* info */}
      <div className="flex flex-row items-center justify-between px-10">
        <div className="flex flex-col gap-5">
          <h1 className="text-5xl font-bold">I'm Reza K.</h1>
          <p className="leading-7 opacity-70">
            Web & App developer from Iran 🇮🇷. <br />
            Currently coding at Hominex company.
          </p>
          <div className="flex flex-row items-center gap-3">
            <HireButton />
            <CopyEmailButton action={() => alert("alright")} />
          </div>
        </div>
        <div className="relative">
          <Image
            src={"/assets/img/me.png"}
            width={200}
            height={200}
            alt={"me"}
          />
          <div className="absolute bottom-[-1rem] right-[0] shadow-2xl w-[5rem] h-[5rem] rounded-xl bg-[var(--bg-50)]/10 backdrop-blur-sm"></div>
        </div>
      </div>

      {/* Projects */}
      <div className="bg-[var(--bg-50)] rounded-2xl py-5">
        <div className="flex flex-row items-center justify-between px-9">
          <span className="opacity-70 px-2.5 py-0.5 gap-2 inline-flex justify-center items-center">
            <span className="w-2 h-2 me-1 bg-white/70 rounded-full"></span>
            Projects
          </span>
          <ViewAllButton />
        </div>

        {/* projects demo */}
        <ul className="px-9 py-4 mt-4 flex flex-col gap-2">
          {[1, 2, 3].map((item, i) => (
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
