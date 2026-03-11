import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingBag, Users, Package, TrendingUp, 
  Clock, CheckCircle, XCircle, ChevronRight, Plus, Trash2, Edit
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Order, Product } from '../types';
import { formatCurrency, cn } from '../utils';
import { showToast } from '../components/Toast';
import { motion } from 'motion/react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'stats'>('orders');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const ordersRes = await fetch(`/api/orders?userId=${user.id}&role=${user.role}`);
        const ordersData = await ordersRes.json();
        setOrders(ordersData);

        if (user.role === 'admin') {
          const productsRes = await fetch('/api/products');
          const productsData = await productsRes.json();
          setProducts(productsData);

          const statsRes = await fetch('/api/stats');
          const statsData = await statsRes.json();
          setStats(statsData);
        }
      } catch (err) {
        showToast('Failed to fetch dashboard data', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, navigate]);

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

  const isAdmin = user?.role === 'admin';

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">
              {isAdmin ? 'Admin Dashboard' : 'My Account'}
            </h1>
            <p className="text-slate-500 mt-1">Welcome back, {user?.username}</p>
          </div>
          {isAdmin && (
            <button className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
              <Plus className="w-5 h-5" />
              Add Product
            </button>
          )}
        </div>

        {isAdmin && stats && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total Revenue', value: formatCurrency(stats.totalRevenue), icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'text-amber-600', bg: 'bg-amber-50' },
              { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            ].map((stat, i) => (
              <div key={i} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className={cn("p-3 rounded-2xl", stat.bg, stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Nav */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0">
              <button
                onClick={() => setActiveTab('orders')}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
                  activeTab === 'orders' ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <ShoppingBag className="w-5 h-5" />
                {isAdmin ? 'All Orders' : 'My Orders'}
              </button>
              {isAdmin && (
                <>
                  <button
                    onClick={() => setActiveTab('products')}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
                      activeTab === 'products' ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    <Package className="w-5 h-5" />
                    Inventory
                  </button>
                  <button
                    onClick={() => setActiveTab('stats')}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
                      activeTab === 'stats' ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    Analytics
                  </button>
                </>
              )}
            </nav>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'orders' && (
              <div className="space-y-6">
                {orders.length === 0 ? (
                  <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-slate-200">
                    <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500 font-medium">No orders found yet.</p>
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-100">
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Order ID</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Date</th>
                            {isAdmin && <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Customer</th>}
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Total</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {orders.map(order => (
                            <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                              <td className="px-6 py-4 text-sm font-bold text-slate-900">#{order.id.toString().padStart(5, '0')}</td>
                              <td className="px-6 py-4 text-sm text-slate-600">{new Date(order.created_at).toLocaleDateString()}</td>
                              {isAdmin && <td className="px-6 py-4 text-sm text-slate-600">{order.user_id}</td>}
                              <td className="px-6 py-4 text-sm font-bold text-slate-900">{formatCurrency(order.total_price)}</td>
                              <td className="px-6 py-4">
                                <span className={cn(
                                  "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                  order.status === 'completed' ? "bg-emerald-100 text-emerald-700" :
                                  order.status === 'pending' ? "bg-amber-100 text-amber-700" :
                                  "bg-slate-100 text-slate-700"
                                )}>
                                  {order.status === 'completed' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                                  {order.status}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <button className="text-primary hover:text-primary/80 transition-colors">
                                  <ChevronRight className="w-5 h-5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'products' && isAdmin && (
              <div className="grid grid-cols-1 gap-4">
                {products.map(product => (
                  <div key={product.id} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover" />
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900">{product.name}</h4>
                      <p className="text-xs text-slate-500">{product.category} • {formatCurrency(product.price)}</p>
                    </div>
                    <div className="flex items-center gap-6 px-4">
                      <div className="text-right">
                        <p className="text-xs font-bold text-slate-400 uppercase">Stock</p>
                        <p className={cn("text-sm font-bold", product.stock < 10 ? "text-rose-500" : "text-slate-900")}>{product.stock}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 text-slate-400 hover:text-primary transition-colors"><Edit className="w-5 h-5" /></button>
                        <button className="p-2 text-slate-400 hover:text-rose-500 transition-colors"><Trash2 className="w-5 h-5" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'stats' && isAdmin && (
              <div className="p-12 text-center bg-white rounded-3xl border border-slate-100 shadow-sm">
                <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900">Analytics Coming Soon</h3>
                <p className="text-slate-500 mt-2">We are working on detailed sales charts and customer insights.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
