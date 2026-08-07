"use client";
import React from "react";
import { CiCirclePlus } from "react-icons/ci";
import { MdCopyAll } from "react-icons/md";
import { IoIosArrowRoundForward } from "react-icons/io";
import { PiMailbox } from "react-icons/pi";
import { useRouter } from "next/navigation";
import { HiOutlineLogin } from "react-icons/hi";
type Props = {
  action?: () => void;
};
type copyProps = {
  handleCopy: () => void;
};
// all buttons
export const HireButton = () => {
  const router = useRouter();
  return (
    <button
      onClick={() => router.push("/contact")}
      className="text-[15px] cursor-pointer font-light bg-[var(--bg-50)] shadow-md hover:shadow-none transition-shadow py-2 px-4 flex flex-row items-center gap-2 rounded-md">
      <CiCirclePlus />
      Hire Me
    </button>
  );
};
export const LoginButton = () => {
  const router = useRouter();
  return (
    <button
      onClick={() => router.push("/contact")}
      className="text-[15px] cursor-pointer font-light bg-purple-500/10 shadow-md hover:shadow-none transition-shadow py-2 px-4 flex flex-row items-center gap-2 rounded-md">
      <HiOutlineLogin />
      Login
    </button>
  );
};
export const SendMail = () => {
  return (
    <button className="text-[15px] cursor-pointer font-light bg-[var(--bg-50)] shadow-md hover:shadow-none transition-shadow py-2 px-4 flex flex-row items-center gap-2 rounded-md">
      <PiMailbox />
      Send Message
    </button>
  );
};
export const CopyEmailButton = ({ handleCopy }: copyProps) => {
  return (
    <button
      onClick={() => handleCopy()}
      className="text-[15px] cursor-pointer font-light border-2 border-[var(--bg-50)] transition-shadow py-2 px-4 flex flex-row items-center gap-2 rounded-md">
      <MdCopyAll />
      Copy Email
    </button>
  );
};
export const BackToHome = () => {
  const router = useRouter();
  return (
    <button
      onClick={() => router.push("/")}
      className="text-[15px] cursor-pointer font-light border-2 border-[var(--bg-50)] transition-shadow py-2 px-4 flex flex-row items-center gap-2 rounded-md">
      Return Home
    </button>
  );
};
export const ViewAllButton = ({ action }: Props) => {
  return (
    <button
      onClick={() => action}
      className="text-[15px] group cursor-pointer font-light bg-[var(--bg-30)] shadow-md hover:shadow-none transition-shadow py-2 px-4 flex flex-row items-center gap-2 rounded-md">
      View All
      <IoIosArrowRoundForward className="opacity-50 transition-all group-hover:opacity-100 group-hover:ml-2" />
    </button>
  );
};
