import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Medal, 
  Crown, 
  TrendingUp, 
  Star, 
  Users, 
  Target, 
  Award, 
  ChevronRight, 
  Search,
  Filter,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';

const topPerformers = [
  { id: 2, name: 'Sarah Miller', score: '12,450', level: 42, change: 'up', rank: 2, avatar: '2' },
  { id: 1, name: 'Alice Johnson', score: '15,200', level: 45, change: 'same', rank: 1, avatar: '4' },
  { id: 3, name: 'Bob Smith', score: '11,800', level: 38, change: 'down', rank: 3, avatar: '3' },
];

const mainLeaderboard = [
  { id: 4, name: 'John Doe', score: '9,800', level: 32, dept: 'Engineering', change: 'up', rank: 4, avatar: '1' },
  { id: 5, name: 'Emma Wilson', score: '9,450', level: 30, dept: 'HR', change: 'down', rank: 5, avatar: '5' },
  { id: 6, name: 'Chris Evans', score: '9,100', level: 28, dept: 'Product', change: 'up', rank: 6, avatar: '6' },
  { id: 7, name: 'David Lee', score: '8,900', level: 25, dept: 'Sales', change: 'same', rank: 7, avatar: '7' },
  { id: 8, name: 'Lisa Ray', score: '8,500', level: 22, dept: 'Design', change: 'up', rank: 8, avatar: '8' },
];

const deptRankings = [
  { name: 'Engineering', score: '84.5k', change: '+12%', color: 'bg-emerald-500' },
  { name: 'Marketing', score: '62.1k', change: '+8%', color: 'bg-blue-500' },
  { name: 'Sales', score: '58.4k', change: '-2%', color: 'bg-amber-500' },
];

const LeaderboardPage = () => {
  const [timeframe, setTimeframe] = useState('Monthly');

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-12">
      {/* Header & Timeframe Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Global Leaderboard</h1>
          <p className="text-gray-500 mt-1">Recognizing excellence and top achievement across RewardAI.</p>
        </div>
        
        <div className="bg-gray-100 p-1.5 rounded-2xl flex gap-2">
          {['Weekly', 'Monthly', 'All-Time'].map(t => (
            <button 
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                timeframe === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-5xl mx-auto pt-8">
        {topPerformers.map((user, i) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className={`relative flex flex-col items-center p-8 rounded-[3rem] text-center group ${
              user.rank === 1 
                ? 'bg-gray-900 text-white order-2 md:-translate-y-8 z-10 shadow-2xl shadow-emerald-500/10 h-[380px]' 
                : user.rank === 2 
                  ? 'bg-white border border-gray-100 order-1 h-[320px]' 
                  : 'bg-white border border-gray-100 order-3 h-[300px]'
            }`}
          >
            {/* Rank Indicator */}
            <div className={`absolute -top-6 w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black shadow-lg ${
              user.rank === 1 ? 'bg-amber-400 text-amber-900' : user.rank === 2 ? 'bg-gray-200 text-gray-600' : 'bg-amber-100 text-amber-700'
            }`}>
              {user.rank === 1 ? <Crown size={24} /> : user.rank === 2 ? <Medal size={24} /> : <Trophy size={20} />}
            </div>

            <div className="relative mb-6">
              <div className={`w-24 h-24 rounded-3xl p-1 bg-gradient-to-br ${
                user.rank === 1 ? 'from-amber-400 to-orange-500' : 'from-gray-100 to-gray-200'
              }`}>
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`} alt="" className="w-full h-full rounded-2xl bg-white" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-white flex items-center justify-center">
                <Star size={14} className="text-white fill-white" />
              </div>
            </div>

            <h3 className={`text-xl font-bold mb-1 ${user.rank === 1 ? 'text-white' : 'text-gray-900'}`}>{user.name}</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Level {user.level}</p>
            
            <div className={`text-3xl font-black mb-4 ${user.rank === 1 ? 'text-emerald-400' : 'text-gray-900'}`}>{user.score}</div>
            
            <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 dark:bg-white/5 rounded-lg text-[10px] font-bold uppercase tracking-widest">
              {user.change === 'up' ? <ArrowUp size={12} className="text-emerald-500" /> : user.change === 'down' ? <ArrowDown size={12} className="text-rose-500" /> : <Minus size={12} className="text-gray-400" />}
              <span className={user.change === 'up' ? 'text-emerald-500' : user.change === 'down' ? 'text-rose-500' : 'text-gray-400'}>
                {user.change === 'up' ? 'Trending Up' : user.change === 'down' ? 'Trending Down' : 'Stable'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Leaderboard Table */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-gray-900">Rankings Directory</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Find employee..." 
                  className="pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 w-full md:w-64"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50">
                  <tr>
                    <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Rank</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Employee</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Department</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Total Points</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {mainLeaderboard.map((user) => (
                    <motion.tr 
                      key={user.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="group hover:bg-gray-50/30 transition-all cursor-pointer"
                    >
                      <td className="px-8 py-5">
                        <span className="text-sm font-black text-gray-400 group-hover:text-gray-900 transition-colors">#{user.rank}</span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`} alt="" className="w-9 h-9 rounded-xl bg-gray-100" />
                          <div>
                            <p className="text-sm font-bold text-gray-900">{user.name}</p>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Level {user.level}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-xs font-bold text-gray-500 px-3 py-1 bg-gray-50 rounded-lg">{user.dept}</span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-black text-gray-900">{user.score}</span>
                          <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full" style={{ width: `${(parseFloat(user.score) / 15200) * 100}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        {user.change === 'up' ? <ArrowUp size={16} className="text-emerald-500" /> : user.change === 'down' ? <ArrowDown size={16} className="text-rose-500" /> : <Minus size={16} className="text-gray-300" />}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-6 bg-gray-50 text-center">
              <button className="text-sm font-bold text-gray-500 hover:text-gray-900 flex items-center justify-center gap-2 mx-auto">
                Load More Performers <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Department Rankings Sidebar */}
        <div className="space-y-8">
          <div className="bg-gray-900 p-8 rounded-[3rem] text-white relative overflow-hidden">
            <div className="flex items-center gap-2 mb-8 text-emerald-400">
              <Users size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">Department Rankings</span>
            </div>
            
            <div className="space-y-6">
              {deptRankings.map((dept, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="text-sm font-bold">{dept.name}</h4>
                      <p className="text-2xl font-black text-white">{dept.score}</p>
                    </div>
                    <span className={`text-xs font-bold ${dept.change.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {dept.change}
                    </span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: i === 0 ? '85%' : i === 1 ? '65%' : '55%' }}
                      className={`h-full ${dept.color} rounded-full shadow-[0_0_10px_rgba(16,185,129,0.3)]`}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10 p-6 bg-white/5 rounded-[2rem] border border-white/5 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-2">
                <Target size={18} className="text-blue-400" />
                <h5 className="text-xs font-bold uppercase tracking-widest text-blue-400">Monthly Goal</h5>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Reach <span className="text-white font-bold">500k total points</span> to unlock the company-wide "Platinum Holiday".
              </p>
            </div>
            
            <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-emerald-500/10 rounded-full blur-[60px]"></div>
          </div>

          {/* Personal Rank Widget */}
          <div className="bg-white p-8 rounded-[2.5rem] border-2 border-emerald-500 shadow-xl shadow-emerald-500/5 relative overflow-hidden">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Your Current Rank</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-black text-gray-900">#12</div>
                <div className="w-1 h-8 bg-gray-100 rounded-full"></div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Top 5%</p>
                  <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Global Ranking</p>
                </div>
              </div>
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                <TrendingUp size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
