import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FiArrowUpRight } from "react-icons/fi";
import { HiOutlineBriefcase } from "react-icons/hi";
import { BiTime } from "react-icons/bi";
import Image from "next/image";
import { contributions } from "../../../../../public/dt";
import ImageWithLoader from "@/components/UI/ImageWithLoader";
import { BackToHome } from "@/components/UI/Buttons";

type CompanyPageProps = {
  params: Promise<{ name: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

type InfoType = {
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

export async function generateMetadata({
  params,
}: CompanyPageProps): Promise<Metadata> {
  const { name } = await params;
  const info = contributions.find((item) => item.ref === name);

  return {
    title: info ? `${info.Name} — Reza Kamali` : "Company",
    description: info?.Desc[0] || "Project details.",
  };
}

export default async function CompanyPage({
  params,
  searchParams,
}: CompanyPageProps) {
  const { name } = await params;
  const resolvedSearchParams = await searchParams;
  const info = contributions.find((item) => item.ref === name) as InfoType | undefined;

  if (!info) notFound();

  const links = info.Links.filter((item) => item.url);

  return (
    <main className="pt-28 pb-24">
      <div className="container-shell">
        <BackToHome />

        <div className="relative mt-6 overflow-hidden border border-[var(--border)]">
          <div className="relative h-[22rem] sm:h-[28rem] md:h-[32rem]">
            {info.Video ? (
              <video
                src={info.Video}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : info.Image ? (
              <ImageWithLoader
                src={info.Image}
                alt={info.Name}
                priority
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-[var(--bg-50)]" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, var(--bg) 0%, rgba(0,0,0,0.2) 45%, transparent 100%)",
              }}
            />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <p className="eyebrow text-[var(--text-60)]">Selected work</p>
            <h1 className="font-display mt-4 max-w-4xl text-3xl font-bold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              {info.Name}
            </h1>
            <p className="mt-3 max-w-2xl text-[var(--text-60)]">{info.Title}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="chip">
                <HiOutlineBriefcase aria-hidden="true" />
                {info.Position}
              </span>
              <span className="chip">
                <BiTime aria-hidden="true" />
                {info.Time}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
              About the experience
            </h2>
            <div className="text-muted mt-6 space-y-4 leading-relaxed">
              {info.Desc.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="space-y-10 lg:col-span-4">
            {links.length > 0 ? (
              <div>
                <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
                  Related links
                </h3>
                <div className="mt-5 flex flex-col gap-3">
                  {links.map((item) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border-b border-[var(--border)] pb-3 text-sm transition-colors duration-300 hover:text-accent"
                    >
                      {item.title}
                      <FiArrowUpRight aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}

            {(info.Icons || info.Icon) ? (
              <div>
                <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
                  Company icon
                </h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  {(info.Icons || [info.Icon]).filter(Boolean).map((icon) => (
                    <div
                      key={icon}
                      className="relative h-12 w-12 border border-[var(--border)] bg-[var(--bg-50)]"
                    >
                      <Image src={icon} alt={info.Name} fill className="object-contain p-1.5" />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {typeof resolvedSearchParams.ref === "string" ? (
              <div>
                <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
                  Referred by
                </h3>
                <p className="text-muted mt-3 text-sm">{resolvedSearchParams.ref}</p>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </main>
  );
}
