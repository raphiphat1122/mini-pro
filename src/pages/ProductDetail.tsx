import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck, RotateCcw, Minus, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils';
import { showToast } from '../components/Toast';
import { motion } from 'motion/react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) throw new Error(data.error);
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        showToast('Product not found', 'error');
        navigate('/shop');
      });
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 animate-pulse">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="aspect-square rounded-3xl bg-slate-200" />
          <div className="space-y-6">
            <div className="h-10 bg-slate-200 rounded w-3/4" />
            <div className="h-6 bg-slate-200 rounded w-1/4" />
            <div className="h-24 bg-slate-200 rounded" />
            <div className="h-12 bg-slate-200 rounded w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Image Gallery */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="aspect-square overflow-hidden rounded-3xl bg-slate-100 shadow-lg"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="border-b border-slate-100 pb-8">
            <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-4">{product.category}</span>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">{product.name}</h1>
            <div className="mt-4 flex items-center gap-4">
              <p className="text-3xl font-bold text-primary">{formatCurrency(product.price)}</p>
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 text-slate-300" />
                <span className="ml-2 text-sm font-bold text-slate-500">(4.0)</span>
              </div>
            </div>
          </div>

          <div className="py-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-4">Description</h3>
            <p className="text-slate-600 leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="flex items-center rounded-xl border border-slate-200 p-1">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-slate-500 hover:text-primary transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-12 text-center font-bold text-slate-900">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-2 text-slate-500 hover:text-primary transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-slate-900">{product.stock}</span> units available
              </p>
            </div>

            <button
              onClick={() => {
                for(let i=0; i<quantity; i++) addToCart(product);
                showToast(`Added ${quantity} ${product.name} to cart`);
              }}
              disabled={product.stock === 0}
              className="w-full flex items-center justify-center gap-3 rounded-2xl bg-primary py-5 text-lg font-bold text-white shadow-xl shadow-primary/25 hover:bg-primary/90 transition-all disabled:bg-slate-300 disabled:shadow-none"
            >
              <ShoppingCart className="w-6 h-6" />
              Add to Cart
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: Truck, title: "Free Shipping", desc: "Over $100" },
              { icon: RotateCcw, title: "30 Days Return", desc: "Easy returns" },
              { icon: ShieldCheck, title: "Secure Checkout", desc: "100% safe" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50">
                <item.icon className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs font-bold text-slate-900">{item.title}</p>
                  <p className="text-[10px] text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
