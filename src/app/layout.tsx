import { Jost } from "next/font/google";
import "./globals.css";
import Script from "next/script";
const JostFont = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});
// app/dash/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${JostFont.variable} antialiased flex justify-center`}
        style={{ touchAction: "pan-x pan-y", overscrollBehavior: "contain" }} // 👈 CSS fallback for pinch zoom
      >
        {children}

        <Script src="https://cdnjs.cloudflare.com/ajax/libs/jvectormap/2.0.5/jquery-jvectormap.min.js" />
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/jvectormap/2.0.5/maps/jquery-jvectormap-iran.js" />
      </body>
    </html>
  );
}
