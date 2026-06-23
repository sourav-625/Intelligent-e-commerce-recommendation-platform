export default function Navbar() {
  return (
    <header className="bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <a href="/" className="transition hover:box-shadow-sm hover:shadow-emerald-200/10">
            <div className="rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-lg shadow-emerald-500/20">
                ShopHub
            </div>
          </a>
          <nav className="hidden items-center gap-6 text-sm sm:flex">
            <a href="#categories" className="transition hover:text-emerald-300">
              Categories
            </a>
            <a href="#products" className="transition hover:text-emerald-300">
              Products
            </a>
            <a href="/about" className="transition hover:text-emerald-300">
              About
            </a>
            <a href="/contact" className="transition hover:text-emerald-300">
              Contact
            </a>
          </nav>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm transition hover:border-emerald-400 hover:text-emerald-300">
            Sell on ShopHub
          </button>
          <button className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm transition hover:border-emerald-400 hover:text-emerald-300">
            Help & Contact
          </button>
        </div>
      </div>
    </header>
  );
}
