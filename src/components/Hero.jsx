import React from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Play, Users, Trophy, TrendingUp } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.png"
          alt="Corporate Office"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white text-sm font-medium mb-6 backdrop-blur-sm border-white/20">
              <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse"></span>
              The Future of Employee Engagement
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              AI-Powered Employee <br />
              <span className="gradient-text">Reward System</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-10 max-w-xl leading-relaxed">
              Boost employee motivation, productivity, and workplace engagement using AI-driven insights and automated recognition.
            </p>

            {/* Glassdoor-style search UI */}
            <div className="glass-dark p-2 rounded-2xl flex flex-col md:flex-row gap-2 max-w-2xl mb-10">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/10">
                <Search className="text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="What feature are you looking for?" 
                  className="bg-transparent border-none outline-none text-white w-full placeholder:text-gray-500"
                />
              </div>
              <button className="gradient-btn px-8 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2">
                Explore Now <ArrowRight size={18} />
              </button>
            </div>

            <div className="flex flex-wrap gap-6">
              <button className="px-8 py-4 bg-white text-gray-900 rounded-xl font-bold transition-all hover:bg-gray-100 flex items-center gap-2">
                Start Free Trial
              </button>
              <button className="px-8 py-4 glass text-white rounded-xl font-bold transition-all hover:bg-white/10 flex items-center gap-2">
                <Play size={20} fill="currentColor" /> Watch Demo
              </button>
            </div>
          </motion.div>

          {/* Floating Stats Cards */}
          <div className="relative hidden lg:block h-[500px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="absolute top-10 right-0 glass-dark p-6 rounded-2xl w-64 floating border-white/10"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary-500/20 rounded-lg text-primary-400">
                  <Trophy size={24} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Top Performer</div>
                  <div className="text-white font-bold">Alex Johnson</div>
                </div>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary-500 w-[85%]"></div>
              </div>
              <div className="mt-2 text-xs text-right text-primary-400">850 Points Earned</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute bottom-20 left-10 glass-dark p-6 rounded-2xl w-72 floating border-white/10"
              style={{ animationDelay: '1.5s' }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-indigo-500/20 rounded-lg text-indigo-400">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Team Productivity</div>
                  <div className="text-white font-bold">+24% This Month</div>
                </div>
              </div>
              <div className="flex -space-x-3 mt-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-gray-800 bg-gray-600 flex items-center justify-center text-[10px] text-white">
                    U{i}
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-gray-800 bg-primary-500 flex items-center justify-center text-[10px] text-white">
                  +12
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-primary-500/10 blur-3xl"
            ></motion.div>
          </div>
        </div>
      </div>

      {/* Wave bottom separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] fill-[#f8fafc]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.05,117,133.32,125.77,202.8,120,269.74,114.49,321.39,56.44,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
