import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReMotion AI — Bring Every Story to Life",
  description: "Choose a video template, add your photos, and create a personalised AI video.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}