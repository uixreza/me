"use client";
/* eslint-disable */

import Image from "next/image";
import Project from "@/components/UI/Project";
import { useState, useRef, useEffect } from "react";
import BlurText from "@/blocks/TextAnimations/BlurText/BlurText";
import {
  TbCircleDashedCheck,
  TbArrowNarrowRight,
  TbBrandGithub,
  TbBrandLinkedin,
  TbBrandTwitter,
} from "react-icons/tb";
import {
  HiOutlineSparkles,
  HiOutlineCode,
  HiOutlineDeviceMobile,
  HiOutlineCube,
} from "react-icons/hi";
import { contributions, email } from "../../../public/dt";
import {
  HireButton,
  CopyEmailButton,
  ViewAllButton,
} from "@/components/UI/Buttons";
import { useTheme } from "next-themes";
import Link from "next/link";
import { MdOutlineDownloading } from "react-icons/md";
import toast from "react-hot-toast";

export default function Home() {
  const imageBoxRef = useRef<HTMLDivElement>(null);
  const [copy, setCopy] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  useEffect(() => setMounted(true), []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = imageBoxRef.current;
    if (!box) return;

    const rect = box.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX = e.clientX - centerX;
    const offsetY = e.clientY - centerY;

    const rotateX = (-offsetY / 20).toFixed(2);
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
      await navigator.clipboard.writeText(email);
      setCopy(true);
      setTimeout(() => setCopy(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  const skills = [
    {
      icon: <HiOutlineCode />,
      name: "Web Development",
      desc: "React, Next.js, Nest.js",
    },
    {
      icon: <HiOutlineDeviceMobile />,
      name: "App Development",
      desc: "React Native, Flutter",
    },
    {
      icon: <HiOutlineCube />,
      name: "Full-Stack",
      desc: "End-to-end solutions",
    },
  ];

  return (
    <div
      className="bg-[var(--bg-70)] backdrop-blur-3xl w-full rounded-2xl container p-2 flex flex-col gap-20 py-10 relative overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}>
      {/* Status Bar */}
      <div className="flex flex-row items-center justify-between md:px-10 px-5 relative z-10">
        <span className="opacity-70 text-[10px] md:text-[15px] px-3 py-1.5 gap-2 inline-flex justify-center items-center bg-[var(--bg-50)]/30 backdrop-blur-sm rounded-full">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          Full-Stack Developer
        </span>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--bg-50)]/50 shadow rounded-full">
          <HiOutlineSparkles className="w-4 h-4 opacity-70" />
          <span className="text-xs opacity-70">Available for work</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex md:flex-row flex-col items-center md:justify-between justify-center gap-10 md:gap-0 md:px-10 px-5 relative z-10">
        <div className="flex flex-col items-center md:items-start justify-center gap-6 max-w-xl">
          <BlurText
            text="I'm Reza K."
            delay={150}
            animateBy="words"
            direction="top"
            className="text-5xl md:text-6xl font-bold"
          />

          <p className="leading-7 text-center md:text-left opacity-70 text-lg min-md:text-wrap z-[20] pr-7">
            Web & App developer from Iran 🇮🇷 crafting digital experiences that
            combine{" "}
            <span className="text-[var(--foreground)] font-semibold">
              beautiful design
            </span>{" "}
            with{" "}
            <span className="text-[var(--foreground)] font-semibold">
              powerful functionality
            </span>
            .
          </p>

          <div className="relative flex flex-row items-center justify-center gap-4 mt-2">
            <HireButton />
            <CopyEmailButton handleCopy={handleCopy} />
            <TbCircleDashedCheck
              className={`${
                copy ? "opacity-100 blur-none" : "opacity-0 blur-2xl"
              } transition-all text-green-500 duration-700 ml-[-0.4rem] absolute right-[-1.5rem]`}
            />
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 mt-4">
            {[TbBrandGithub, TbBrandLinkedin, TbBrandTwitter].map((Icon, i) => (
              <button
                key={i}
                className="p-2.5 bg-[var(--bg-50)]/50 shadow hover:bg-[var(--bg-50)]/50 backdrop-blur-sm rounded-xl transition-all hover:scale-110">
                <Icon className="w-5 h-5 opacity-70" />
              </button>
            ))}
          </div>
        </div>

        {/* Image Section */}
        <div className="relative group" ref={imageBoxRef}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl -z-10 opacity-50 group-hover:opacity-70 transition-opacity"></div>

          <Image
            src={"/assets/img/me.png"}
            width={500}
            height={500}
            alt={"me"}
            unoptimized
            className="max-w-[15rem] relative z-10 drop-shadow-2xl"
          />

          <Image
            src={"/assets/img/circle.png"}
            width={500}
            height={500}
            alt={"me"}
            unoptimized
            className="max-w-[9rem] absolute left-[-3.8rem] rotate-3 top-[3.5rem] z-[20] opacity-50 group-hover:rotate-6 group-hover:opacity-100 transition-all duration-500"
          />

          {mounted && (
            <Image
              src={"/assets/img/sunGlasses.webp"}
              width={500}
              height={500}
              alt={"me"}
              unoptimized
              className={`max-w-[6.9rem] transition-all duration-500 ${
                theme === "light" ? "opacity-100" : "opacity-0"
              } absolute rotate-6  left-[4.2rem] top-[3rem] z-[20] group-hover:rotate-12`}
            />
          )}

          <div className="absolute z-[11] top-[-1rem] left-[-1rem] w-[5.5rem] h-[5.5rem] rounded-xl bg-[var(--bg-30)]/20 backdrop-blur-xl group-hover:scale-110 transition-transform"></div>
          <div className="absolute z-[11] bottom-[-1rem] right-[0] w-[5.5rem] h-[5.5rem] rounded-xl bg-[var(--bg-30)]/20 backdrop-blur-xl group-hover:scale-110 transition-transform"></div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="md:px-10 px-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="bg-[var(--bg-50)]/50 shadow backdrop-blur-sm rounded-2xl p-6 hover:bg-[var(--bg-50)]/30 transition-all group">
              <div className="text-3xl mb-3 opacity-70 group-hover:scale-110 transition-transform">
                {skill.icon}
              </div>
              <h3 className="font-semibold text-lg mb-1">{skill.name}</h3>
              <p className="opacity-50 text-sm">{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Section */}
      <div className="bg-[var(--bg-50)]/30 backdrop-blur-sm rounded-2xl py-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl"></div>

        <div className="flex flex-row items-center justify-between md:px-9 px-5 relative z-10">
          <span className="opacity-70 px-3 py-1.5 gap-2 inline-flex justify-center items-center bg-[var(--bg-70)]/50 backdrop-blur-sm rounded-full">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
            Featured Work
          </span>
          <ViewAllButton />
        </div>

        {/* Projects Grid */}
        <ul className="md:px-9 px-5 py-6 mt-2 grid grid-cols-1 md:grid-cols-2 gap-3">
          {contributions.map((item, i) => (
            <Link
              href={`/companies/${item.ref}`}
              key={i}
              className="relative group/project cursor-pointer"
              onMouseEnter={() => setActiveProject(i)}
              onMouseLeave={() => setActiveProject(null)}>
              <Project image={item.Icon} name={item.Name} role={item.Role} />
            </Link>
          ))}
        </ul>

        {/* Stats */}
        <div className="flex flex-row items-center justify-around md:px-9 px-5 py-4 border-t border-[var(--foreground)]/5">
          <div className="text-center">
            <div className="text-2xl font-bold">20+</div>
            <div className="text-xs opacity-50">Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">15+</div>
            <div className="text-xs opacity-50">Clients</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">12+</div>
            <div className="text-xs opacity-50">Years</div>
          </div>
        </div>
      </div>

      {/* Let's Work Section */}
      <div className="flex flex-col justify-center items-center text-center gap-6 md:px-10 px-5">
        <div className="inline-flex p-3 rounded-full bg-[var(--bg-50)]/30 backdrop-blur-sm">
          <HiOutlineSparkles className="w-6 h-6 opacity-70" />
        </div>

        <div className="max-w-2xl">
          <h1 className="font-bold text-3xl md:text-4xl mb-3">
            Let's Build Something{" "}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Amazing
            </span>
          </h1>
          <p className="opacity-70 text-lg">
            Ready to bring your ideas to life? Let's collaborate and create a
            fully functional Web & App that stands out.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <a
            href="/assets/Resume.pdf"
            download={true}
            className="px-8 shadow-lg cursor-pointer py-3 bg-[var(--bg-50)]/30 hover:bg-[var(--bg-50)]/50 backdrop-blur-sm rounded-xl font-medium transition-all hover:scale-105 flex items-center gap-2">
            Resume
            <MdOutlineDownloading className="w-5 h-5" />
          </a>
          <button
            onClick={() =>
              toast.loading("feature's not ready yet!", { duration: 4000 })
            }
            className="px-8 shadow-lg py-3 cursor-pointer bg-[var(--bg-50)]/50 hover:bg-[var(--bg-50)]/70 backdrop-blur-sm rounded-xl font-medium transition-all hover:scale-105 flex items-center gap-2">
            Schedule Call
            <TbArrowNarrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
