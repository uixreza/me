// app/dash/layout.tsx
"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { HiOutlineSun, HiOutlineMoon } from "react-icons/hi2";
import "../../globals.css";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    router.push("/");
  }, [router]);
  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[var(--bg-70)]">
      {/* Theme Switcher - Fixed at bottom right */}
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="fixed bottom-6 right-6 p-4 rounded-full bg-[var(--bg-50)]/80 backdrop-blur-xl hover:bg-[var(--bg-50)] shadow-lg transition-all z-50"
        aria-label="Toggle theme">
        {theme === "dark" ? (
          <HiOutlineSun className="w-5 h-5" />
        ) : (
          <HiOutlineMoon className="w-5 h-5" />
        )}
      </button>

      {/* Main Content */}
      <main>{children}</main>
    </div>
  );
}
