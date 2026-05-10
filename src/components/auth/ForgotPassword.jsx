import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSent(true);
      setTimeout(() => navigate('/otp'), 2000);
    }, 1500);
  };

  if (sent) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-10"
      >
        <div className="w-20 h-20 bg-blue-100 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h3 className="text-3xl font-bold text-gray-900 mb-4">Reset Email Sent</h3>
        <p className="text-gray-600">We've sent an OTP to your email. Redirecting to verification...</p>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Forgot Password?</h2>
        <p className="text-gray-500">Enter your email to receive an OTP</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="relative">
          <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-2 block tracking-wider">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="email" 
              placeholder="name@company.com" 
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-white"
            />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="gradient-btn w-full py-4 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-2 shadow-lg disabled:opacity-70"
        >
          {isSubmitting ? <Loader2 className="animate-spin" /> : 'Send Reset Link'}
        </button>

        <div className="text-center">
          <Link to="/login" className="text-sm font-bold text-primary-500 hover:text-primary-600 no-underline flex items-center justify-center gap-2">
            <ArrowLeft size={16} /> Back to Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
