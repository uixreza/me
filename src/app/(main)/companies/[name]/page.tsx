import { Metadata } from "next";
import { contributions } from "../../../../../public/dt";
import { GoNorthStar } from "react-icons/go";
import { RxExternalLink } from "react-icons/rx";
import { IoLogoNodejs } from "react-icons/io";
import { notFound } from "next/navigation";
import ImageWithLoader from "@/components/UI/ImageWithLoader";
import { HiOutlineCalendar, HiOutlineBriefcase } from "react-icons/hi";
import { BiTime } from "react-icons/bi";
import Image from "next/image";
import { IoArrowBackCircle } from "react-icons/io5";
import Link from "next/link";

type CompanyPageProps = {
  params: Promise<{ name: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

type infoType = {
  ref: string;
  Name: string;
  Title: string;
  Icon: string;
  Icons?: string[];
  Image: string;
  Video?: string;
  Position: string;
  Time: string;
  Links: { url: string; title: string }[];
  Desc: string[];
};

// Generate metadata
export async function generateMetadata({
  params,
}: CompanyPageProps): Promise<Metadata> {
  const { name } = await params;
  const info = contributions.find((item) => item.ref === name);

  return {
    title: info ? `${info.Name} - Contribution` : `Company - ${name}`,
    description: info?.Desc[0] || `Details about ${name}`,
  };
}

export default async function CompanyPage({
  params,
  searchParams,
}: CompanyPageProps) {
  const { name } = await params;
  const resolvedSearchParams = await searchParams;

  const info: infoType | undefined = contributions.find(
    (item) => item.ref === name,
  );

  if (!info) {
    notFound();
  }

  return (
    <main className="bg-[var(--bg-70)] w-full min-h-screen rounded-2xl container mx-auto p-3 sm:p-4 md:p-6 lg:p-8 flex flex-col gap-4 sm:gap-5 md:gap-6">
      {/* Hero Section with Image and Back button */}
      <div className="relative w-full h-[18rem] sm:h-[22rem] md:h-[25rem] lg:h-[28rem] xl:h-[30rem] rounded-xl sm:rounded-2xl overflow-hidden group">
        {/* Pretty back button - positioned absolutely on top of image */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-30">
          <Link
            href="/"
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-black/30 backdrop-blur-md rounded-full text-white/90 hover:text-white border border-white/20 hover:border-white/40 transition-all duration-300 group shadow-lg text-xs sm:text-sm">
            <IoArrowBackCircle className="text-lg sm:text-xl group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium hidden xs:inline">Back to Home</span>
            <span className="font-medium xs:hidden">Back</span>
          </Link>
        </div>

        {info.Video ? (
          <video
            src={info.Video}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <ImageWithLoader
            src={info.Image}
            alt={info.Name}
            priority
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        )}

        {/* Overlay Content */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4 sm:p-5 md:p-6 lg:p-8 text-white">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-1.5 sm:mb-2 md:mb-3">
            {info.Name}
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/80 max-w-2xl mb-2 sm:mb-3 md:mb-4">
            {info.Title}
          </p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-purple-500/20 backdrop-blur-md rounded-full text-xs sm:text-sm font-medium border border-purple-300/30 flex items-center gap-1">
              <HiOutlineBriefcase className="text-purple-300 text-xs sm:text-sm" />
              <span className="max-w-[150px] xs:max-w-[200px] sm:max-w-full truncate">
                {info.Position}
              </span>
            </span>
            <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-[var(--bg-70)]/30 backdrop-blur-md rounded-full text-xs sm:text-sm flex items-center gap-1 border border-white/10">
              <BiTime className="text-purple-300 text-xs sm:text-sm" />
              <span className="max-w-[120px] xs:max-w-[180px] sm:max-w-full truncate">
                {info.Time}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Content Grid - Mobile first: single column, then grid on larger screens */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-7 lg:gap-8 mt-4 sm:mt-5 md:mt-6">
        {/* Main Content - Left Side - Full width on mobile, 2/3 on desktop */}
        <div className="lg:col-span-2 space-y-5 sm:space-y-6 md:space-y-7 lg:space-y-8">
          {/* Description Section - Clean, no borders */}
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[var(--text)] flex items-center gap-2 sm:gap-3">
              <span className="w-1 h-5 sm:h-6 md:h-7 bg-purple-500 rounded-full"></span>
              About the Experience
            </h2>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-[var(--text-60)] leading-relaxed">
              {info.Desc.map((item, i) => (
                <p key={i} className="text-sm sm:text-base">
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Quick Info - Minimal, no cards - stacked on mobile, row on tablet+ */}
          <div className="flex flex-col xs:flex-row flex-wrap gap-3 xs:gap-4 sm:gap-6 pt-1 sm:pt-2">
            <div className="flex items-center gap-1.5 sm:gap-2 text-[var(--text-40)]">
              <HiOutlineCalendar className="text-purple-400 text-base sm:text-lg" />
              <span className="text-xs sm:text-sm">{info.Time}</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 text-[var(--text-40)]">
              <IoLogoNodejs className="text-yellow-500 text-base sm:text-lg" />
              <span className="text-xs sm:text-sm">
                {info.Position.includes("Front")
                  ? "Front-End Development"
                  : info.Position.includes("Full")
                    ? "Full Stack Development"
                    : "Web Development"}
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar - Right Side - Clean, minimal - always full width on mobile */}
        <div className="space-y-5 sm:space-y-6">
          {/* Links Section - Minimal list style */}
          {info.Links && info.Links.length > 0 && (
            <div className="space-y-2 sm:space-y-3">
              <h3 className="text-xs sm:text-sm font-medium text-[var(--text-40)] uppercase tracking-wider flex items-center gap-1.5 sm:gap-2">
                <GoNorthStar className="text-purple-400 text-sm sm:text-base" />
                Related Links
              </h3>
              <div className="space-y-2 sm:space-y-3">
                {info.Links.map((item, i) => (
                  <a
                    key={i}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 sm:p-3 bg-[var(--bg-80)] rounded-lg text-[var(--text-60)] hover:text-purple-400 hover:bg-[var(--bg-90)] transition-colors group text-sm sm:text-base">
                    <span className="font-medium flex-1 mr-2 sm:mr-3 truncate">
                      {item.title}
                    </span>
                    <RxExternalLink className="text-[var(--text-30)] group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 text-sm sm:text-base" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Referred by - Clean minimal */}
          {resolvedSearchParams.ref && (
            <div className="pt-2 sm:pt-3 md:pt-4">
              <h3 className="text-xs sm:text-sm font-medium text-[var(--text-40)] uppercase tracking-wider mb-2 sm:mb-3">
                Referred by
              </h3>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-purple-500/10 flex items-center justify-center">
                  <span className="text-purple-400 text-xs sm:text-sm font-semibold">
                    {resolvedSearchParams.ref.toString()[0].toUpperCase()}
                  </span>
                </div>
                <span className="text-sm sm:text-base text-[var(--text)] truncate">
                  {resolvedSearchParams.ref}
                </span>
              </div>
            </div>
          )}

          {/* Company Icon - Using Next.js Image */}
          {(info.Icons || info.Icon) && (
            <div className="pt-2 sm:pt-3 md:pt-4">
              <h3 className="text-xs sm:text-sm font-medium text-[var(--text-40)] uppercase tracking-wider mb-2 sm:mb-3">
                Company Icon
              </h3>
              <div className="flex items-center gap-2 sm:gap-3">
                {(info.Icons || [info.Icon])
                  .filter(Boolean)
                  .map((icon, i) => (
                    <div
                      key={i}
                      className="relative w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-lg bg-[var(--bg-80)] overflow-hidden">
                      <Image
                        src={icon}
                        alt={info.Name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Back to home - Bottom with same style */}
      <div className="flex justify-start mt-8 sm:mt-10 md:mt-12 pt-1 sm:pt-2">
        <Link
          href="/"
          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[var(--bg-80)] hover:bg-[var(--bg-90)] backdrop-blur-md rounded-full text-[var(--text)] hover:text-purple-400 border border-[var(--border)] hover:border-purple-400/50 transition-all duration-300 group shadow-md text-xs sm:text-sm">
          <IoArrowBackCircle className="text-lg sm:text-xl group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
