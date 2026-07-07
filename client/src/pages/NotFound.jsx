import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-8xl sm:text-9xl font-bold gradient-text font-[var(--font-family-heading)] mb-4"
        >
          404
        </motion.div>
        <h1 className="text-2xl sm:text-3xl font-bold font-[var(--font-family-heading)] mb-4">
          Page Not Found
        </h1>
        <p className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mb-8">
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
          <Link to="/menu" className="btn-outline">
            Browse Menu
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
