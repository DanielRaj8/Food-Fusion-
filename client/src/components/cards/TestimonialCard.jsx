import { motion } from 'framer-motion';
import { HiStar } from 'react-icons/hi';
import { FaQuoteLeft } from 'react-icons/fa';

const TestimonialCard = ({ testimonial, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card rounded-2xl p-6 card-hover relative"
    >
      <FaQuoteLeft className="text-[var(--color-primary)] opacity-20 text-3xl mb-4" />
      
      <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mb-5 leading-relaxed">
        "{testimonial.comment}"
      </p>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <HiStar
            key={i}
            className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
          />
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-semibold text-sm">{testimonial.name}</h4>
          <p className="text-xs text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">
            {testimonial.role || 'Food Lover'}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
