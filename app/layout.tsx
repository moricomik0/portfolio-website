import type { Metadata } from "next";
import { Figtree, Anton } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });

export const metadata: Metadata = {
  title: "Miko Morico | Personal Portfolio",
  description: "Built with Next.js & Shadcn UI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${figtree.className} ${figtree.variable} ${anton.variable} min-h-screen text-black`}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
