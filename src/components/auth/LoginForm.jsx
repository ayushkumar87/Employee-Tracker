import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import SocialLogin from './SocialLogin';

const LoginForm = () => {
  const [type, setType] = useState('employee'); // employee or admin
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    try {
      await login(email, password, type);
      navigate('/dashboard'); // Redirect to dashboard after success
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
        <p className="text-gray-500">Sign in to manage your rewards</p>
      </div>

      {/* Role Toggle */}
      <div className="flex p-1 bg-gray-100 rounded-2xl mb-8">
        <button
          onClick={() => setType('employee')}
          className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${
            type === 'employee' ? 'bg-white text-primary-500 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Employee
        </button>
        <button
          onClick={() => setType('admin')}
          className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${
            type === 'admin' ? 'bg-white text-primary-500 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Admin
        </button>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 text-red-500 p-4 rounded-xl text-sm font-medium mb-6 border border-red-100"
        >
          {error}
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="relative">
          <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-2 block tracking-wider">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com" 
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-white"
            />
          </div>
        </div>

        <div className="relative">
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1 block tracking-wider">Password</label>
            <Link to="/forgot-password" size="sm" className="text-xs font-bold text-primary-500 hover:text-primary-600 no-underline">Forgot Password?</Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type={showPassword ? 'text' : 'password'} 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              required
              className="w-full pl-12 pr-12 py-4 rounded-2xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-white"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-1">
          <input type="checkbox" id="remember" className="rounded border-gray-300 text-primary-500 focus:ring-primary-500" />
          <label htmlFor="remember" className="text-sm text-gray-500 font-medium cursor-pointer select-none">Remember me for 30 days</label>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="gradient-btn w-full py-4 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-2 shadow-lg mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? <Loader2 className="animate-spin" /> : 'Sign In'}
        </button>
      </form>

      <SocialLogin />

      <div className="mt-10 text-center">
        <p className="text-gray-500 text-sm font-medium">
          New to RewardAI? <Link to="/register" className="text-primary-500 font-bold hover:text-primary-600 no-underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
