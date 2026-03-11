import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { motion } from 'motion/react';

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.slice(0, 4));
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-8"
            >
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">New Collection 2024</span>
                <h1 className="text-5xl font-black leading-[1.1] tracking-tight text-slate-900 sm:text-6xl xl:text-7xl">
                  Discover <span className="text-primary">Modern</span> Elegance
                </h1>
                <p className="max-w-xl text-lg text-slate-600">
                  Experience the new standard of premium quality in our latest minimalist collection. Crafted for those who value simplicity and functionality.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link to="/shop" className="rounded-xl bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all">
                  Shop Now
                </Link>
                <button className="rounded-xl bg-slate-100 px-8 py-4 text-base font-bold text-slate-900 hover:bg-slate-200 transition-all">
                  View Lookbook
                </button>
              </div>
              <div className="flex items-center gap-8 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-2xl font-bold text-slate-900">12k+</p>
                  <p className="text-sm text-slate-500">Products Sold</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">4.9/5</p>
                  <p className="text-sm text-slate-500">Customer Rating</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  alt="Modern interior" 
                  className="h-full w-full object-cover" 
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200" 
                />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-xl hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                        <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                      </div>
                    ))}
                  </div>
                  <p className="text-sm font-medium text-slate-600">Joined by 2k+ others this week</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Truck, title: "Free Shipping", desc: "On orders over $100" },
              { icon: ShieldCheck, title: "Secure Payment", desc: "100% secure checkout" },
              { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
              { icon: Star, title: "Premium Quality", desc: "Crafted with care" }
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm">
                <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{f.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-black tracking-tight text-slate-900">Featured Products</h2>
            <p className="text-slate-500">Our hand-picked selection for this season</p>
          </div>
          <Link to="/shop" className="flex items-center gap-1 text-sm font-bold text-primary hover:underline">
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square w-full rounded-2xl bg-slate-200 mb-4" />
                <div className="h-4 bg-slate-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-slate-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 mb-24">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-12 text-white shadow-2xl lg:px-16 lg:py-20">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-black sm:text-4xl">Premium Leather Goods</h2>
            <p className="mt-4 text-lg text-white/80">
              Our Italian leather collection is hand-stitched for durability and style. Shop the limited edition briefcases and wallets.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <div>
                <p className="text-2xl font-bold">$120.00</p>
                <p className="text-sm opacity-75">Starting from</p>
              </div>
              <Link to="/shop" className="rounded-xl bg-white px-8 py-3 text-sm font-bold text-primary transition-all hover:bg-slate-50">
                Explore Collection
              </Link>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 right-20 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
        </div>
      </section>
    </div>
  );
};

export default Home;
