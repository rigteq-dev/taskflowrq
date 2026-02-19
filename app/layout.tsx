import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TaskFlow — Simple Task Management for Growing Teams",
  description:
    "Assign tasks, organize projects, and track progress from one clean and focused dashboard. Built for small startups and teams of 5–50 members.",
  keywords: [
    "task management",
    "project management",
    "team collaboration",
    "startup tools",
    "productivity",
    "kanban",
    "task tracking",
  ],
  openGraph: {
    title: "TaskFlow — Simple Task Management for Growing Teams",
    description:
      "Assign tasks, organize projects, and track progress from one clean and focused dashboard.",
    type: "website",
    siteName: "TaskFlow",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
