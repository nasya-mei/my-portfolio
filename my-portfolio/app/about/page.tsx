import { Cormorant_Garamond } from "next/font/google";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: "500", style: ["normal", "italic"] });

const TOOLS = [
  { name: "Figma", text: "For creating wireframes, UI designs, and interactive prototypes." },
  { name: "Canva", text: "For creating graphic designs, presentations, and social media content." },
   { name: "CapCut", text: "For editing videos and creating engaging visual content." },
];

export default function AboutPage() {
  return (
    <section className="grid items-start gap-12 md:grid-cols-2">
      <div
        role="img"
        aria-label="Foto Nasya"
        className="aspect-[4/5] rounded-xl bg-[#E9DDF0] bg-cover bg-center"
        style={{ backgroundImage: "url(/foto.jpg)" }}
      />
      <div>
        <h1 className={`${serif.className} text-4xl sm:text-5xl`}>
          Halo, I'm Nasya. <em>Creating little things with big ideas.</em>
        </h1>
        <div className="mt-6 space-y-6 text-base leading-relaxed">
          <p> An Information Systems student at Brawijaya University with a passion for UI/UX Design and creative exploration.</p>
          <p> I enjoy turning ideas into meaningful experiences through design, creativity, and continuous learning.</p>
        </div>

        <h2 className="mt-14 border-b border-zinc-200 pb-4 text-sm text-zinc-500">My Tools</h2>
        {TOOLS.map((t) => (
          <div key={t.name} className="border-b border-zinc-200 py-5">
            <h3 className="font-medium">{t.name}</h3>
            <p className="mt-1 text-zinc-500">{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}