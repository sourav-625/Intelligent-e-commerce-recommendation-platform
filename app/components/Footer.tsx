export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-3 sm:px-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">ShopHub</h2>
          <p className="max-w-sm text-sm leading-6 text-slate-400">
            A polished ecommerce storefront built with modern React and Tailwind design.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href="#products" className="transition hover:text-white">
                  Products
                </a>
              </li>
              <li>
                <a href="#categories" className="transition hover:text-white">
                  Categories
                </a>
              </li>
              <li>
                <a href="/about" className="transition hover:text-white">
                  About
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Support
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href="/contact" className="transition hover:text-white">
                  Contact us
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Shipping
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Returns
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 bg-slate-950/80 px-6 py-6 text-center text-sm text-slate-500 sm:px-8">
        © {new Date().getFullYear()} ShopHub. All rights reserved.
      </div>
    </footer>
  );
}
