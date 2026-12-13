import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { EMAIL, NAME } from "@/data/content";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: "500" });
const MENU = ["About","Project", "Notes", "Visual"];

export default function LandingPage() {
  return (
    <main className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-gradient-to-b from-[#A9C4EB] via-[#E9C6DD] to-[#FFF1D6] px-8 text-[#24305E] sm:px-32">
      <h1 className={`${serif.className} max-w-3xl text-4xl leading-tight sm:text-5xl`}>{NAME}</h1>
      <p className="mt-4 text-base sm:text-lg">Student College at Brawijaya University</p>

      <nav className="mt-10 flex flex-wrap gap-10">
        {MENU.map((item) => (
          <Link key={item} href={`/${item.toLowerCase()}`} className="hover:underline underline-offset-8">
            {item}
          </Link>
        ))}
        <a href={`mailto:${EMAIL}`} className="hover:underline underline-offset-8">Email</a>
      </nav>

      <Link href="/notes#garden" className="mt-10 w-fit underline underline-offset-8">
        Plant a flower
      </Link>

      {/* <div aria-hidden className="absolute inset-x-0 bottom-4 flex justify-around text-3xl">
        <span>🌷</span><span>🌼</span><span>🌸</span><span>🌻</span><span>🪻</span>
      </div> */}
    </main>
  );
}