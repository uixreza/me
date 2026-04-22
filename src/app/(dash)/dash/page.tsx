// /* eslint-disable */
// // @ts-nocheck
// "use client";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { HiOutlineHome, HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

// export default function AdminLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const pathname = usePathname();

//   const navItems = [
//     { href: "/admin", icon: HiOutlineHome, label: "Home" },
//     {
//       href: "/admin/messages",
//       icon: HiOutlineChatBubbleLeftRight,
//       label: "Messages",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-[var(--bg-70)]">
//       <main className="pb-16">{children}</main>

//       <nav className="fixed bottom-0 left-0 right-0 bg-[var(--bg-50)]/90 backdrop-blur-md">
//         <div className="flex justify-center gap-8 py-2">
//           {navItems.map((item) => {
//             const isActive = pathname === item.href;
//             const Icon = item.icon;

//             return (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 className={`p-3 rounded-full transition-all ${
//                   isActive
//                     ? "text-blue-400 bg-[var(--bg-30)]/50"
//                     : "text-[var(--foreground)]/40 hover:text-[var(--foreground)]/70"
//                 }`}
//                 aria-label={item.label}>
//                 <Icon className="w-6 h-6" />
//               </Link>
//             );
//           })}
//         </div>
//       </nav>
//     </div>
//   );
// }

import React from "react";

export default function page() {
  return <div>page</div>;
}
