import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiMail, HiLockClosed, HiEye, HiEyeOff } from 'react-icons/hi';
import { FcGoogle } from 'react-icons/fc';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(user.role === 'admin' ? '/admin' : '/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-20">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero opacity-50 dark:opacity-80" />
      <div className="absolute top-20 right-20 w-96 h-96 bg-[var(--color-primary)] rounded-full opacity-10 blur-[150px]" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-orange-400 rounded-full opacity-10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div className="glass-card rounded-3xl p-8 sm:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-lg">F</div>
              <span className="text-xl font-bold font-[var(--font-family-heading)]">
                Food<span className="text-[var(--color-primary)]">Fusion</span>
              </span>
            </Link>
            <h1 className="text-2xl font-bold font-[var(--font-family-heading)] mb-2">Welcome Back</h1>
            <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">
              Sign in to continue your culinary journey
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-light-muted)]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field !pl-12"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium">Password</label>
                <Link to="/forgot-password" className="text-xs text-[var(--color-primary)] hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-light-muted)]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input-field !pl-12 !pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-light-muted)]"
                >
                  {showPassword ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="btn-primary w-full !py-4 text-base disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </span>
              ) : 'Sign In'}
            </motion.button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--color-light-border)] dark:border-[var(--color-dark-border)]" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 text-sm text-[var(--color-light-muted)] bg-[var(--color-light-card)] dark:bg-[var(--color-dark-card)]">
                  or continue with
                </span>
              </div>
            </div>

            {/* Social Login */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl border-2 border-[var(--color-light-border)] dark:border-[var(--color-dark-border)] hover:border-[var(--color-primary)] transition-colors font-medium text-sm"
            >
              <FcGoogle className="w-5 h-5" />
              Google
            </button>

            {/* Demo credentials */}
            <div className="mt-4 p-4 rounded-2xl bg-[var(--color-primary)]/5 border border-[var(--color-primary)]/10">
              <p className="text-xs font-semibold text-[var(--color-primary)] mb-2">Demo Credentials:</p>
              <p className="text-xs text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">
                Admin: admin@foodfusion.com / admin123<br/>
                User: john@example.com / user123
              </p>
            </div>
          </form>

          {/* Register Link */}
          <p className="text-center mt-6 text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">
            Don't have an account?{' '}
            <Link to="/register" className="text-[var(--color-primary)] font-semibold hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
