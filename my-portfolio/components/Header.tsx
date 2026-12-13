"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAME } from "@/data/content";

const MENU = ["About", "Project",  "Notes", "Visual"];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-gradient-to-b from-[#A9C4EB] via-[#E9C6DD] to-[#FFF8F0] pb-16 pt-10">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6">
        <Link href="/" className="font-medium">{NAME}</Link>
        <nav className="flex flex-wrap gap-8">
          {MENU.map((item) => {
            const href = `/${item.toLowerCase()}`;
            return (
              <Link key={item} href={href}
                className={`border-b-2 pb-2 ${pathname === href ? "border-[#D9679F]" : "border-transparent"}`}>
                {item}
              </Link>
            );
          })}
          <a href="https://drive.google.com/file/d/1nD0-Knrt__m8a_ywf94w0PDCDliWHpRJ/view?usp=sharing" target="_blank">Resume ↗</a>
        </nav>
      </div>
    </header>
  );
}