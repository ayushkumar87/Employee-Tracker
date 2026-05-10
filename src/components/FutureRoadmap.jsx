import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  ScanFace, 
  BrainCircuit, 
  Smartphone, 
  TrendingUp, 
  HeartPulse,
  Zap,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const roadmapItems = [
  {
    title: 'Blockchain Reward Security',
    desc: 'Implementing decentralized ledger technology to ensure immutable reward transactions and zero-fraud redemption.',
    icon: ShieldCheck,
    phase: 'Q3 2026',
    color: 'emerald',
    glow: 'shadow-emerald-500/20'
  },
  {
    title: 'Face Recognition Attendance',
    desc: 'Seamless, biometric-based check-ins using advanced facial recognition for 100% accurate attendance tracking.',
    icon: ScanFace,
    phase: 'Q4 2026',
    color: 'blue',
    glow: 'shadow-blue-500/20'
  },
  {
    title: 'Advanced AI Analytics',
    desc: 'Deep neural networks to predict turnover risk and suggest proactive organizational culture pivots.',
    icon: BrainCircuit,
    phase: 'Q1 2027',
    color: 'indigo',
    glow: 'shadow-indigo-500/20'
  },
  {
    title: 'Native Mobile Experience',
    desc: 'Full-featured iOS and Android applications with real-time push notifications for rewards and challenges.',
    icon: Smartphone,
    phase: 'Q2 2027',
    color: 'purple',
    glow: 'shadow-purple-500/20'
  },
  {
    title: 'AI Career Growth Engine',
    desc: 'Personalized professional roadmaps that suggest specific skills to learn for your next promotion.',
    icon: TrendingUp,
    phase: 'Q3 2027',
    color: 'amber',
    glow: 'shadow-amber-500/20'
  },
  {
    title: 'Smart Wellness Monitoring',
    desc: 'Integrated health metrics to suggest "Digital Detox" breaks and mental wellness rewards.',
    icon: HeartPulse,
    phase: 'Q4 2027',
    color: 'rose',
    glow: 'shadow-rose-500/20'
  }
];

const FutureRoadmap = () => {
  return (
    <section id="roadmap" className="py-24 bg-gray-950 text-white relative overflow-hidden">
      {/* Background Neon Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-emerald-400 rounded-full text-xs font-bold mb-6 backdrop-blur-md"
          >
            <Sparkles size={14} /> The Future of Rewards
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6 leading-tight"
          >
            Our Strategic <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">Vision Roadmap.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            We're not just building a platform; we're redefining the future of work-life harmony through cutting-edge technology.
          </motion.p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Vertical Line (Desktop) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-blue-500/50 to-transparent hidden lg:block"></div>

          <div className="space-y-12 lg:space-y-0">
            {roadmapItems.map((item, i) => (
              <div key={i} className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-0 ${i % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Content Card */}
                <motion.div 
                  initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="w-full lg:w-[45%] group"
                >
                  <div className={`p-8 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-xl hover:bg-white/10 transition-all duration-500 hover:border-white/20 relative overflow-hidden shadow-2xl ${item.glow}`}>
                    <div className={`w-14 h-14 rounded-2xl bg-${item.color}-500/20 text-${item.color}-400 flex items-center justify-center mb-6 shadow-inner`}>
                      <item.icon size={28} />
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest text-${item.color}-400 mb-2 block`}>{item.phase}</span>
                    <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">{item.desc}</p>
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500 group-hover:text-white transition-colors cursor-pointer">
                      Learn More <ArrowRight size={14} />
                    </div>
                    {/* Abstract Corner Glow */}
                    <div className={`absolute top-0 right-0 w-24 h-24 bg-${item.color}-500/5 rounded-full blur-3xl`}></div>
                  </div>
                </motion.div>

                {/* Timeline Dot (Desktop) */}
                <div className="relative z-10 w-12 h-12 rounded-full bg-gray-900 border-4 border-gray-800 flex items-center justify-center hidden lg:flex shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                  <div className={`w-3 h-3 rounded-full bg-${item.color}-500 shadow-[0_0_10px_rgba(0,0,0,1)]`}></div>
                </div>

                {/* Empty Space for alignment (Desktop) */}
                <div className="w-full lg:w-[45%] hidden lg:block"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Future CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-32 p-12 md:p-20 bg-gradient-to-br from-emerald-600 to-blue-700 rounded-[4rem] text-center relative overflow-hidden shadow-2xl shadow-emerald-900/40"
        >
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-black mb-8">Ready to Join the Revolution?</h3>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">Be among the first to experience the future of employee rewards and organizational intelligence.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-10 py-5 bg-white text-emerald-600 rounded-2xl font-bold shadow-xl hover:scale-105 transition-transform">
                Get Early Access
              </button>
              <button className="px-10 py-5 bg-black/20 text-white border border-white/20 rounded-2xl font-bold backdrop-blur-md hover:bg-black/30 transition-all">
                Partner With Us
              </button>
            </div>
          </div>
          {/* Background Sparkles */}
          <div className="absolute top-[-20%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-[80px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-black/20 rounded-full blur-[80px]"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default FutureRoadmap;
