import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Loader2, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SocialLogin from './SocialLogin';

const RegisterForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      // Persist name keyed by email so AuthContext can retrieve it at login
      if (form.email && form.name) {
        localStorage.setItem(`rewardai_name_${form.email.toLowerCase()}`, form.name.trim());
      }
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    }, 2000);
  };

  if (success) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-10"
      >
        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h3 className="text-3xl font-bold text-gray-900 mb-4">Registration Successful!</h3>
        <p className="text-gray-600">Your account has been created. Redirecting to login...</p>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
        <p className="text-gray-500">Join RewardAI and start earning</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="relative">
          <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-2 block tracking-wider">Full Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Shahanwaj Khan" 
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-white"
            />
          </div>
        </div>

        <div className="relative">
          <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-2 block tracking-wider">Work Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@company.com" 
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-white"
            />
          </div>
        </div>

        <div className="relative">
          <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-2 block tracking-wider">Create Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••" 
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-white"
            />
          </div>
        </div>

        <div className="text-xs text-gray-400 ml-1">
          By signing up, you agree to our <a href="#" className="text-primary-500 font-bold hover:underline">Terms</a> and <a href="#" className="text-primary-500 font-bold hover:underline">Privacy Policy</a>.
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="gradient-btn w-full py-4 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-2 shadow-lg mt-2 disabled:opacity-70"
        >
          {isSubmitting ? <Loader2 className="animate-spin" /> : 'Create Account'}
        </button>
      </form>

      <SocialLogin />

      <div className="mt-10 text-center">
        <p className="text-gray-500 text-sm font-medium">
          Already have an account? <Link to="/login" className="text-primary-500 font-bold hover:text-primary-600 no-underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
