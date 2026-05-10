import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Crown, TrendingUp, ChevronRight } from 'lucide-react';

const performers = [
  { rank: 1, name: 'Alice Johnson', score: 99.8, avatar: '4', status: 'Elite' },
  { rank: 2, name: 'Sarah Miller', score: 98.5, avatar: '2', status: 'Master' },
  { rank: 3, name: 'Bob Smith', score: 97.2, avatar: '3', status: 'Pro' },
  { rank: 4, name: 'Emma Wilson', score: 95.0, avatar: '5', status: 'Senior' },
  { rank: 5, name: 'Chris Evans', score: 94.2, avatar: '6', status: 'Rising' },
];

const PunctualityLeaderboard = () => {
  return (
    <div className="bg-gray-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500 rounded-xl text-white shadow-lg shadow-amber-500/30">
              <Trophy size={20} />
            </div>
            <h3 className="text-xl font-bold">Punctuality Kings</h3>
          </div>
          <Star className="text-amber-500 animate-spin-slow" size={20} />
        </div>

        <div className="space-y-4">
          {performers.map((user, i) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <span className={`text-lg font-black w-6 ${
                  user.rank === 1 ? 'text-amber-400' : user.rank === 2 ? 'text-gray-300' : 'text-amber-600'
                }`}>
                  #{user.rank}
                </span>
                <div className="w-10 h-10 rounded-xl bg-gray-800 p-0.5 border border-white/10">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`} alt="" className="w-full h-full rounded-lg" />
                </div>
                <div>
                  <h5 className="text-sm font-bold group-hover:text-amber-400 transition-colors">{user.name}</h5>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{user.status}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-black text-white">{user.score}%</div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                  <TrendingUp size={10} /> Active
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <button className="w-full mt-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-xs font-bold text-gray-400 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2">
          View Full Rankings <ChevronRight size={14} />
        </button>
      </div>

      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-amber-500/10 rounded-full blur-[60px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-32 h-32 bg-blue-500/10 rounded-full blur-[60px]"></div>
    </div>
  );
};

export default PunctualityLeaderboard;
