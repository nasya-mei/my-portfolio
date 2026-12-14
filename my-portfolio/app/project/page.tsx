import { Cormorant_Garamond } from "next/font/google";
import { PROJECTS } from "@/data/content";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: "500", style: ["normal", "italic"] });

export default function WorkPage() {
  return (
    <section>
      <h1 className={`${serif.className} mb-16 text-4xl sm:text-5xl`}>
        Where ideas take shape,<br />
        <em>from research to prototype..</em>
      </h1>
      <div className="grid gap-10 md:grid-cols-2">
        {PROJECTS.map((p) => (
          <article key={p.id}>
            <div
              role="img"
              aria-label={`Tampilan ${p.title}`}
              className="aspect-[8/5] rounded-xl border border-zinc-200 bg-[#E9DDF0] bg-cover bg-center"
              style={{ backgroundImage: `url(/project/${p.title.toLowerCase()}.png)` }}
            />
            <h2 className="mt-4 text-lg">{p.subtitle}</h2>
            <p className="text-sm text-zinc-500">{p.title} • {p.role} • {p.year}</p>
          </article>
        ))}
      </div>
    </section>
  );
}