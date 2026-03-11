import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils';
import { motion, AnimatePresence } from 'motion/react';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-full bg-slate-100 p-12 mb-8"
        >
          <ShoppingBag className="w-24 h-24 text-slate-300" />
        </motion.div>
        <h1 className="text-4xl font-black text-slate-900">Your cart is empty</h1>
        <p className="text-slate-500 mt-4 max-w-md">Looks like you haven't added anything to your cart yet. Explore our collection and find something you love.</p>
        <Link to="/shop" className="mt-10 rounded-2xl bg-primary px-10 py-4 text-lg font-bold text-white shadow-xl shadow-primary/25 hover:bg-primary/90 transition-all">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-12">Shopping Cart</h1>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm"
              >
                <div className="h-32 w-32 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                
                <div className="flex-1 flex flex-col sm:flex-row justify-between w-full gap-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                    <p className="text-sm text-slate-500 uppercase tracking-wider">{item.category}</p>
                    <p className="text-lg font-bold text-primary mt-2">{formatCurrency(item.price)}</p>
                  </div>

                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-4">
                    <div className="flex items-center rounded-xl border border-slate-200 p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 text-slate-500 hover:text-primary transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-bold text-slate-900">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 text-slate-500 hover:text-primary transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center gap-2 text-sm font-bold text-rose-500 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 rounded-3xl bg-white border border-slate-100 p-8 shadow-xl">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 border-b border-slate-100 pb-6">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-bold text-slate-900">{formatCurrency(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-bold text-emerald-600">Free</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax</span>
                <span className="font-bold text-slate-900">{formatCurrency(totalPrice * 0.07)}</span>
              </div>
            </div>

            <div className="py-6 flex justify-between items-center">
              <span className="text-lg font-bold text-slate-900">Total</span>
              <span className="text-2xl font-black text-primary">{formatCurrency(totalPrice * 1.07)}</span>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full flex items-center justify-center gap-3 rounded-2xl bg-primary py-5 text-lg font-bold text-white shadow-xl shadow-primary/25 hover:bg-primary/90 transition-all"
            >
              Checkout
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4" />
              Secure Checkout Powered by ModernShop
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
