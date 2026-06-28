'use client';

import { useRouter } from 'next/navigation';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();

  const handleViewProduct = () => {
    router.push(`/product/${product.id}`);
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleViewProduct}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handleViewProduct();
        }
      }}
      className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative overflow-hidden bg-slate-100">
        <img
          src={product.thumbnail ?? 'https://via.placeholder.com/400x400?text=Product'}
          alt={product.title}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.discountPercentage ? (
          <div className="absolute left-4 top-4 rounded-full bg-emerald-500 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-lg shadow-emerald-500/20">
            {Math.round(product.discountPercentage)}% off
          </div>
        ) : null}
      </div>

      <div className="space-y-4 p-6">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-slate-900">{product.title}</h3>
          <p className="overflow-hidden text-ellipsis text-sm leading-6 text-slate-600">{product.description}</p>
        </div>

        <div className="flex items-center justify-between gap-4 text-slate-900">
          <div>
            <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
            {product.rating ? (
              <p className="text-sm text-slate-500">{product.rating.toFixed(1)} ★</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={(event) => event.stopPropagation()}
            className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
