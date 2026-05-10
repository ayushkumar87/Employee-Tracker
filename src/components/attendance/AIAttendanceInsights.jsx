import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, TrendingUp, AlertCircle, Info, ArrowUpRight } from 'lucide-react';

const AIAttendanceInsights = () => {
  return (
    <div className="space-y-6">
      {/* Risk Alert */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-rose-50 text-rose-500 rounded-xl">
            <AlertCircle size={20} />
          </div>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">AI Observation</span>
        </div>
        <h4 className="text-lg font-bold text-gray-900 mb-2">Late Arrival Pattern</h4>
        <p className="text-sm text-gray-500 leading-relaxed">
          AI has detected a <span className="text-rose-500 font-bold">15% increase</span> in late arrivals on Tuesdays over the last 4 weeks.
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs font-bold text-rose-600">
          <TrendingUp size={14} /> Productivity may drop by 8%
        </div>
      </motion.div>

      {/* Suggestion Card */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-emerald-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-emerald-600/20"
      >
        <div className="flex items-center gap-2 mb-4">
          <BrainCircuit size={20} className="text-emerald-200" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-200">AI Recommendation</span>
        </div>
        <h4 className="text-xl font-bold mb-4">Improve Work Cycle</h4>
        <p className="text-emerald-50 text-sm leading-relaxed mb-6">
          "Consider scheduling focused tasks in the morning when your attendance is most consistent."
        </p>
        <button className="flex items-center gap-2 text-xs font-bold bg-white/20 hover:bg-white/30 transition-all px-4 py-2 rounded-xl">
          Apply Insights <ArrowUpRight size={14} />
        </button>
      </motion.div>

      {/* Risk Level Card */}
      <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Low Attendance Risk</h4>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full">VERY LOW</span>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Confidence Score</span>
            <span className="text-xl font-bold text-gray-900">96%</span>
          </div>
          <div className="w-full bg-gray-50 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '96%' }}
              className="h-full bg-emerald-500 rounded-full"
            ></motion.div>
          </div>
          <p className="text-[10px] text-gray-400 italic">
            *Based on historical data and current work patterns.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIAttendanceInsights;
