import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import ForgotPassword from '../components/auth/ForgotPassword';
import OTPVerification from '../components/auth/OTPVerification';

const AuthPage = ({ mode }) => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#f8fafc]">
      {/* Left Side: Illustration & Branding */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:w-1/2 bg-gray-900 relative overflow-hidden hidden lg:flex flex-col justify-between p-12"
      >
        <div className="absolute inset-0 z-0">
          <img 
            src="/auth-bg.png" 
            alt="Auth Illustration" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-transparent to-gray-900"></div>
        </div>

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2 no-underline text-white group">
            <div className="w-10 h-10 gradient-btn rounded-xl flex items-center justify-center">
              <Rocket size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight">
              Reward<span className="text-primary-500">AI</span>
            </span>
          </Link>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Empower Your <br />
            <span className="gradient-text">Workforce</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-md">
            Join thousands of organizations using AI to drive motivation and engagement.
          </p>
        </div>

        <div className="relative z-10 flex gap-8 text-gray-500 text-sm">
          <span>© 2026 RewardAI Inc.</span>
          <a href="#" className="hover:text-white no-underline transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white no-underline transition-colors">Terms of Service</a>
        </div>
      </motion.div>

      {/* Right Side: Auth Forms */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-6 md:p-12 lg:p-12 relative overflow-y-auto lg:border-l lg:border-gray-100">
        {/* Mobile Logo */}
        <div className="lg:hidden mb-12 flex justify-center">
          <Link to="/" className="flex items-center gap-2 no-underline text-gray-900">
            <div className="w-10 h-10 gradient-btn rounded-xl flex items-center justify-center text-white">
              <Rocket size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight">
              RewardAI
            </span>
          </Link>
        </div>

        <div className="max-w-lg mx-auto w-full">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-white/20 backdrop-blur-xl"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
          >
            {mode === 'login' && <LoginForm />}
            {mode === 'register' && <RegisterForm />}
            {mode === 'forgot-password' && <ForgotPassword />}
            {mode === 'otp' && <OTPVerification />}
          </motion.div>

          <div className="mt-8 text-center">
            <Link to="/" className="text-gray-500 hover:text-primary-500 no-underline flex items-center justify-center gap-2 text-sm font-medium transition-colors">
              <ArrowLeft size={16} /> Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
