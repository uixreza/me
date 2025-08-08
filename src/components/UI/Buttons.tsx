import React from "react";
import { CiCirclePlus } from "react-icons/ci";
import { MdCopyAll } from "react-icons/md";
import { IoIosArrowRoundForward } from "react-icons/io";

type Props = {
  action?: () => void;
};

// all buttons
export const HireButton = ({ action }: Props) => {
  return (
    <button className="text-[15px] cursor-pointer font-light bg-[var(--bg-50)] shadow-md hover:shadow-none transition-shadow py-2 px-4 flex flex-row items-center gap-2 rounded-md">
      <CiCirclePlus />
      Hire Me
    </button>
  );
};
export const CopyEmailButton = ({ action }: Props) => {
  return (
    <button
      onClick={() => action}
      className="text-[15px] cursor-pointer font-light border-2 border-[var(--bg-50)] transition-shadow py-2 px-4 flex flex-row items-center gap-2 rounded-md">
      <MdCopyAll />
      Copy Email
    </button>
  );
};
export const BackToHome = () => {
  return (
    <button className="text-[15px] cursor-pointer font-light border-2 border-[var(--bg-50)] transition-shadow py-2 px-4 flex flex-row items-center gap-2 rounded-md">
      Return Home
    </button>
  );
};
export const ViewAllButton = ({ action }: Props) => {
  return (
    <button
      onClick={() => action}
      className="text-[15px] cursor-pointer font-light bg-[var(--bg-30)] shadow-md hover:shadow-none transition-shadow py-2 px-4 flex flex-row items-center gap-2 rounded-md">
      View All
      <IoIosArrowRoundForward />
    </button>
  );
};
