import type { Metadata, Viewport } from "next";
import "../globals.css";
import Wrapper from "@/components/Wrapper";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";
import Controller from "@/components/Controller";
import CustomCursor from "@/components/CustomCursor";

const title = "Reza Kamali — Web Developer / Full-Stack";
const description =
  "I design and develop thoughtful, high-performance web experiences — from interface to backend. Stand out from the crowd.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Reza Kamali",
    "portfolio",
    "web developer",
    "full-stack developer",
    "Next.js",
    "React",
    "TypeScript",
    "NestJS",
  ],
  metadataBase: new URL("https://uixreza.ir"),
  alternates: { canonical: "https://uixreza.ir" },
  openGraph: {
    title,
    description,
    url: "https://uixreza.ir",
    siteName: "Reza Kamali Portfolio",
    images: [
      {
        url: "/assets/img/background.webp",
        width: 1672,
        height: 941,
        alt: "A masked figure standing apart from a crowd of green figures",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/img/background.webp"],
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#070a08" },
  ],
};

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Wrapper>
      <Header />
      {children}
      <Footer />
      <Controller />
      <CustomCursor />
      <Toaster
        position="bottom-left"
        reverseOrder={false}
        toastOptions={{
          style: {
            background: "var(--bg-70)",
            color: "var(--foreground)",
            border: "1px solid var(--border)",
            borderRadius: "0.5rem",
            fontSize: "0.875rem",
          },
        }}
      />
    </Wrapper>
  );
}
