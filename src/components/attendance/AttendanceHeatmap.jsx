import React from 'react';
import { motion } from 'framer-motion';
import { useAttendance } from '../../context/AttendanceContext';

const AttendanceHeatmap = () => {
  const { getHeatmapData } = useAttendance();
  const grid = getHeatmapData();
  const weeks = grid.length;
  const days = 7;

  const getColor = (intensity) => {
    switch (intensity) {
      case 0: return 'bg-gray-100';
      case 1: return 'bg-emerald-200';
      case 2: return 'bg-emerald-400';
      case 3: return 'bg-emerald-600';
      default: return 'bg-gray-100';
    }
  };

  return (
    <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden relative">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">Work Intensity Heatmap</h3>
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-gray-400 font-bold uppercase mr-2">Less</span>
          {[0, 1, 2, 3].map(i => (
            <div key={i} className={`w-3 h-3 rounded-sm ${getColor(i)}`}></div>
          ))}
          <span className="text-[10px] text-gray-400 font-bold uppercase ml-2">More</span>
        </div>
      </div>
      
      <div className="flex gap-4">
        <div className="flex flex-col justify-between text-[10px] font-black text-gray-400 uppercase py-2">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>
        <div className="flex-1 flex gap-1.5 overflow-x-auto pb-4 custom-scrollbar">
          {grid.map((week, wIndex) => (
            <div key={wIndex} className="flex flex-col gap-1.5">
              {week.map((day, dIndex) => (
                <motion.div
                  key={`${wIndex}-${dIndex}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (wIndex * 7 + dIndex) * 0.002 }}
                  whileHover={{ scale: 1.4, zIndex: 10, borderRadius: '4px' }}
                  className={`w-3.5 h-3.5 rounded-[2px] ${getColor(day)} cursor-pointer transition-all duration-300 shadow-sm`}
                  title={`Session Intensity Level: ${day}`}
                ></motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
      
      <p className="text-[10px] text-gray-400 font-medium mt-4 italic">
        Visualizing the last 24 weeks of attendance and productivity spikes.
      </p>

      {/* Background Decor */}
      <div className="absolute bottom-[-20%] left-[-10%] w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl"></div>
    </div>
  );
};

export default AttendanceHeatmap;
