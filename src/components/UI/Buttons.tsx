import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiDownload } from "react-icons/fi";
import { MdCopyAll } from "react-icons/md";

type ActionProps = {
  action?: () => void;
};

type CopyProps = {
  handleCopy: () => void;
};

export const HireButton = () => (
  <Link href="/contact" className="btn btn-primary">
    Hire me
    <FiArrowRight aria-hidden="true" />
  </Link>
);

export const LoginButton = () => (
  <Link href="/contact" className="btn btn-ghost">
    Login
  </Link>
);

export const SendMail = () => (
  <Link href="/contact" className="btn btn-primary">
    Send message
    <FiArrowRight aria-hidden="true" />
  </Link>
);

export const CopyEmailButton = ({ handleCopy }: CopyProps) => (
  <button type="button" onClick={handleCopy} className="btn btn-ghost">
    <MdCopyAll aria-hidden="true" />
    Copy email
  </button>
);

export const BackToHome = () => (
  <Link href="/" className="btn btn-ghost">
    <FiArrowLeft aria-hidden="true" />
    Back to home
  </Link>
);

export const DownloadButton = ({ action }: ActionProps) => (
  <button type="button" onClick={action} className="btn btn-primary">
    Download
    <FiDownload aria-hidden="true" />
  </button>
);

export const ViewAllButton = ({ action }: ActionProps) => (
  <button type="button" onClick={action} className="btn btn-ghost">
    View all
    <FiArrowRight aria-hidden="true" />
  </button>
);
