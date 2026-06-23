export default function Banner() {
  return (
    <section className="bg-emerald-500 py-10 text-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 text-center sm:px-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-3 text-center sm:text-left">
          <p className="text-sm uppercase tracking-[0.25em] text-slate-900/80">
            New arrival
          </p>
          <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Refresh your store with curated bestsellers.
          </h2>
          <p className="max-w-2xl text-sm text-slate-900/90 sm:text-base">
            Discover premium collections, limited offers, and expertly selected new products for every lifestyle.
          </p>
        </div>

        <a
          href="#products"
          className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Shop Trending Now
        </a>
      </div>
    </section>
  );
}
