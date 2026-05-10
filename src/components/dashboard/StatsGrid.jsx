import React from 'react';
import { motion } from 'framer-motion';
import { Coins, CalendarCheck, TrendingUp, Award, Trophy } from 'lucide-react';
import { useAttendance } from '../../context/AttendanceContext';
import { usePerformance } from '../../context/PerformanceContext';
import { useRewards } from '../../context/RewardsContext';

const StatsGrid = () => {
  const { getAttendanceStats } = useAttendance();
  const { aiPerformanceData } = usePerformance();
  const { points, badges } = useRewards();
  const attendanceStats = getAttendanceStats();
  const unlockedBadges = badges.filter(b => b.unlocked).length;

  const stats = [
    {
      title: 'Total Reward Points',
      value: points.toLocaleString(),
      change: '+12%',
      icon: Coins,
      color: 'from-emerald-500 to-green-600',
      trend: 'up'
    },
    {
      title: 'Monthly Attendance',
      value: `${attendanceStats.percentage}%`,
      change: attendanceStats.percentage > 90 ? 'On Track' : 'Below Target',
      icon: CalendarCheck,
      color: 'from-blue-500 to-indigo-600',
      trend: attendanceStats.percentage > 90 ? 'up' : 'down'
    },
    {
      title: 'Performance Score',
      value: aiPerformanceData.score.toString(),
      change: aiPerformanceData.growth,
      icon: TrendingUp,
      color: 'from-violet-500 to-purple-600',
      trend: 'up'
    },
    {
      title: 'Badges Earned',
      value: unlockedBadges.toString(),
      change: '2 new',
      icon: Award,
      color: 'from-amber-400 to-orange-500',
      trend: 'up'
    },
    {
      title: 'Team Ranking',
      value: '#3',
      change: 'Top 5%',
      icon: Trophy,
      color: 'from-rose-500 to-pink-600',
      trend: 'up'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -5 }}
          className="relative overflow-hidden p-6 rounded-3xl bg-white border border-gray-100 shadow-sm group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg shadow-emerald-500/20`}>
              <stat.icon size={24} />
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
              stat.trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
            }`}>
              {stat.change}
            </span>
          </div>
          
          <h3 className="text-gray-500 text-sm font-medium mb-1">{stat.title}</h3>
          <p className="text-3xl font-bold text-gray-900 tracking-tight">{stat.value}</p>
          
          {/* Decorative Background Element */}
          <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${stat.color} opacity-[0.03] group-hover:opacity-[0.08] transition-opacity`}></div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsGrid;
