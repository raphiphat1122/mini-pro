import React from 'react';
import { ShoppingBag, Instagram, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 text-primary mb-6">
              <ShoppingBag className="w-6 h-6 font-bold" />
              <h2 className="text-lg font-black tracking-tight text-slate-900">MODERN<span className="text-primary">SHOP</span></h2>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              The new standard of modern e-commerce. Clean, minimal, and premium products for your lifestyle.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Shop</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/shop" className="text-sm text-slate-500 hover:text-primary">New Arrivals</Link></li>
              <li><Link to="/shop" className="text-sm text-slate-500 hover:text-primary">Best Sellers</Link></li>
              <li><Link to="/shop" className="text-sm text-slate-500 hover:text-primary">Sale Items</Link></li>
              <li><Link to="/shop" className="text-sm text-slate-500 hover:text-primary">Collections</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Support</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary">Shipping Policy</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary">Returns & Exchanges</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary">FAQs</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Newsletter</h3>
            <p className="mt-4 text-sm text-slate-500">Subscribe to get special offers and new collection alerts.</p>
            <form className="mt-4 flex gap-2">
              <input
                className="w-full rounded-lg border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:ring-primary"
                placeholder="Email address"
                type="email"
              />
              <button className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-primary/90 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-12 border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">© 2024 ModernShop Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-slate-400 hover:text-primary">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-400 hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
