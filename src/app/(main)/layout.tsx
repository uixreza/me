import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "../globals.css";
import Wrapper from "@/components/Wrapper";
import Header from "@/components/Header";
import Socials from "@/components/Socials";
import Footer from "@/components/Footer";
import Marquee from "@/components/UI/Marquee";
import { Toaster } from "react-hot-toast";
import Controller from "@/components/Controller";



export const metadata: Metadata = {
  title: "Reza Kamali | Portfolio",
  description:
    "Full-stack developer & bug hunter 👾 — Crafting secure, performant, and beautiful applications.",
  keywords: [
    "Reza Kamali",
    "portfolio",
    "full-stack developer",
    "bug hunter",
    "web security",
    "JavaScript",
    "Next.js",
  ],
  metadataBase: new URL("https://uixreza.ir"),
  alternates: { canonical: "https://uixreza.ir" },
  viewport:
    "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no", // 👈 disable pinch zoom
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ecf0f3" },
    { media: "(prefers-color-scheme: dark)", color: "#161616" },
  ],
  appleWebApp: { statusBarStyle: "black-translucent" },
  openGraph: {
    title: "Reza Kamali | Portfolio",
    description:
      "Full-stack developer & bug hunter 👾 — Crafting secure, performant, and beautiful applications.",
    url: "https://uixreza.ir",
    siteName: "Reza Kamali Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Reza Kamali Portfolio Screenshot",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reza Kamali | Portfolio",
    description:
      "Full-stack developer & bug hunter 👾 — Crafting secure, performant, and beautiful applications.",
    images: ["/og-image.jpg"],
    creator: "@your_twitter_handle",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Marquee />
      <Wrapper>
        <div className="transition-all px-3 pt-28 sm:pb-10 [&>*]:my-1 max-w-3xl w-full flex justify-center flex-col items-center">
          <Header />
          {children}
          <Socials />
          <Footer />
        </div>
      </Wrapper>
      <Toaster position="bottom-left" reverseOrder={false} />
      <Controller />
    </>
  );
}
