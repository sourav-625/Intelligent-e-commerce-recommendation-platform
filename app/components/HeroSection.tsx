export default function HeroSection() {
  return (
    <section className="bg-slate-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full bg-emerald-500/15 px-4 py-2 text-sm uppercase tracking-[0.3em] text-emerald-200">
            New collection
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              The modern storefront for makers, creators, and curated brands.
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Showcase great products in an elegant shop experience built with responsive UI components and clean ecommerce layout patterns.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-8 py-3 text-base font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Browse products
            </a>
            <a
              href="#categories"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950/80 px-8 py-3 text-base font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-300"
            >
              Explore categories
            </a>
          </div>

          <div className="rounded-3xl bg-slate-800/70 p-6 shadow-2xl shadow-slate-950/40 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-2xl font-semibold text-white">120+</p>
                <p className="text-sm text-slate-400">Top products</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">50K+</p>
                <p className="text-sm text-slate-400">Monthly shoppers</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">4.9/5</p>
                <p className="text-sm text-slate-400">Average rating</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-500 via-slate-900 to-slate-700 p-6 shadow-2xl shadow-slate-950/30 sm:p-8">
          <div className="absolute inset-x-0 top-6 h-16 bg-white/10 blur-3xl" />
          <div className="relative grid gap-4">
            <div className="rounded-[1.75rem] bg-slate-950/80 p-6 shadow-lg shadow-black/20">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-300">Featured sale</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Up to 30% off curated beauty essentials.</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200">
                Fresh arrivals, premium packaging, and fast delivery for your store launch.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {['Eco candles', 'Weekend bags', 'Daily skincare', 'Smart home'].map((item) => (
                <div key={item} className="rounded-3xl bg-white/10 p-5 text-sm text-slate-100 backdrop-blur">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
