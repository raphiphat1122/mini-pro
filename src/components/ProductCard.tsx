import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Info } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils';
import { motion } from 'motion/react';
import { showToast } from './Toast';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col"
    >
      <div className="aspect-square w-full overflow-hidden rounded-2xl bg-slate-100 relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-sm hover:text-primary transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-sm hover:text-primary transition-colors"
          >
            <Info className="w-5 h-5" />
          </Link>
        </div>
        {product.stock <= 5 && product.stock > 0 && (
          <div className="absolute top-3 left-3">
            <span className="rounded bg-amber-500 px-2 py-1 text-[10px] font-bold uppercase text-white">Low Stock</span>
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="rounded bg-rose-500 px-3 py-1 text-xs font-bold uppercase text-white">Out of Stock</span>
          </div>
        )}
      </div>
      
      <div className="mt-4 flex flex-col flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              <Link to={`/product/${product.id}`}>{product.name}</Link>
            </h3>
            <p className="mt-1 text-xs text-slate-500 uppercase tracking-wider">{product.category}</p>
          </div>
          <p className="text-base font-bold text-slate-900">{formatCurrency(product.price)}</p>
        </div>
        
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => {
              addToCart(product);
              showToast(`Added ${product.name} to cart`);
            }}
            disabled={product.stock === 0}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-xs font-bold text-white transition-all hover:bg-primary/90 disabled:bg-slate-300 disabled:cursor-not-allowed shadow-sm shadow-primary/20"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
          <Link
            to={`/product/${product.id}`}
            className="flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 transition-all hover:bg-slate-50"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
