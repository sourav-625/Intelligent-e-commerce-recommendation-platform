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
import { getProducts } from '@/lib/products';

const products = getProducts();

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
