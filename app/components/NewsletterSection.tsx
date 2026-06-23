export default function NewsletterSection() {
  return (
    <section className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <div className="rounded-[2rem] bg-slate-900/90 p-10 sm:p-14">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-400/80">Stay in the loop</p>
              <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
                Get weekly access to deals, launches, and curated recommendations.
              </h2>
              <p className="max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Subscribe to our newsletter for early access to product drops and exclusive discounts.
              </p>
            </div>

            <form className="space-y-4 rounded-[1.75rem] border border-slate-700 bg-slate-950/80 p-6">
              <label className="sr-only" htmlFor="newsletter-email">
                Enter your email
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Email address"
                className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20"
              />
              <button className="w-full rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300">
                Subscribe now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
