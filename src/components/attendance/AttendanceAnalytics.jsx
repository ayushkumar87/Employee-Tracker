import React from 'react';
import { motion } from 'framer-motion';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend, 
  Filler 
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { BrainCircuit, TrendingUp, Calendar, Zap } from 'lucide-react';
import { useAttendance } from '../../context/AttendanceContext';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend, 
  Filler
);

const AttendanceAnalytics = () => {
  const { getWeeklyPunctualityData, getMonthlyStatusDistribution } = useAttendance();
  const weeklyData = getWeeklyPunctualityData();
  const monthlyDist = getMonthlyStatusDistribution();

  const lineData = {
    labels: weeklyData.labels,
    datasets: [
      {
        label: 'Punctuality Score',
        data: weeklyData.data,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#10b981',
        pointBorderWidth: 2,
        pointRadius: 4,
      }
    ],
  };

  const barData = {
    labels: ['On Time', 'Late', 'Absent', 'Overtime', 'WFH'],
    datasets: [
      {
        label: 'Days this Month',
        data: monthlyDist,
        backgroundColor: [
          '#10b981', // Green
          '#f59e0b', // Yellow/Orange
          '#ef4444', // Red
          '#3b82f6', // Blue
          '#8b5cf6'  // Purple
        ],
        borderRadius: 12,
        barThickness: 32,
      }
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1e293b',
        padding: 12,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 12 },
        cornerRadius: 12,
        displayColors: false,
      },
    },
    scales: {
      y: {
        grid: {
          display: true,
          color: 'rgba(0,0,0,0.03)',
          drawBorder: false,
        },
        ticks: {
          color: '#94a3b8',
          font: { size: 10, weight: 'bold' },
        },
        min: 0,
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#94a3b8',
          font: { size: 10, weight: 'bold' },
        },
      },
    },
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      {/* Punctuality Trend */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <TrendingUp size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Punctuality Trend</h3>
              <p className="text-xs text-gray-500 font-medium">Weekly AI Performance Tracking</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-bold uppercase tracking-widest">
            <Zap size={12} /> Elite
          </div>
        </div>

        <div className="h-[300px] w-full">
          <Line data={lineData} options={options} />
        </div>
      </motion.div>

      {/* Monthly Distribution */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <Calendar size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Attendance Mix</h3>
              <p className="text-xs text-gray-500 font-medium">Monthly status distribution</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Current Month</p>
            <p className="text-sm font-bold text-gray-900">May 2026</p>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <Bar data={barData} options={options} />
        </div>
      </motion.div>

      {/* AI Intelligence Correlation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="xl:col-span-2 bg-gray-900 p-8 rounded-[3rem] text-white relative overflow-hidden"
      >
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-emerald-500 rounded-xl text-white shadow-lg shadow-emerald-500/30">
                <BrainCircuit size={24} />
              </div>
              <h3 className="text-xl font-bold">AI Correlation</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Our AI has detected a <span className="text-emerald-400 font-bold">0.92 correlation</span> between your early check-ins and high code quality reviews.
            </p>
            <div className="pt-4 space-y-4">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-gray-500">
                <span>Productivity Link</span>
                <span className="text-emerald-400">Strong</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '92%' }}
                  className="h-full bg-emerald-500 rounded-full"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { 
                title: 'Arrival Pattern', 
                desc: 'You tend to arrive 5 mins later on Rainy days.', 
                action: 'AI suggests WFH for tomorrow',
                type: 'warning'
              },
              { 
                title: 'Overtime Insight', 
                desc: 'Your overtime sessions increase on Wednesdays.', 
                action: 'Reward points multiplier active',
                type: 'success'
              }
            ].map((insight, i) => (
              <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-white/10 transition-colors group cursor-pointer">
                <h4 className="font-bold text-white mb-2">{insight.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">{insight.desc}</p>
                <div className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${
                  insight.type === 'success' ? 'text-emerald-400' : 'text-amber-400'
                }`}>
                  <Zap size={10} /> {insight.action}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Background Blur Shape */}
        <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      </motion.div>
    </div>
  );
};

export default AttendanceAnalytics;
