import React from "react";
import { ThemeProvider } from "next-themes";

type Props = {
  children: React.ReactNode;
};
export default function Wrapper({ children }: Props) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
