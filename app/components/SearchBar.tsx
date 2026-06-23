interface SearchBarProps {
  placeholder?: string;
}

export default function SearchBar({ placeholder = "Search for products, categories or shops" }: SearchBarProps) {
  return (
    <form className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-4 sm:px-8">
      <label className="sr-only" htmlFor="site-search">
        Search products
      </label>
      <input
        id="site-search"
        name="search"
        type="search"
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-200"
      />
      <button
        type="submit"
        className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Search
      </button>
    </form>
  );
}
