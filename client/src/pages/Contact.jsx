import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker, HiClock } from 'react-icons/hi';
import toast from 'react-hot-toast';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-hero py-16 sm:py-24">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl sm:text-5xl font-bold text-white font-[var(--font-family-heading)] mb-4">Get in <span className="gradient-text">Touch</span></h1>
            <p className="text-gray-300 max-w-xl mx-auto">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
          </motion.div>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold font-[var(--font-family-heading)] mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium mb-2">Your Name</label><input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="John Doe" required /></div>
                  <div><label className="block text-sm font-medium mb-2">Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" placeholder="john@example.com" required /></div>
                </div>
                <div><label className="block text-sm font-medium mb-2">Subject</label><input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-field" placeholder="How can we help?" required /></div>
                <div><label className="block text-sm font-medium mb-2">Message</label><textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} className="input-field resize-none" placeholder="Your message..." required /></div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn-primary w-full !py-4">Send Message</motion.button>
              </form>
            </div>
          </motion.div>

          {/* Info & Map */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-bold text-lg font-[var(--font-family-heading)] mb-4">Contact Information</h3>
              <div className="space-y-4">
                {[
                  { icon: HiLocationMarker, title: 'Address', desc: '42 Culinary Street, Foodie Lane, Mumbai, Maharashtra 400001' },
                  { icon: HiPhone, title: 'Phone', desc: '+91 98765 43210' },
                  { icon: HiMail, title: 'Email', desc: 'hello@foodfusion.com' },
                  { icon: HiClock, title: 'Business Hours', desc: 'Mon - Sun: 10:00 AM - 11:00 PM' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-[var(--color-primary)]" /></div>
                    <div><p className="font-medium text-sm">{title}</p><p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">{desc}</p></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Maps */}
            <div className="glass-card rounded-2xl overflow-hidden h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160984904!2d72.74109995!3d19.0821978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" title="FoodFusion Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
