import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClipPilot AI — Video repurposing workspace",
  description: "Turn authorized long-form videos into short-form content.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}