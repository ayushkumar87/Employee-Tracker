import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gift, 
  Trophy, 
  Zap, 
  Star, 
  Target, 
  Crown, 
  Award, 
  BrainCircuit, 
  TrendingUp, 
  Flame, 
  Clock, 
  CheckCircle2, 
  ShieldCheck,
  ChevronRight,
  ShoppingCart,
  Sparkles,
  Search,
  Filter,
  Medal,
  Coins,
  Plus
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { useRewards } from '../context/RewardsContext';
import { usePerformance } from '../context/PerformanceContext';
import { useAuth } from '../context/AuthContext';

const RewardsPage = () => {
  const { 
    points, xp, level, streak, redeemedPoints,
    levelDetails, badges, marketplace, history,
    rewardAI, loadingAI, fetchRewardAI, redeemItem
  } = useRewards();

  const { user } = useAuth();
  const displayName = user?.name || 'Employee';
  const { aiPerformanceData } = usePerformance();
  const [activeTab, setActiveTab] = useState('marketplace');
  const [searchTerm, setSearchTerm] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    fetchRewardAI();
  }, []);

  const handleRedeem = (item) => {
    if (redeemItem(item)) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    } else {
      alert("Insufficient reward points!");
    }
  };

  const filteredMarketplace = marketplace.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-1000">
      {/* 1. HERO REWARD PROFILE CARD */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="xl:col-span-2 bg-gray-900 rounded-[3.5rem] p-10 text-white relative overflow-hidden shadow-2xl"
        >
          <div className="relative z-10 flex flex-col md:flex-row justify-between gap-12">
            <div className="flex items-center gap-8">
              <div className="relative">
                <div className="w-40 h-40 rounded-[3rem] bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center p-1 shadow-2xl shadow-emerald-500/20">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(displayName)}`}
                    alt="User" 
                    className="w-full h-full rounded-[2.8rem] bg-white"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-amber-400 rounded-2xl border-4 border-gray-900 flex items-center justify-center shadow-lg">
                  <Crown size={28} className="text-amber-900" />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <h2 className="text-4xl font-black tracking-tight">{displayName}</h2>
                  <div className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
                    Elite Tier
                  </div>
                </div>
                <div className="flex gap-6">
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Global Rank</p>
                    <p className="text-xl font-bold text-white">#12</p>
                  </div>
                  <div className="w-px h-10 bg-white/10"></div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Streak</p>
                    <p className="text-xl font-bold text-emerald-400 flex items-center gap-2">
                      <Flame size={18} /> {streak} Days
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 max-w-xs space-y-6">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Level {level} • {levelDetails.title}</span>
                <span className="text-sm font-bold text-white">{xp} / {levelDetails.nextXp} XP</span>
              </div>
              <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${levelDetails.progress}%` }}
                  className="h-full bg-gradient-to-r from-emerald-400 to-green-600 rounded-full"
                />
              </div>
              <p className="text-[10px] text-gray-500 font-medium italic">
                Only {levelDetails.nextXp - xp} XP to reach {levelDetails.title} Level Up!
              </p>
            </div>
          </div>

          {/* Points Stats Overlay */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-10 border-t border-white/5">
            {[
              { label: 'Live Points', value: points, icon: Coins, color: 'text-amber-400' },
              { label: 'Redeemed', value: redeemedPoints, icon: ShoppingCart, color: 'text-indigo-400' },
              { label: 'Bonus Balance', value: '450', icon: Zap, color: 'text-emerald-400' },
              { label: 'AI Score', value: aiPerformanceData.score, icon: BrainCircuit, color: 'text-purple-400' },
            ].map(stat => (
              <div key={stat.label} className="space-y-1">
                <div className="flex items-center gap-2 text-gray-500">
                  <stat.icon size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">{stat.label}</span>
                </div>
                <h4 className={`text-2xl font-black ${stat.color}`}>{stat.value.toLocaleString()}</h4>
              </div>
            ))}
          </div>

          <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        </motion.div>

        {/* AI SMART REWARD ENGINE */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-[3.5rem] border border-gray-100 shadow-xl flex flex-col justify-between relative overflow-hidden"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                <Sparkles size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">Reward Strategy AI</h3>
            </div>

            {loadingAI ? (
              <div className="space-y-6">
                <div className="h-20 bg-gray-50 animate-pulse rounded-2xl"></div>
                <div className="h-20 bg-gray-50 animate-pulse rounded-2xl"></div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                  <p className="text-[10px] font-black text-emerald-600 uppercase mb-2">Personalized Pick</p>
                  <p className="text-sm font-bold text-gray-900 leading-relaxed">{rewardAI?.recommendation}</p>
                </div>
                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                  <p className="text-[10px] font-black text-indigo-600 uppercase mb-2">Smart Bonus Insight</p>
                  <p className="text-sm font-bold text-gray-900 leading-relaxed">{rewardAI?.bonus}</p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8">
            <p className="text-[10px] text-gray-400 font-bold uppercase italic leading-relaxed">
              "{rewardAI?.motivation}"
            </p>
          </div>
          <div className="absolute bottom-[-10%] right-[-10%] w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl"></div>
        </motion.div>
      </section>

      {/* 2. REWARD TABS & MARKETPLACE */}
      <section>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10">
          <div className="flex gap-4 p-1.5 bg-gray-100 rounded-2xl w-fit">
            {[
              { id: 'marketplace', label: 'Marketplace', icon: ShoppingCart },
              { id: 'badges', label: 'Achievement Hall', icon: Award },
              { id: 'challenges', label: 'Daily Vectors', icon: Target },
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  activeTab === tab.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <tab.icon size={16} /> {tab.label}
              </button>
            ))}
          </div>

          <div className="relative group max-w-sm w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search rewards..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all shadow-sm"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'marketplace' && (
            <motion.div 
              key="marketplace"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
            >
              {filteredMarketplace.map((item, i) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -10 }}
                  className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-xl relative overflow-hidden group"
                >
                  <div className={`w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500`}>
                    {item.id === 'm1' ? <Gift size={32} /> : item.id === 'm2' ? <Clock size={32} /> : item.id === 'm3' ? <BrainCircuit size={32} /> : <Coins size={32} />}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h4>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">{item.category}</p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                      <span className="text-sm font-black text-gray-900">{item.cost.toLocaleString()} pts</span>
                    </div>
                    <button 
                      onClick={() => handleRedeem(item)}
                      disabled={points < item.cost}
                      className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        points >= item.cost 
                          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-700' 
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      Redeem
                    </button>
                  </div>
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'badges' && (
            <motion.div 
              key="badges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {badges.map((badge, i) => (
                <motion.div
                  key={badge.id}
                  whileHover={badge.unlocked ? { scale: 1.05 } : {}}
                  className={`p-10 rounded-[3rem] border text-center transition-all relative overflow-hidden group ${
                    badge.unlocked ? 'bg-white border-gray-100 shadow-xl' : 'bg-gray-50 border-gray-100 grayscale'
                  }`}
                >
                  <div className={`w-24 h-24 mx-auto mb-6 rounded-3xl flex items-center justify-center relative z-10 transition-transform duration-500 group-hover:rotate-12 ${
                    badge.rarity === 'Legendary' ? 'bg-amber-100 text-amber-600 shadow-lg shadow-amber-500/20' :
                    badge.rarity === 'Epic' ? 'bg-purple-100 text-purple-600' :
                    badge.rarity === 'Rare' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {badge.id === 'b1' ? <CheckCircle2 size={48} /> : 
                     badge.id === 'b2' ? <Zap size={48} /> : 
                     badge.id === 'b3' ? <BrainCircuit size={48} /> : <Clock size={48} />}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">{badge.name}</h4>
                  <div className={`text-[8px] font-black uppercase tracking-[0.2em] mb-4 ${
                    badge.rarity === 'Legendary' ? 'text-amber-500' :
                    badge.rarity === 'Epic' ? 'text-purple-500' :
                    badge.rarity === 'Rare' ? 'text-blue-500' : 'text-gray-400'
                  }`}>
                    {badge.rarity}
                  </div>
                  {badge.unlocked ? (
                    <p className="text-[10px] text-emerald-500 font-bold uppercase">Unlocked {badge.date}</p>
                  ) : (
                    <div className="flex items-center justify-center gap-1 text-[10px] text-gray-400 font-bold uppercase">
                      <Sparkles size={12} /> Locked
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'challenges' && (
            <motion.div 
              key="challenges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              {[
                { title: 'Vector Speed', desc: 'Complete 3 tasks before 2 PM today.', pts: 250, xp: 100, progress: 66 },
                { title: 'Collaboration Pulse', desc: 'Receive 2 "Team Hero" endorsements.', pts: 500, xp: 200, progress: 0 },
                { title: 'Punctuality Strike', desc: 'Maintain 5-day on-time streak.', pts: 1000, xp: 500, progress: 80 },
              ].map((challenge, i) => (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl flex flex-col md:flex-row items-center gap-8 group">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Target size={32} />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h4 className="text-lg font-bold text-gray-900 mb-1">{challenge.title}</h4>
                    <p className="text-sm text-gray-500">{challenge.desc}</p>
                  </div>
                  <div className="w-full md:w-48 space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase text-gray-400">
                      <span>Progress</span>
                      <span>{challenge.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${challenge.progress}%` }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>
                  </div>
                  <div className="text-center md:text-right shrink-0">
                    <p className="text-sm font-black text-gray-900">+{challenge.pts} Pts</p>
                    <p className="text-[10px] font-bold text-emerald-600 uppercase">+{challenge.xp} XP</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 3. REWARD ANALYTICS & HISTORY */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-xl">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Growth Projection</h3>
            </div>
          </div>
          
          <div className="h-[350px] min-h-[350px] w-full relative">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={[
                { name: 'Mon', pts: 400 },
                { name: 'Tue', pts: 700 },
                { name: 'Wed', pts: 1200 },
                { name: 'Thu', pts: 900 },
                { name: 'Fri', pts: 1500 },
              ]}>
                <defs>
                  <linearGradient id="colorPts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="pts" stroke="#10b981" strokeWidth={3} fill="url(#colorPts)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <motion.div className="bg-gray-900 p-8 rounded-[3.5rem] text-white relative overflow-hidden">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-white/10 text-amber-400 rounded-xl">
              <Clock size={24} />
            </div>
            <h3 className="text-xl font-bold">Vector Ledger</h3>
          </div>

          <div className="space-y-6 max-h-[400px] overflow-y-auto custom-scrollbar pr-4">
            {history.map((log, i) => (
              <div key={log.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${log.type === 'earn' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    {log.type === 'earn' ? <Plus size={16} /> : <ShoppingCart size={16} />}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">{log.desc}</h5>
                    <p className="text-[10px] text-gray-500 font-bold uppercase">{log.date}</p>
                  </div>
                </div>
                <span className={`text-sm font-black ${log.type === 'earn' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {log.type === 'earn' ? '+' : ''}{log.amount}
                </span>
              </div>
            ))}
          </div>

          <div className="absolute top-[-10%] left-[-10%] w-32 h-32 bg-amber-500/5 rounded-full blur-[60px]"></div>
        </motion.div>
      </section>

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
    </div>
  );
};

export default RewardsPage;
