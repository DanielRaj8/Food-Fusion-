import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiUser, HiClipboardList, HiHeart, HiLocationMarker, HiCog, HiLogout, HiMail, HiPhone } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const tabs = [
  { id: 'profile', label: 'Profile', icon: HiUser },
  { id: 'orders', label: 'Orders', icon: HiClipboardList },
  { id: 'wishlist', label: 'Wishlist', icon: HiHeart },
  { id: 'addresses', label: 'Addresses', icon: HiLocationMarker },
  { id: 'settings', label: 'Settings', icon: HiCog },
];

// Sample order data for display
const sampleOrders = [
  { _id: 'ORD001', items: [{ name: 'Truffle Mushroom Pizza', quantity: 1, price: 467 }, { name: 'Iced Caramel Macchiato', quantity: 2, price: 249 }], totalPrice: 1012, status: 'delivered', createdAt: '2026-07-05T10:30:00Z' },
  { _id: 'ORD002', items: [{ name: 'Butter Chicken', quantity: 1, price: 359 }, { name: 'Hyderabadi Biryani', quantity: 1, price: 427 }], totalPrice: 825, status: 'preparing', createdAt: '2026-07-07T12:00:00Z' },
  { _id: 'ORD003', items: [{ name: 'Dragon Roll', quantity: 2, price: 699 }], totalPrice: 1467, status: 'pending', createdAt: '2026-07-07T14:00:00Z' },
];

const statusColors = {
  pending: 'badge-warning', confirmed: 'badge-primary', preparing: 'badge-primary',
  'out-for-delivery': 'badge-primary', delivered: 'badge-success', cancelled: 'badge-error',
};

