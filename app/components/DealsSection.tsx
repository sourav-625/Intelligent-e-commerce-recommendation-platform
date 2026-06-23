const deals = [
  { id: 1, discount: '20% off', title: 'Decorative Pillow', image: 'https://via.placeholder.com/500x500?text=Pillow' },
  { id: 2, discount: '15% off', title: 'Kitchen Cutter', image: 'https://via.placeholder.com/500x500?text=Cutter' },
  { id: 3, discount: '30% off', title: 'Digital Scale', image: 'https://via.placeholder.com/500x500?text=Scale' },
  { id: 4, discount: '10% off', title: 'Water Bottle', image: 'https://via.placeholder.com/500x500?text=Bottle' },
];

export default function DealsSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">Deals of the month</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Save on products customers love.
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {deals.map((deal) => (
            <article key={deal.id} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative overflow-hidden bg-slate-100">
                <img src={deal.image} alt={deal.title} className="h-72 w-full object-cover transition duration-500 hover:scale-105" />
                <div className="absolute left-4 top-4 rounded-full bg-emerald-500 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-emerald-500/30">
                  {deal.discount}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">{deal.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
