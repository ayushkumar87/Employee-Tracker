import React from 'react';
import { motion } from 'framer-motion';
import { Target, CheckCircle2, AlertCircle, BarChart3, ArrowRight } from 'lucide-react';
import { usePerformance } from '../../context/PerformanceContext';
import { useAttendance } from '../../context/AttendanceContext';

const kpis = [
  { label: 'Task Completion', value: '92%', status: 'success', color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { label: 'Meeting Attendance', value: '100%', status: 'success', color: 'text-blue-500', bg: 'bg-blue-50' },
  { label: 'Code Quality', value: 'A+', status: 'success', color: 'text-purple-500', bg: 'bg-purple-50' },
  { label: 'Peer Review', value: '4.8/5', status: 'warning', color: 'text-amber-500', bg: 'bg-amber-50' },
];

const PerformanceSection = () => {
  const { tasks } = usePerformance();
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const totalTasks = tasks.length;
  const completionRate = Math.round((completedTasks / totalTasks) * 100) || 0;

  const kpis = [
    { label: 'Task Completion', value: `${completionRate}%`, status: completionRate > 80 ? 'success' : 'warning', color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'Pending Tasks', value: (totalTasks - completedTasks).toString(), status: 'info', color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Efficiency', value: '94%', status: 'success', color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'Velocity', value: '1.2x', status: 'success', color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
      {/* KPI Cards */}
      <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-4 group hover:border-emerald-200 transition-colors"
          >
            <div className={`w-14 h-14 ${kpi.bg} ${kpi.color} rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
              <Target size={28} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{kpi.label}</p>
              <h4 className="text-2xl font-bold text-gray-900">{kpi.value}</h4>
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              kpi.status === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
            }`}>
              {kpi.status === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Task Summary Card */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-gray-900 p-8 rounded-[2.5rem] text-white flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 size={20} className="text-emerald-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Task Overview</span>
          </div>
          <h3 className="text-3xl font-bold mb-4">{completedTasks} / {totalTasks}</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Tasks completed in this sprint. Keep up the momentum to unlock the "Sprint Master" badge.
          </p>
        </div>
        
        <div className="mt-8 space-y-4">
          <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${completionRate}%` }}
              className="h-full bg-emerald-500 rounded-full"
            ></motion.div>
          </div>
          <button className="w-full py-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-all font-bold text-sm flex items-center justify-center gap-2">
            View All Tasks <ArrowRight size={16} />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default PerformanceSection;