const Dashboard = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'profile';
  const [activeTab, setActiveTab] = useState(initialTab);
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(profileForm);
      toast.success('Profile updated!');
      setEditMode(false);
    } catch (err) {
      toast.error('Update failed');
    }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="min-h-screen py-8">
      <div className="container-custom">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">{user?.name?.charAt(0).toUpperCase()}</div>
                <h3 className="font-bold text-lg">{user?.name}</h3>
                <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">{user?.email}</p>
              </div>
              <nav className="space-y-1">
                {tabs.map(tab => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${activeTab === tab.id ? 'gradient-primary text-white' : 'hover:bg-[rgba(249,115,22,0.05)]'}`}>
                    <tab.icon className="w-5 h-5" /> {tab.label}
                  </button>
                ))}
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all text-left">
                  <HiLogout className="w-5 h-5" /> Logout
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-3">
            {/* Profile */}
            {activeTab === 'profile' && (
              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold font-[var(--font-family-heading)]">My Profile</h2>
                  <button onClick={() => setEditMode(!editMode)} className="btn-outline !py-2 !px-4 text-sm">{editMode ? 'Cancel' : 'Edit'}</button>
                </div>
                {editMode ? (
                  <form onSubmit={handleProfileUpdate} className="space-y-4 max-w-lg">
                    <div><label className="block text-sm font-medium mb-2">Name</label><input type="text" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} className="input-field" /></div>
                    <div><label className="block text-sm font-medium mb-2">Email</label><input type="email" value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} className="input-field" /></div>
                    <div><label className="block text-sm font-medium mb-2">Phone</label><input type="tel" value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} className="input-field" /></div>
                    <button type="submit" className="btn-primary">Save Changes</button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-[var(--color-light-surface)] dark:bg-[var(--color-dark-surface)]"><HiUser className="text-[var(--color-primary)] w-5 h-5" /><div><p className="text-xs text-[var(--color-light-muted)]">Name</p><p className="font-medium">{user?.name}</p></div></div>
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-[var(--color-light-surface)] dark:bg-[var(--color-dark-surface)]"><HiMail className="text-[var(--color-primary)] w-5 h-5" /><div><p className="text-xs text-[var(--color-light-muted)]">Email</p><p className="font-medium">{user?.email}</p></div></div>
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-[var(--color-light-surface)] dark:bg-[var(--color-dark-surface)]"><HiPhone className="text-[var(--color-primary)] w-5 h-5" /><div><p className="text-xs text-[var(--color-light-muted)]">Phone</p><p className="font-medium">{user?.phone || 'Not set'}</p></div></div>
                  </div>
                )}
              </div>
            )}

            {/* Orders */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-[var(--font-family-heading)] mb-4">Order History</h2>
                {sampleOrders.map(order => (
                  <div key={order._id} className="glass-card rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div><p className="font-bold">#{order._id}</p><p className="text-xs text-[var(--color-light-muted)]">{new Date(order.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</p></div>
                      <span className={`badge ${statusColors[order.status]}`}>{order.status}</span>
                    </div>
                    <div className="space-y-2 mb-4">
                      {order.items.map((item, i) => (<div key={i} className="flex justify-between text-sm"><span>{item.name} x{item.quantity}</span><span>₹{item.price * item.quantity}</span></div>))}
                    </div>
                    <div className="border-t border-[var(--color-light-border)] dark:border-[var(--color-dark-border)] pt-3 flex justify-between font-bold"><span>Total</span><span className="text-[var(--color-primary)]">₹{order.totalPrice}</span></div>
                  </div>
                ))}
              </div>
            )}

            {/* Wishlist */}
            {activeTab === 'wishlist' && (
              <div>
                <h2 className="text-xl font-bold font-[var(--font-family-heading)] mb-4">My Wishlist</h2>
                <div className="glass-card rounded-2xl p-12 text-center">
                  <HiHeart className="w-16 h-16 text-[var(--color-light-muted)] mx-auto mb-4" />
                  <p className="font-medium mb-2">Your wishlist is empty</p>
                  <p className="text-sm text-[var(--color-light-muted)] mb-6">Save your favorite dishes here</p>
                  <button onClick={() => navigate('/menu')} className="btn-primary">Browse Menu</button>
                </div>
              </div>
            )}

            {/* Addresses */}
            {activeTab === 'addresses' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold font-[var(--font-family-heading)]">Saved Addresses</h2>
                  <button className="btn-primary !py-2 !px-4 text-sm">Add Address</button>
                </div>
                {user?.addresses?.length > 0 ? user.addresses.map((addr, i) => (
                  <div key={i} className="glass-card rounded-2xl p-6 mb-4">
                    <div className="flex items-start justify-between"><div><span className="badge badge-primary mb-2">{addr.label}</span><p className="text-sm">{addr.street}, {addr.city}, {addr.state} - {addr.zipCode}</p></div></div>
                  </div>
                )) : (
                  <div className="glass-card rounded-2xl p-12 text-center">
                    <HiLocationMarker className="w-16 h-16 text-[var(--color-light-muted)] mx-auto mb-4" />
                    <p className="font-medium mb-2">No saved addresses</p>
                    <p className="text-sm text-[var(--color-light-muted)]">Add an address for faster checkout</p>
                  </div>
                )}
              </div>
            )}

            {/* Settings */}
            {activeTab === 'settings' && (
              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <h2 className="text-xl font-bold font-[var(--font-family-heading)] mb-6">Account Settings</h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-light-surface)] dark:bg-[var(--color-dark-surface)]">
                    <div><p className="font-medium">Email Notifications</p><p className="text-sm text-[var(--color-light-muted)]">Receive order updates via email</p></div>
                    <label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" defaultChecked className="sr-only peer" /><div className="w-11 h-6 bg-gray-200 peer-checked:bg-[var(--color-primary)] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" /></label>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-light-surface)] dark:bg-[var(--color-dark-surface)]">
                    <div><p className="font-medium">SMS Notifications</p><p className="text-sm text-[var(--color-light-muted)]">Get delivery updates on your phone</p></div>
                    <label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" className="sr-only peer" /><div className="w-11 h-6 bg-gray-200 peer-checked:bg-[var(--color-primary)] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" /></label>
                  </div>
                  <button className="text-red-500 text-sm hover:underline">Delete Account</button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
