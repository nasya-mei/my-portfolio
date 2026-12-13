import { NOTES } from "@/data/content";

export default function NotesPage() {
  return (
    <section className="divide-y divide-zinc-200">
      {NOTES.map((n) => (
        <article key={n.title} className="py-4">
          <span className="font-mono text-xs text-zinc-400">{n.date}</span>
          <h2 className="mt-1 text-base font-medium text-zinc-900">{n.title}</h2>
          <p className="mt-1 text-sm text-zinc-600">{n.text}</p>
        </article>
      ))}
    </section>
  );
}