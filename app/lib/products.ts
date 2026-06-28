import productsData from '@/data/products.json';
import type { Product } from '@/types/product';

export function getProducts(): Product[] {
  return (productsData.products || []).map((product: any) => ({
    id: product.id,
    title: product.title,
    description: product.description,
    price: product.price,
    discountPercentage: product.discountPercentage,
    rating: product.rating,
    stock: product.stock,
    brand: product.brand,
    category: product.category,
    tags: product.tags,
    thumbnail: product.thumbnail ?? (product.images && product.images[0]) ?? undefined,
    images: product.images ?? [],
    shippingInformation: product.shippingInformation,
    warrantyInformation: product.warrantyInformation,
    availabilityStatus: product.availabilityStatus,
    returnPolicy: product.returnPolicy,
    reviews: product.reviews ?? [],
  }));
}

export function getProductById(id: string | number): Product | undefined {
  const parsedId = typeof id === 'string' ? Number(id) : id;
  return getProducts().find((product) => product.id === parsedId);
}
