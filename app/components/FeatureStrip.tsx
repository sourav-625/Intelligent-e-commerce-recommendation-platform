const features = [
  {
    label: "Fast delivery",
    description: "Same day dispatch on orders over $50.",
    icon: "🚚",
  },
  {
    label: "Secure payments",
    description: "Pay online or on delivery with confidence.",
    icon: "💳",
  },
  {
    label: "24/7 support",
    description: "Always available for order help.",
    icon: "🎧",
  },
];

export default function FeatureStrip() {
  return (
    <section className="border-t border-b border-slate-200 bg-white py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
        {features.map((feature) => (
          <div key={feature.label} className="flex items-start gap-4 px-6 py-6 text-slate-700 sm:px-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-xl">
              {feature.icon}
            </span>
            <div>
              <h3 className="text-base font-semibold text-slate-900">{feature.label}</h3>
              <p className="mt-1 text-sm text-slate-600">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
