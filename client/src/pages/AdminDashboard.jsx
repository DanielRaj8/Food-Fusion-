import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiUsers, HiShoppingBag, HiCurrencyRupee, HiClock, HiTrendingUp, HiPencil, HiTrash, HiPlus, HiSearch } from 'react-icons/hi';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

// Sample data
const statsData = [
  { title: 'Total Revenue', value: '₹2,45,890', change: '+12%', icon: HiCurrencyRupee, color: 'from-orange-500 to-orange-600' },
  { title: 'Total Orders', value: '1,234', change: '+8%', icon: HiShoppingBag, color: 'from-blue-500 to-blue-600' },
  { title: 'Total Customers', value: '856', change: '+15%', icon: HiUsers, color: 'from-green-500 to-green-600' },
  { title: 'Pending Orders', value: '23', change: '-5%', icon: HiClock, color: 'from-purple-500 to-purple-600' },
];

const recentOrders = [
  { id: 'ORD-1234', customer: 'Priya Sharma', items: 3, total: 1250, status: 'delivered', date: '07 Jul 2026' },
  { id: 'ORD-1235', customer: 'Rahul Patel', items: 2, total: 890, status: 'preparing', date: '07 Jul 2026' },
  { id: 'ORD-1236', customer: 'Anita Desai', items: 1, total: 549, status: 'pending', date: '07 Jul 2026' },
  { id: 'ORD-1237', customer: 'Vikram Singh', items: 4, total: 1680, status: 'out-for-delivery', date: '06 Jul 2026' },
  { id: 'ORD-1238', customer: 'Meera Nair', items: 2, total: 628, status: 'delivered', date: '06 Jul 2026' },
];

