import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Word Crossing",
  description: "A playful vocabulary practice game for K12 learners.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
