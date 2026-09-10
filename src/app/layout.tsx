import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../index.css";

export const metadata: Metadata = {
  title: "Rajat Verma — Full Stack Developer",
  description:
    "Rajat Verma is a full stack developer in Gurgaon, India, building thoughtful, responsive websites and applications with React, Next.js, PHP, and Python.",
  openGraph: {
    type: "website",
    title: "Rajat Verma — Full Stack Developer",
    description:
      "Design-minded. Built to perform. Explore Rajat Verma's web development projects and get in touch about your next idea.",
  },
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

export const viewport: Viewport = { themeColor: "#fcfcfa" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
