import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Award, 
  Zap, 
  Star, 
  Target, 
  Flame, 
  Crown, 
  Gift, 
  Lock, 
  CheckCircle2, 
  Sparkles,
  ChevronRight,
  TrendingUp,
  Shield,
  Clock
} from 'lucide-react';

const badges = [
  { id: 1, name: 'Speed Demon', desc: 'Complete 5 tasks in 1 day', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50', unlocked: true },
  { id: 2, name: 'Team Hero', desc: 'Receive 10 peer endorsements', icon: Shield, color: 'text-emerald-500', bg: 'bg-emerald-50', unlocked: true },
  { id: 3, name: 'Night Owl', desc: 'Submit code after 10 PM', icon: Flame, color: 'text-indigo-500', bg: 'bg-indigo-50', unlocked: true },
  { id: 4, name: 'Punctual Pro', desc: '30 days perfect attendance', icon: Target, color: 'text-rose-500', bg: 'bg-rose-50', unlocked: false },
  { id: 5, name: 'Bug Hunter', desc: 'Fix 20 high-priority bugs', icon: Sparkles, color: 'text-blue-500', bg: 'bg-blue-50', unlocked: false },
  { id: 6, name: 'Master Mentor', desc: 'Mentor 3 new hires', icon: Crown, color: 'text-purple-500', bg: 'bg-purple-50', unlocked: false },
];

const challenges = [
  { id: 1, title: 'Code Review Master', progress: 2, total: 3, xp: 50, time: '4h left' },
  { id: 2, title: 'Documentation Guru', progress: 1, total: 5, xp: 120, time: '1d left' },
];

const GamificationPage = () => {
  const [xp, setXp] = useState(750);
  const [level, setLevel] = useState(12);
  const [showConfetti, setShowConfetti] = useState(false);

  const triggerUnlock = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12 relative overflow-hidden">
      {/* Confetti Animation Layer */}
      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 z-[300] pointer-events-none">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  top: '-10%', 
                  left: `${Math.random() * 100}%`,
                  rotate: 0,
                  scale: Math.random() * 0.5 + 0.5
                }}
                animate={{ 
                  top: '110%', 
                  left: `${Math.random() * 100}%`,
                  rotate: 360,
                }}
                transition={{ 
                  duration: Math.random() * 2 + 1, 
                  ease: "linear",
                  repeat: 0 
                }}
                className={`absolute w-3 h-3 rounded-sm ${
                  ['bg-amber-400', 'bg-emerald-400', 'bg-blue-400', 'bg-rose-400'][Math.floor(Math.random() * 4)]
                }`}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Hero Level & XP Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900 rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-gray-900/40"
      >
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-xl shadow-amber-500/30 border-4 border-white/10">
                <span className="text-5xl font-black">{level}</span>
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 rounded-full border-4 border-gray-900 flex items-center justify-center shadow-lg">
                <Trophy size={18} />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">Level Status</p>
              <h2 className="text-4xl font-bold mb-4">Elite Performer</h2>
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-white/10 h-3 rounded-full overflow-hidden w-48 md:w-64">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full"
                  />
                </div>
                <span className="text-sm font-bold text-gray-400">750 / 1000 XP</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-sm text-center group cursor-pointer hover:bg-white/10 transition-all">
              <Star className="mx-auto mb-2 text-amber-400" size={24} />
              <h4 className="text-2xl font-bold">4.8k</h4>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Total Points</p>
            </div>
            <div className="p-6 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-sm text-center group cursor-pointer hover:bg-white/10 transition-all">
              <Flame className="mx-auto mb-2 text-rose-500" size={24} />
              <h4 className="text-2xl font-bold">12</h4>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Day Streak</p>
            </div>
          </div>
        </div>

        {/* Abstract Animated Shapes */}
        <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] animate-pulse"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Daily Challenges */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl shadow-sm">
                  <Zap size={20} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Daily Challenges</h3>
              </div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Resets in 4h 20m</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {challenges.map((challenge) => (
                <motion.div 
                  key={challenge.id}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden group"
                >
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <h4 className="font-bold text-gray-900">{challenge.title}</h4>
                      <span className="text-xs font-bold text-emerald-600">+{challenge.xp} XP</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-gray-400">Progress</span>
                        <span className="text-gray-900">{challenge.progress} / {challenge.total}</span>
                      </div>
                      <div className="w-full bg-gray-50 h-2 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                          className="h-full bg-emerald-500 rounded-full"
                        />
                      </div>
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      <Clock size={12} /> {challenge.time} remaining
                    </div>
                  </div>
                  <div className="absolute top-[-50%] right-[-20%] w-48 h-48 bg-emerald-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Badge Gallery */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shadow-sm">
                  <Award size={20} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Achievement Gallery</h3>
              </div>
              <button className="text-sm font-bold text-blue-600 hover:underline">View All</button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {badges.map((badge) => (
                <motion.div 
                  key={badge.id}
                  whileHover={badge.unlocked ? { scale: 1.05 } : {}}
                  onClick={badge.unlocked ? triggerUnlock : null}
                  className={`p-8 rounded-[2.5rem] border text-center transition-all cursor-pointer relative overflow-hidden group ${
                    badge.unlocked ? 'bg-white border-gray-100 shadow-sm' : 'bg-gray-50 border-gray-100 grayscale'
                  }`}
                >
                  <div className={`w-16 h-16 ${badge.bg} ${badge.color} rounded-[1.5rem] flex items-center justify-center mx-auto mb-4 shadow-inner relative z-10 group-hover:rotate-12 transition-transform`}>
                    {badge.unlocked ? <badge.icon size={32} /> : <Lock size={24} className="text-gray-300" />}
                  </div>
                  <h4 className={`text-sm font-bold mb-2 relative z-10 ${badge.unlocked ? 'text-gray-900' : 'text-gray-400'}`}>
                    {badge.name}
                  </h4>
                  <p className="text-[10px] text-gray-400 leading-relaxed relative z-10">{badge.desc}</p>
                  
                  {badge.unlocked && (
                    <div className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar: Trophy Showcase & Ranking */}
        <div className="space-y-8">
          {/* Trophy Showcase */}
          <div className="bg-gray-900 p-8 rounded-[3rem] text-white relative overflow-hidden">
            <h3 className="text-lg font-bold mb-6">Trophy Showcase</h3>
            <div className="space-y-6">
              {[
                { title: 'Founding Member', icon: Crown, color: 'text-amber-400' },
                { title: 'Top 1% Global', icon: Trophy, color: 'text-blue-400' },
              ].map((trophy, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <trophy.icon className={trophy.color} size={32} />
                  <div>
                    <h5 className="text-sm font-bold">{trophy.title}</h5>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Unlocked Apr 2026</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-[-10%] left-[-10%] w-32 h-32 bg-blue-500/10 rounded-full blur-[60px]"></div>
          </div>

          {/* Ranking System */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-gray-900">Elite Rankings</h3>
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                <TrendingUp size={16} />
              </div>
            </div>
            
            <div className="space-y-6">
              {[
                { rank: 1, name: 'Alice J.', level: 45, xp: '12.4k' },
                { rank: 2, name: 'Bob S.', level: 42, xp: '11.8k' },
                { rank: 3, name: 'John D. (You)', level: 12, xp: '4.8k', current: true },
              ].map((item) => (
                <div key={item.rank} className={`flex items-center justify-between p-3 rounded-2xl ${item.current ? 'bg-emerald-50' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-black ${item.rank === 1 ? 'text-amber-500' : 'text-gray-300'}`}>
                      #{item.rank}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.name}`} alt="" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-gray-900">{item.name}</h5>
                      <p className="text-[10px] text-gray-400">Level {item.level}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-gray-900">{item.xp} XP</span>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-8 py-3 rounded-xl border border-gray-100 text-xs font-bold text-gray-500 hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
              View All Rankings <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GamificationPage;
