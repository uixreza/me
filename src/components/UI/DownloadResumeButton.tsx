"use client";

import { FiDownload } from "react-icons/fi";

export default function DownloadResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn btn-primary"
    >
      Download PDF
      <FiDownload aria-hidden="true" />
    </button>
  );
}
