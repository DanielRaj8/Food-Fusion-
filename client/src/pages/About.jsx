import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaUtensils, FaLeaf, FaAward, FaHandshake } from 'react-icons/fa';
import { HiStar } from 'react-icons/hi';

const team = [
  { name: 'Chef Arjun Kapoor', role: 'Executive Head Chef', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300', bio: '20+ years in international cuisine' },
  { name: 'Priya Menon', role: 'Pastry Chef', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300', bio: 'Award-winning dessert specialist' },
  { name: 'Ravi Sharma', role: 'Sous Chef', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300', bio: 'Master of Indian fusion' },
  { name: 'Sara Khan', role: 'Head Nutritionist', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300', bio: 'Healthy dining expert' },
];

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-hero py-16 sm:py-24">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl sm:text-5xl font-bold text-white font-[var(--font-family-heading)] mb-4">About <span className="gradient-text">FoodFusion</span></h1>
            <p className="text-gray-300 max-w-xl mx-auto">Where culinary tradition meets modern innovation</p>
          </motion.div>
        </div>
      </div>

      {/* Story Section */}
      <section className="section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600" alt="Our restaurant" className="rounded-3xl shadow-2xl w-full aspect-[4/3] object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="badge badge-primary mb-4">🏆 OUR STORY</span>
              <h2 className="section-title">A Journey of <span className="gradient-text">Flavor & Passion</span></h2>
              <p className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mb-6 leading-relaxed">
                Founded in 2020, FoodFusion began with a simple dream — to create a dining experience that transcends boundaries. We bring together the finest culinary traditions from across the globe and fuse them into extraordinary dishes.
              </p>
              <p className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mb-8 leading-relaxed">
                Every dish at FoodFusion tells a story of dedication, creativity, and an unwavering commitment to quality. Our chefs source the freshest ingredients, our recipes are crafted with precision, and our passion for food drives everything we do.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[{ value: '2020', label: 'Founded' }, { value: '50K+', label: 'Customers' }, { value: '4.9', label: 'Rating', icon: HiStar }].map(s => (
                  <div key={s.label} className="text-center">
                    <p className="text-2xl font-bold text-[var(--color-primary)] font-[var(--font-family-heading)] flex items-center justify-center gap-1">{s.icon && <s.icon className="w-5 h-5" />}{s.value}</p>
                    <p className="text-sm text-[var(--color-light-muted)]">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-[var(--color-light-card)] dark:bg-[var(--color-dark-card)]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge badge-primary mb-4">🎯 MISSION & VISION</span>
            <h2 className="section-title">What Drives <span className="gradient-text">Us</span></h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { icon: FaHandshake, title: 'Our Mission', desc: 'To make exceptional dining accessible to everyone. We believe great food should be enjoyed by all, delivered with care and crafted with love.' },
              { icon: FaAward, title: 'Our Vision', desc: 'To become the most loved food platform, inspiring culinary innovation while maintaining the highest standards of quality, freshness, and sustainability.' },
            ].map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card rounded-2xl p-8 text-center card-hover">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-5"><Icon className="w-8 h-8 text-white" /></div>
                <h3 className="text-xl font-bold font-[var(--font-family-heading)] mb-3">{title}</h3>
                <p className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge badge-primary mb-4">💎 VALUES</span>
            <h2 className="section-title">Our Core <span className="gradient-text">Values</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FaLeaf, title: 'Freshness', desc: 'Only the freshest ingredients make it to your plate' },
              { icon: FaUtensils, title: 'Quality', desc: 'Uncompromising standards in every dish we prepare' },
              { icon: FaAward, title: 'Innovation', desc: 'Constantly pushing the boundaries of flavor' },
              { icon: FaHandshake, title: 'Community', desc: 'Supporting local farms and giving back to society' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-6 text-center card-hover">
                <Icon className="w-8 h-8 text-[var(--color-primary)] mx-auto mb-4" />
                <h4 className="font-bold mb-2">{title}</h4>
                <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-[var(--color-light-card)] dark:bg-[var(--color-dark-card)]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge badge-primary mb-4">👨‍🍳 TEAM</span>
            <h2 className="section-title">Meet Our <span className="gradient-text">Team</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl overflow-hidden card-hover group">
                <div className="aspect-square overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-5 text-center">
                  <h4 className="font-bold font-[var(--font-family-heading)]">{member.name}</h4>
                  <p className="text-sm text-[var(--color-primary)] font-medium">{member.role}</p>
                  <p className="text-xs text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mt-1">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-primary relative overflow-hidden">
        <div className="absolute inset-0"><div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" /></div>
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-[var(--font-family-heading)] mb-6">Ready to Taste the Fusion?</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8">Order now and experience the magic of FoodFusion</p>
          <Link to="/menu" className="bg-white text-[var(--color-primary-dark)] px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-colors inline-block">Explore Our Menu</Link>
        </div>
      </section>
    </div>
  );
};

export default About;
