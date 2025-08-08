import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Wrapper from "@/components/Wrapper";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Reza Kamali | Portfolio",
  description: "full-stack Bug Hunter 👾",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex justify-center`}>
        <Wrapper>
          <div className="transition-all p-3 [&>*]:my-3 max-w-3xl w-full flex justify-center flex-col items-center">
            <Header />
            {children}
          </div>
        </Wrapper>
      </body>
    </html>
  );
}
