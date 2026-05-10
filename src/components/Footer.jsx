import React from 'react';
import { motion } from 'framer-motion';
import { 
  Gift, 
  MessageSquare, 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Twitter = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Linkedin = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-24 pb-12 relative overflow-hidden border-t border-white/5">
      {/* Background Decorative Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-emerald-500/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-indigo-500/5 rounded-full blur-[120px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand & Mission */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 gradient-btn rounded-xl flex items-center justify-center text-white shadow-lg">
                <Gift size={24} />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">Reward<span className="text-emerald-500">AI</span></span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Revolutionizing employee engagement through AI-driven rewards, gamified performance tracking, and strategic organizational insights.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, MessageSquare, Globe].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: '#10b981' }}
                  className="p-2.5 bg-white/5 rounded-xl border border-white/10 hover:border-emerald-500/50 transition-all"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-8 text-lg flex items-center gap-2">
              <Zap size={18} className="text-emerald-500" /> Platform
            </h4>
            <ul className="space-y-4">
              {['Features', 'AI Insights', 'Dashboard', 'Pricing', 'Rewards Marketplace'].map((link) => (
                <li key={link}>
                  <Link 
                    to="#" 
                    className="text-sm hover:text-white hover:translate-x-2 transition-all flex items-center gap-2 group"
                  >
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="text-white font-bold mb-8 text-lg flex items-center gap-2">
              <ShieldCheck size={18} className="text-blue-500" /> Company
            </h4>
            <ul className="space-y-4">
              {['About Us', 'Privacy Policy', 'Terms of Service', 'Support Center', 'FAQ'].map((link) => (
                <li key={link}>
                  <Link 
                    to="#" 
                    className="text-sm hover:text-white hover:translate-x-2 transition-all flex items-center gap-2 group"
                  >
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h4 className="text-white font-bold text-lg flex items-center gap-2">
              <Mail size={18} className="text-amber-500" /> Stay Updated
            </h4>
            <p className="text-sm">Join our newsletter to receive the latest AI insights and product updates.</p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-12 text-sm text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 transition-all shadow-lg">
                <Send size={18} />
              </button>
            </form>
            <div className="flex items-center gap-3 text-xs">
              <Globe size={14} className="text-emerald-500" />
              <span>Available globally in 12+ languages.</span>
            </div>
          </div>
        </div>

        {/* Contact Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-y border-white/5 mb-12">
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500 shadow-inner">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Email Us</p>
              <p className="text-sm text-white font-bold">support@rewardai.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 shadow-inner">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Call Us</p>
              <p className="text-sm text-white font-bold">+1 (555) 000-8888</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-all duration-500 shadow-inner">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Office</p>
              <p className="text-sm text-white font-bold">San Francisco, CA</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/5 text-[10px] font-bold uppercase tracking-widest">
          <p>© 2026 RewardAI. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-white transition-colors">GDPR Compliant</Link>
            <Link to="#" className="hover:text-white transition-colors">SOC2 Certified</Link>
            <Link to="#" className="hover:text-white transition-colors">Status: Online</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
