import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Reza Kamali",
  description:
    "Have an idea, a project, or an interesting opportunity? Get in touch with Reza Kamali.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
