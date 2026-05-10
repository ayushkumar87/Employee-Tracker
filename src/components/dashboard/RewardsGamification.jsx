import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Award, Trophy, Star, ChevronRight } from 'lucide-react';

const badges = [
  { name: 'Fast Learner', icon: Star, color: 'bg-amber-100 text-amber-600' },
  { name: 'Team Player', icon: Award, color: 'bg-emerald-100 text-emerald-600' },
  { name: 'Problem Solver', icon: Trophy, color: 'bg-blue-100 text-blue-600' },
  { name: 'Punctual', icon: Gift, color: 'bg-purple-100 text-purple-600' },
];

const rewards = [
  { name: 'Amazon Gift Card', cost: '2500 pts', image: 'https://img.icons8.com/color/96/amazon.png' },
  { name: 'Extra Day Off', cost: '5000 pts', image: 'https://img.icons8.com/color/96/beach-umbrella.png' },
  { name: 'Premium Coffee Kit', cost: '1500 pts', image: 'https://img.icons8.com/color/96/coffee-beans.png' },
];

const RewardsGamification = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
      {/* Badges Collection */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm"
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-gray-900">Your Badges</h3>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">12 Total</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {badges.map((badge, i) => (
            <div key={badge.name} className="flex flex-col items-center p-4 rounded-[2rem] bg-gray-50 border border-transparent hover:border-emerald-200 hover:bg-white transition-all cursor-pointer group">
              <div className={`w-12 h-12 ${badge.color} rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <badge.icon size={24} />
              </div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">{badge.name}</p>
            </div>
          ))}
        </div>
        <button className="w-full mt-8 py-3 rounded-xl border border-gray-100 text-sm font-bold text-gray-500 hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
          View All Achievements <ChevronRight size={16} />
        </button>
      </motion.div>

      {/* Rewards Marketplace */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Reward Marketplace</h3>
            <p className="text-xs text-gray-500 mt-1">Redeem your points for exclusive rewards</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-xl">
            <Star className="text-amber-500" size={16} />
            <span className="text-sm font-bold text-amber-700">4,850 Points</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rewards.map((reward, i) => (
            <div key={reward.name} className="p-6 rounded-[2rem] bg-gray-50 hover:bg-white border border-transparent hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-500/5 transition-all group">
              <div className="w-20 h-20 mx-auto mb-4 group-hover:scale-110 transition-transform">
                <img src={reward.image} alt={reward.name} className="w-full h-full object-contain" />
              </div>
              <h4 className="text-center font-bold text-gray-900 text-sm mb-1">{reward.name}</h4>
              <p className="text-center text-xs font-bold text-emerald-600 mb-4">{reward.cost}</p>
              <button className="w-full py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all shadow-sm">
                Redeem
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default RewardsGamification;
