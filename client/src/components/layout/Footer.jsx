import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaHeart } from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F0F0F] text-gray-300">
      {/* Main Footer */}
      <div className="container-custom section !pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-lg">
                F
              </div>
              <span className="text-xl font-bold text-white font-[var(--font-family-heading)]">
                Food<span className="text-[var(--color-primary)]">Fusion</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Experience the perfect fusion of flavors from around the world. 
              Premium restaurant ordering at your fingertips.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebookF, href: '#' },
                { icon: FaTwitter, href: '#' },
                { icon: FaInstagram, href: '#' },
                { icon: FaYoutube, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[var(--color-primary)] flex items-center justify-center transition-all duration-300 hover:scale-110"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5 font-[var(--font-family-heading)]">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/menu', label: 'Our Menu' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
                { to: '/menu?category=offers', label: 'Special Offers' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-gray-400 hover:text-[var(--color-primary)] transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5 font-[var(--font-family-heading)]">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <HiLocationMarker className="w-5 h-5 text-[var(--color-primary)] mt-0.5 shrink-0" />
                <span>42 Culinary Street, Foodie Lane,<br />Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <HiPhone className="w-5 h-5 text-[var(--color-primary)] shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <HiMail className="w-5 h-5 text-[var(--color-primary)] shrink-0" />
                <span>hello@foodfusion.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5 font-[var(--font-family-heading)]">Newsletter</h3>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe for exclusive offers and foodie updates.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-gray-500 focus:border-[var(--color-primary)] focus:outline-none transition-colors"
              />
              <button type="submit" className="btn-primary w-full !py-3 text-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {currentYear} FoodFusion. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            Made with <FaHeart className="w-3 h-3 text-[var(--color-primary)]" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
