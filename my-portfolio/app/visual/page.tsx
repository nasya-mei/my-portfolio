// Taruh gambar di public/visual, lalu tulis nama filenya di dalam kurung siku.
const IMAGES: string[] = []; // contoh: ["poster-1.png", "poster-2.jpg"]

export default function VisualPage() {
  return (
    <section>
      <h2 className="text-lg font-medium">Visual</h2>
      {IMAGES.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-600">Karya visual akan segera ditambahkan.</p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3">
          {IMAGES.map((file) => (
            <img key={file} src={`/visual/${file}`} alt={file} className="w-full rounded-xl border border-zinc-200" />
          ))}
        </div>
      )}
    </section>
  );
}