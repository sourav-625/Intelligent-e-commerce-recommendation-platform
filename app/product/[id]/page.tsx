import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { getProductById, getProducts } from '@/lib/products';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getProducts()
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-16 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600"
        >
          ← Back to products
        </Link>

        <section className="grid gap-10 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
          <div className="overflow-hidden rounded-[1.5rem] bg-slate-100">
            <img
              src={product.thumbnail ?? 'https://via.placeholder.com/800x800?text=Product'}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">
                {product.category ?? 'Featured product'}
              </p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-900 sm:text-5xl">{product.title}</h1>
              <p className="mt-4 text-lg leading-8 text-slate-600">{product.description}</p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">Price</p>
                  <p className="text-4xl font-bold text-slate-900">${product.price.toFixed(2)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500">Rating</p>
                  <p className="text-lg font-semibold text-slate-900">{product.rating?.toFixed(1) ?? '0.0'} ★</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                  {product.availabilityStatus ?? 'In stock'}
                </span>
                <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                  {product.brand ?? 'Premium brand'}
                </span>
                <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                  {product.stock ?? 0} left
                </span>
              </div>
            </div>

            <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-slate-900">Shipping</p>
                <p className="mt-1 text-sm text-slate-600">{product.shippingInformation ?? 'Ships within 3-5 business days'}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Warranty</p>
                <p className="mt-1 text-sm text-slate-600">{product.warrantyInformation ?? 'Standard warranty included'}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Return policy</p>
                <p className="mt-1 text-sm text-slate-600">{product.returnPolicy ?? 'Easy returns available'}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Reviews</p>
                <p className="mt-1 text-sm text-slate-600">{product.reviews?.length ?? 0} customer reviews</p>
              </div>
            </div>

            <button className="inline-flex w-fit items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400">
              Add to cart
            </button>
          </div>
        </section>

        <section>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">Frequently bought together</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900">Customers also loved these picks</h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
