"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Garden from "./Garden";
import Footer from "./Footer";

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/") return <>{children}</>;

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#24305E]">
      <Header />
      <div className={`mx-auto px-6 py-10 ${pathname === "/project" || pathname === "/about" ? "max-w-6xl" : "max-w-2xl"}`}>
        <main>{children}</main>
        {!["/project", "/about", "/visual"].includes(pathname) && <Garden />}
        <Footer />
      </div>
    </div>
  );
}