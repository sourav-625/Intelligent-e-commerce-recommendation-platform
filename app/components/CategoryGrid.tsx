const categories = [
  { id: 'beauty', label: 'Beauty & Wellness', description: 'Soft textures and glow-up essentials.', color: 'from-pink-500 to-rose-500' },
  { id: 'home', label: 'Home & Living', description: 'Decor, kitchen, and daily comfort.', color: 'from-slate-500 to-slate-700' },
  { id: 'gadgets', label: 'Gadgets', description: 'Smart gear for modern living.', color: 'from-cyan-500 to-blue-600' },
  { id: 'accessories', label: 'Accessories', description: 'Fresh accents for every look.', color: 'from-amber-400 to-orange-500' },
];

export default function CategoryGrid() {
  return (
    <section id="categories" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">Shop by category</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Find the right collection for every need.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <article key={category.id} className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60">
              <div className={`mb-6 h-16 w-16 rounded-3xl bg-gradient-to-br ${category.color} shadow-lg shadow-slate-200/50`} />
              <h3 className="text-xl font-semibold text-slate-950">{category.label}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{category.description}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition group-hover:text-emerald-500">
                Explore
                <span aria-hidden="true">→</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
