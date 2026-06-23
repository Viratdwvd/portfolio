import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AnimatedBackground from "@/components/AnimatedBackground";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Virat Dwivedi • AI Engineer & Data Scientist",
  description: "Portfolio of Virat Dwivedi — AI Engineer, Data Scientist, and GenAI Builder specializing in RAG, Agentic Workflows, and ML Systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col font-sans selection:bg-white/20 selection:text-white bg-transparent">
        <AnimatedBackground />
        {children}
      </body>
    </html>
  );
}
