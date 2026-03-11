import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Truck, ShieldCheck, ArrowLeft, CheckCircle, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils';
import { showToast } from '../components/Toast';
import { motion } from 'motion/react';

const Checkout: React.FC = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast('Please login to complete checkout', 'error');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          totalPrice: totalPrice * 1.07,
          items: cart.map(item => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price
          }))
        }),
      });

      if (res.ok) {
        setSuccess(true);
        clearCart();
        showToast('Order placed successfully!');
        setTimeout(() => navigate('/dashboard'), 3000);
      } else {
        const data = await res.json();
        showToast(data.error || 'Checkout failed', 'error');
      }
    } catch (err) {
      showToast('Network error. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="rounded-full bg-emerald-100 p-12 mb-8"
        >
          <CheckCircle className="w-24 h-24 text-emerald-500" />
        </motion.div>
        <h1 className="text-4xl font-black text-slate-900">Thank You!</h1>
        <p className="text-slate-500 mt-4 max-w-md">Your order has been placed successfully. We'll send you a confirmation email with details shortly.</p>
        <div className="mt-10 flex gap-4">
          <Link to="/dashboard" className="rounded-2xl bg-primary px-10 py-4 text-lg font-bold text-white shadow-xl shadow-primary/25 hover:bg-primary/90 transition-all">
            View My Orders
          </Link>
          <Link to="/" className="rounded-2xl bg-slate-100 px-10 py-4 text-lg font-bold text-slate-900 hover:bg-slate-200 transition-all">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link to="/cart" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Cart
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-8">Checkout</h1>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-primary" />
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <input
                    required
                    name="address"
                    className="w-full rounded-xl border-slate-200 bg-white py-3 px-4 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </div>
                <input
                  required
                  name="city"
                  className="w-full rounded-xl border-slate-200 bg-white py-3 px-4 text-sm focus:ring-2 focus:ring-primary outline-none"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                />
                <input
                  required
                  name="zip"
                  className="w-full rounded-xl border-slate-200 bg-white py-3 px-4 text-sm focus:ring-2 focus:ring-primary outline-none"
                  placeholder="ZIP / Postal Code"
                  value={formData.zip}
                  onChange={handleInputChange}
                />
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                Payment Method
              </h2>
              <div className="space-y-4">
                <div className="relative">
                  <input
                    required
                    name="cardNumber"
                    className="w-full rounded-xl border-slate-200 bg-white py-3 px-4 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="Card Number"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
                    <div className="w-8 h-5 bg-slate-100 rounded" />
                    <div className="w-8 h-5 bg-slate-100 rounded" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    name="expiry"
                    className="w-full rounded-xl border-slate-200 bg-white py-3 px-4 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="MM / YY"
                    value={formData.expiry}
                    onChange={handleInputChange}
                  />
                  <input
                    required
                    name="cvv"
                    className="w-full rounded-xl border-slate-200 bg-white py-3 px-4 text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="CVV"
                    value={formData.cvv}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </section>

            <button
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 rounded-2xl bg-primary py-5 text-lg font-bold text-white shadow-xl shadow-primary/25 hover:bg-primary/90 transition-all disabled:bg-slate-300"
              type="submit"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <ShieldCheck className="w-6 h-6" />}
              {loading ? 'Processing...' : `Pay ${formatCurrency(totalPrice * 1.07)}`}
            </button>
          </form>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-slate-50 p-8 border border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Your Order</h2>
            <div className="space-y-4 mb-8">
              {cart.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-white border border-slate-100">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                    <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{formatCurrency(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-200">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span>{formatCurrency(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Shipping</span>
                <span className="text-emerald-600 font-bold">Free</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Tax (7%)</span>
                <span>{formatCurrency(totalPrice * 0.07)}</span>
              </div>
              <div className="flex justify-between items-center pt-4 text-lg font-black text-slate-900">
                <span>Total</span>
                <span className="text-primary">{formatCurrency(totalPrice * 1.07)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
