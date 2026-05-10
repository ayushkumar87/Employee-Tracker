import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Smile, Frown, Meh, BarChart3 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Positive', value: 65, color: '#10b981' },
  { name: 'Neutral', value: 25, color: '#94a3b8' },
  { name: 'Negative', value: 10, color: '#f43f5e' },
];

const FeedbackSentiment = () => {
  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <MessageSquare size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Sentiment Analysis</h3>
              <p className="text-xs text-gray-500">Employee feedback overview</p>
            </div>
          </div>
          <div className="flex gap-3">
            {data.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-full md:w-1/2 h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    padding: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex-1 space-y-6 w-full">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
              <div className="flex items-center gap-2 text-emerald-600 mb-1">
                <Smile size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">Top Sentiment</span>
              </div>
              <p className="text-sm text-gray-700">"Work-life balance is excellent this quarter."</p>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 text-gray-500 mb-1">
                <Meh size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">Recent Feedback</span>
              </div>
              <p className="text-sm text-gray-700">"Office snacks could be better."</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-indigo-900 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-900/20 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center gap-2 mb-6 text-indigo-300">
            <BarChart3 size={20} />
            <span className="text-xs font-bold uppercase tracking-widest">AI Analytics</span>
          </div>
          <h3 className="text-2xl font-bold mb-4">94% Positive Trend</h3>
          <p className="text-indigo-200 text-sm leading-relaxed mb-8">
            Based on sentiment analysis, team morale is at its highest in 6 months. Productivity is expected to remain stable.
          </p>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">Sentiment Score</span>
            <span className="text-2xl font-bold">8.5/10</span>
          </div>
          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '85%' }}
              className="h-full bg-emerald-400 rounded-full"
            ></motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FeedbackSentiment;
