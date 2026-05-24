import { useState } from "react";

export default function LocationForm({ onSearch, onUseMyLocation }) {
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      <h1 className="mb-3 flex items-center gap-2 text-2xl font-bold text-slate-800">
        <span aria-hidden="true">⛅</span>
        Počasí
      </h1>

      <div className="flex gap-2">
        <input
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-400"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Zadej město..."
        />

        <button
          type="submit"
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600"
          aria-label="Vyhledat"
        >
          ⚙
        </button>
      </div>

      <button
        type="button"
        onClick={onUseMyLocation}
        className="mt-2 inline-flex items-center rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        ⦿ Použít moji polohu
      </button>
    </form>
  );
}