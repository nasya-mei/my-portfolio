import { NAME, SOCIALS } from "@/data/content";

export default function Footer() {
  return (
    <footer className="mt-16 flex flex-wrap justify-between gap-4 border-t border-zinc-200 pt-6 font-mono text-xs text-zinc-400">
      <span>© 2026 {NAME}</span>
      <div className="flex gap-4">
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-zinc-700">{s.label}</a>
        ))}
      </div>
    </footer>
  );
}