const sampleFoods = [
  { _id: '1', name: 'Truffle Mushroom Pizza', category: 'Pizza', price: 549, rating: 4.9, isAvailable: true },
  { _id: '2', name: 'Dragon Roll', category: 'Sushi', price: 699, rating: 4.8, isAvailable: true },
  { _id: '3', name: 'Butter Chicken', category: 'Indian', price: 399, rating: 4.8, isAvailable: true },
  { _id: '4', name: 'Classic Smash Burger', category: 'Burgers', price: 299, rating: 4.8, isAvailable: false },
  { _id: '5', name: 'Molten Lava Cake', category: 'Desserts', price: 349, rating: 4.9, isAvailable: true },
];

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700', confirmed: 'bg-blue-100 text-blue-700', preparing: 'bg-indigo-100 text-indigo-700',
  'out-for-delivery': 'bg-purple-100 text-purple-700', delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700',
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Chart data
  const revenueChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{
      label: 'Revenue (₹)',
      data: [28000, 35000, 32000, 42000, 38000, 45000, 52000],
      backgroundColor: 'rgba(249, 115, 22, 0.8)',
      borderRadius: 8,
      borderSkipped: false,
    }],
  };

  const orderStatusChart = {
    labels: ['Delivered', 'Preparing', 'Pending', 'Cancelled'],
    datasets: [{
      data: [65, 20, 10, 5],
      backgroundColor: ['#22C55E', '#3B82F6', '#EAB308', '#EF4444'],
      borderWidth: 0,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { color: 'rgba(148, 163, 184, 0.1)' }, ticks: { color: '#94A3B8' } },
      x: { grid: { display: false }, ticks: { color: '#94A3B8' } },
    },
  };

  const adminTabs = [
    { id: 'dashboard', label: '📊 Dashboard' },
    { id: 'foods', label: '🍕 Menu' },
    { id: 'orders', label: '📦 Orders' },
    { id: 'users', label: '👥 Users' },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-[var(--font-family-heading)]">Admin <span className="gradient-text">Dashboard</span></h1>
            <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">Welcome back, Admin</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {adminTabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'gradient-primary text-white shadow-lg' : 'glass-card hover:border-[var(--color-primary)]'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {statsData.map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-6">
                  <div className="flex items-start justify-between">
                    <div><p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mb-1">{stat.title}</p><p className="text-2xl font-bold font-[var(--font-family-heading)]">{stat.value}</p></div>
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}><stat.icon className="w-6 h-6 text-white" /></div>
                  </div>
                  <div className="flex items-center gap-1 mt-3"><HiTrendingUp className="w-4 h-4 text-green-500" /><span className="text-sm font-medium text-green-500">{stat.change}</span><span className="text-xs text-[var(--color-light-muted)]">vs last month</span></div>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 glass-card rounded-2xl p-6">
                <h3 className="font-bold text-lg font-[var(--font-family-heading)] mb-6">Revenue Overview</h3>
                <div className="h-[300px]"><Bar data={revenueChartData} options={chartOptions} /></div>
              </div>
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-bold text-lg font-[var(--font-family-heading)] mb-6">Order Status</h3>
                <div className="h-[250px] flex items-center justify-center"><Doughnut data={orderStatusChart} options={{ ...chartOptions, scales: undefined, plugins: { legend: { position: 'bottom', labels: { padding: 15, usePointStyle: true } } } }} /></div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-bold text-lg font-[var(--font-family-heading)] mb-6">Recent Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-[var(--color-light-border)] dark:border-[var(--color-dark-border)]">
                    <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Order ID</th>
                    <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Customer</th>
                    <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Items</th>
                    <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Total</th>
                    <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Status</th>
                    <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Date</th>
                  </tr></thead>
                  <tbody>
                    {recentOrders.map(order => (
                      <tr key={order.id} className="border-b border-[var(--color-light-border)] dark:border-[var(--color-dark-border)] last:border-0 hover:bg-[rgba(249,115,22,0.02)]">
                        <td className="py-4 px-2 font-medium">{order.id}</td>
                        <td className="py-4 px-2">{order.customer}</td>
                        <td className="py-4 px-2">{order.items}</td>
                        <td className="py-4 px-2 font-semibold">₹{order.total}</td>
                        <td className="py-4 px-2"><span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[order.status]}`}>{order.status.replace('-', ' ')}</span></td>
                        <td className="py-4 px-2 text-[var(--color-light-muted)]">{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Foods Tab */}
        {activeTab === 'foods' && (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg font-[var(--font-family-heading)]">Manage Menu</h3>
              <button className="btn-primary !py-2.5 !px-5 text-sm"><HiPlus className="w-4 h-4" /> Add Food</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-[var(--color-light-border)] dark:border-[var(--color-dark-border)]">
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Name</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Category</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Price</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Rating</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Status</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Actions</th>
                </tr></thead>
                <tbody>
                  {sampleFoods.map(food => (
                    <tr key={food._id} className="border-b border-[var(--color-light-border)] dark:border-[var(--color-dark-border)] last:border-0 hover:bg-[rgba(249,115,22,0.02)]">
                      <td className="py-4 px-2 font-medium">{food.name}</td>
                      <td className="py-4 px-2">{food.category}</td>
                      <td className="py-4 px-2 font-semibold">₹{food.price}</td>
                      <td className="py-4 px-2">⭐ {food.rating}</td>
                      <td className="py-4 px-2"><span className={`badge ${food.isAvailable ? 'badge-success' : 'badge-error'}`}>{food.isAvailable ? 'Available' : 'Unavailable'}</span></td>
                      <td className="py-4 px-2"><div className="flex gap-2"><button className="p-2 rounded-lg hover:bg-blue-50 text-blue-500"><HiPencil /></button><button className="p-2 rounded-lg hover:bg-red-50 text-red-500"><HiTrash /></button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg font-[var(--font-family-heading)]">Manage Orders</h3>
              <div className="relative"><HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-light-muted)] w-4 h-4" /><input type="text" placeholder="Search orders..." className="input-field !py-2.5 !pl-10 w-64 text-sm" /></div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-[var(--color-light-border)] dark:border-[var(--color-dark-border)]">
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Order ID</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Customer</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Total</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Status</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Update</th>
                </tr></thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order.id} className="border-b border-[var(--color-light-border)] dark:border-[var(--color-dark-border)] last:border-0">
                      <td className="py-4 px-2 font-medium">{order.id}</td>
                      <td className="py-4 px-2">{order.customer}</td>
                      <td className="py-4 px-2 font-semibold">₹{order.total}</td>
                      <td className="py-4 px-2"><span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[order.status]}`}>{order.status.replace('-', ' ')}</span></td>
                      <td className="py-4 px-2"><select className="input-field !py-1.5 !px-3 text-xs w-auto"><option>pending</option><option>confirmed</option><option>preparing</option><option>out-for-delivery</option><option>delivered</option><option>cancelled</option></select></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-bold text-lg font-[var(--font-family-heading)] mb-6">Manage Users</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-[var(--color-light-border)] dark:border-[var(--color-dark-border)]">
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Name</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Email</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Role</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Joined</th>
                  <th className="text-left py-3 px-2 text-[var(--color-light-muted)] font-medium">Actions</th>
                </tr></thead>
                <tbody>
                  {[{ name: 'Admin', email: 'admin@foodfusion.com', role: 'admin', date: '01 Jan 2026' }, { name: 'John Doe', email: 'john@example.com', role: 'user', date: '15 Mar 2026' }, { name: 'Priya Sharma', email: 'priya@example.com', role: 'user', date: '20 Apr 2026' }].map((u, i) => (
                    <tr key={i} className="border-b border-[var(--color-light-border)] dark:border-[var(--color-dark-border)] last:border-0">
                      <td className="py-4 px-2"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold">{u.name[0]}</div><span className="font-medium">{u.name}</span></div></td>
                      <td className="py-4 px-2 text-[var(--color-light-muted)]">{u.email}</td>
                      <td className="py-4 px-2"><span className={`badge ${u.role === 'admin' ? 'badge-primary' : 'badge-success'}`}>{u.role}</span></td>
                      <td className="py-4 px-2 text-[var(--color-light-muted)]">{u.date}</td>
                      <td className="py-4 px-2"><button className="p-2 rounded-lg hover:bg-blue-50 text-blue-500"><HiPencil /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
