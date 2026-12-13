import type { Metadata } from "next";
import Shell from "@/components/Shell";
import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = { title: "Pinartika Nasya Meilanty · UI/UX" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#FAF9F6] text-[#18181B]">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}