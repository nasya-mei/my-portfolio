"use client";

import { useEffect, useState } from "react";

type Flower = { id: number; emoji: string; x: number; y: number; note: string };
const TYPES = ["🌷", "🌼", "🌸", "🌻", "🪻", "🍀"];

export default function Garden() {
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const [selected, setSelected] = useState("🌸");
  const [note, setNote] = useState("");

  useEffect(() => {
    try {
      setFlowers(JSON.parse(localStorage.getItem("garden") ?? "[]"));
    } catch {}
  }, []);

  const plant = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max(((e.clientX - r.left) / r.width) * 100, 6), 94);
    const y = Math.min(Math.max(((e.clientY - r.top) / r.height) * 100, 12), 88);
    const next = [...flowers, { id: Date.now(), emoji: selected, x, y, note: note.trim() || "Ditanam oleh pengunjung" }];
    setFlowers(next);
    setNote("");
    localStorage.setItem("garden", JSON.stringify(next));
  };

  return (
    <section id="garden" className="mt-20 border-t border-zinc-200 pt-10">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-medium">Plant a flower</h2>
        <span className="font-mono text-xs text-zinc-400">{flowers.length} planted</span>
      </div>
      <p className="text-xs text-zinc-500">Pilih bunga, tulis pesan singkat (opsional), lalu klik kotak di bawah.</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {TYPES.map((emoji) => (
          <button key={emoji} type="button" onClick={() => setSelected(emoji)}
            className={`h-9 w-9 rounded-lg border text-lg ${selected === emoji ? "border-zinc-900 bg-white" : "border-zinc-200"}`}>
            {emoji}
          </button>
        ))}
        <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={45} placeholder="Tulis pesan singkat..."
          className="min-w-[180px] flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs" />
      </div>
      <div onClick={plant} className="relative mt-3 h-52 cursor-crosshair overflow-hidden rounded-2xl border border-dashed border-zinc-300 bg-white/70">
        {flowers.map((f) => (
          <div key={f.id} style={{ left: `${f.x}%`, top: `${f.y}%` }} className="group absolute -translate-x-1/2 -translate-y-1/2 select-none">
            <span className="block text-2xl transition-transform group-hover:scale-125">{f.emoji}</span>
            <span className="pointer-events-none absolute bottom-full left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-white group-hover:block">
              {f.note}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}