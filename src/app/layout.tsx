import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import Wrapper from "@/components/Wrapper";
import Header from "@/components/Header";
import Socials from "@/components/Socials";
import Footer from "@/components/Footer";

const JostFont = Jost({
  variable: "--font-jost",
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
      <body className={`${JostFont.variable}  antialiased flex justify-center`}>
        <Wrapper>
          <div className="transition-all px-3 py-28 [&>*]:my-3 max-w-3xl w-full flex justify-center flex-col items-center">
            <Header />
            {children}
            <Socials />
            <Footer />
          </div>
        </Wrapper>
      </body>
    </html>
  );
}
