import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const dummyProducts = [
  { id: 1, title: "Linen Summer Minimal Dress", category: "Dresses", price: 4950, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80", isNew: true },
  { id: 2, title: "Classic Cotton Oversized Top", category: "Tops", price: 3200, image: "https://images.unsplash.com/photo-1534126511673-b6899657816a?auto=format&fit=crop&w=600&q=80", isNew: false },
  { id: 3, title: "Tailored High-Waist Trousers", category: "Pants", price: 5400, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80", isNew: true },
  { id: 4, title: "Elegant Evening Wrap Blouse", category: "Tops", price: 3850, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80", isNew: false }
];

export default function Home() {
  return (
    <div className="bg-min-h-screen selection:bg-brand-accent selection:text-brand-primary">
      {/* Top Bar */}
      <div className="bg-brand-primary text-white font-body text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-center py-2.5 px-4 font-medium">
        Islandwide Delivery within 2-4 Days | Shop Jinadari
      </div>

      <Navbar />
      
      <HeroSection />

      {/* Main Grid Content */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <span className="font-body text-xs tracking-[0.3em] text-brand-muted uppercase block mb-3 font-semibold">
            Curated Collections
          </span>
          <h2 className="font-heading text-3xl md:text-4xl text-brand-primary font-bold tracking-wide inline-block relative pb-4">
            New Arrivals
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-brand-accent"></span>
          </h2>
        </div>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-16">
          {dummyProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}