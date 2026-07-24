import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Full-Stack Developer & AI Prompt Engineer",
  description:
    "Portfolio of a Full-Stack Developer specializing in React, Next.js, Node.js, and AI Prompt Engineering. Building intelligent digital experiences.",
  keywords: [
    "Full-Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "AI Prompt Engineer",
    "JavaScript",
    "Tailwind CSS",
    "SQL",
  ],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Full-Stack Developer & AI Prompt Engineer",
    description:
      "Building intelligent digital experiences at the intersection of modern web development and artificial intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-background text-text antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
