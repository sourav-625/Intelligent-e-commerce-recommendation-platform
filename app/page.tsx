import Banner from '@/components/Banner';
import CategoryGrid from '@/components/CategoryGrid';
import DealsSection from '@/components/DealsSection';
import FeatureStrip from '@/components/FeatureStrip';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import Navbar from '@/components/Navbar';
import NewsletterSection from '@/components/NewsletterSection';
import ProductGrid from '@/components/ProductGrid';
import SearchBar from '@/components/SearchBar';
import type { Product } from '@/types/product';
import productsData from '@/data/products.json';

const products: Product[] = (productsData.products || []).map((p: any) => ({
  id: p.id,
  title: p.title,
  description: p.description,
  price: p.price,
  discountPercentage: p.discountPercentage,
  rating: p.rating,
  thumbnail: p.thumbnail ?? (p.images && p.images[0]) ?? undefined,
}));

export default function Home() {
  return (
    <main className="bg-slate-50 text-slate-950">
      <Navbar />
      <HeroSection />
      <SearchBar />
      <FeatureStrip />
      <CategoryGrid />
      <Banner />
      <ProductGrid products={products} />
      <DealsSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
