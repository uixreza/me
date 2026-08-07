"use client";

import { FiDownload } from "react-icons/fi";

export default function DownloadResumeButton() {
  return (
    <button
      onClick={() => window.print()}
      className="flex items-center gap-2 px-4 py-2 bg-[var(--bg-50)]/50 hover:bg-[var(--bg-50)]/70 shadow backdrop-blur-sm rounded-full text-xs sm:text-sm font-medium transition-all hover:scale-105">
      <FiDownload className="w-4 h-4" />
      Download PDF
    </button>
  );
}