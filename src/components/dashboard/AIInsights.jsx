import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, TrendingUp, Zap, Target } from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const data = [
  { name: 'Week 1', productivity: 85, predicted: 88 },
  { name: 'Week 2', productivity: 78, predicted: 82 },
  { name: 'Week 3', productivity: 92, predicted: 90 },
  { name: 'Week 4', productivity: 88, predicted: 94 },
  { name: 'Week 5', productivity: 95, predicted: 96 },
  { name: 'Week 6', productivity: 89, predicted: 92 },
];

const insights = [
  {
    title: 'Productivity Boost',
    description: 'Your focus time increased by 15% this week. Keep it up!',
    icon: Zap,
    color: 'text-amber-500',
    bg: 'bg-amber-50'
  },
  {
    title: 'Reward Prediction',
    description: 'You are on track to earn "Top Performer" badge by Friday.',
    icon: Target,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50'
  }
];

const AIInsights = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
      {/* Productivity Chart */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-2 bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <BrainCircuit size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">AI Productivity Analysis</h3>
              <p className="text-xs text-gray-500">Real-time performance vs predictions</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-xs font-medium text-gray-500">Actual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-indigo-300"></div>
              <span className="text-xs font-medium text-gray-500">Predicted</span>
            </div>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorProd" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  padding: '12px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="productivity" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorProd)" 
              />
              <Area 
                type="monotone" 
                dataKey="predicted" 
                stroke="#818cf8" 
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="none" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* AI Suggestion Cards */}
      <div className="flex flex-col gap-6">
        {insights.map((insight, i) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm"
          >
            <div className={`w-12 h-12 ${insight.bg} ${insight.color} rounded-2xl flex items-center justify-center mb-4`}>
              <insight.icon size={24} />
            </div>
            <h4 className="text-gray-900 font-bold mb-2">{insight.title}</h4>
            <p className="text-sm text-gray-500 leading-relaxed">{insight.description}</p>
            <button className="mt-4 text-xs font-bold text-emerald-600 hover:text-emerald-700 uppercase tracking-widest flex items-center gap-2">
              Learn More <TrendingUp size={14} />
            </button>
          </motion.div>
        ))}

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-emerald-500 to-green-600 p-6 rounded-[2rem] text-white shadow-lg shadow-emerald-500/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <BrainCircuit size={20} />
            <span className="text-xs font-bold uppercase tracking-widest">AI Prediction</span>
          </div>
          <h4 className="text-2xl font-bold mb-2">92% Confidence</h4>
          <p className="text-emerald-50 text-sm">You are likely to hit your monthly goal by the 25th of this month.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default AIInsights;
