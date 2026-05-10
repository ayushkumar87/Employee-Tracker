import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Zap, 
  Home, 
  TrendingUp, 
  AlertCircle 
} from 'lucide-react';
import { useAttendance } from '../../context/AttendanceContext';

const AttendanceStatsGrid = () => {
  const { getAttendanceStats, records } = useAttendance();
  const stats = getAttendanceStats();

  const overtimeCount = records.filter(r => r.status === 'Overtime').length;
  const leaveCount = records.filter(r => r.status === 'Leave Approved').length;

  const cardStats = [
    { 
      label: 'Attendance Rate', 
      value: `${stats.percentage}%`, 
      icon: CheckCircle2, 
      color: 'text-emerald-500', 
      bg: 'bg-emerald-50', 
      trend: '+2.4%',
      trendUp: true
    },
    { 
      label: 'Late Arrivals', 
      value: stats.late, 
      icon: Clock, 
      color: 'text-amber-500', 
      bg: 'bg-amber-50', 
      trend: '-15%',
      trendUp: true
    },
    { 
      label: 'WFH Sessions', 
      value: stats.wfh, 
      icon: Home, 
      color: 'text-purple-500', 
      bg: 'bg-purple-50', 
      trend: '+12%',
      trendUp: true
    },
    { 
      label: 'Overtime Days', 
      value: overtimeCount, 
      icon: Zap, 
      color: 'text-blue-500', 
      bg: 'bg-blue-50', 
      trend: '+1',
      trendUp: true
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {cardStats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -8, transition: { duration: 0.3 } }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-gray-200 to-gray-100 rounded-[2.5rem] blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl flex flex-col items-start overflow-hidden">
            <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner`}>
              <stat.icon size={28} />
            </div>
            
            <div className="flex flex-col">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
              <h3 className="text-4xl font-black text-gray-900 tracking-tighter">{stat.value}</h3>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <span className={`text-[10px] font-black px-2 py-1 rounded-md ${
                stat.trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
              }`}>
                {stat.trend}
              </span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">vs Last Month</span>
            </div>

            {/* Decorative Corner Shape */}
            <div className={`absolute top-0 right-0 w-24 h-24 ${stat.bg} opacity-[0.1] rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700`}></div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default AttendanceStatsGrid;
