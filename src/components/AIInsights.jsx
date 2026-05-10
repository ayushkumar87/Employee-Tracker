import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Sparkles, BrainCircuit, HeartHandshake, Zap } from 'lucide-react';

const data = [
  { name: 'Mon', engagement: 4000, performance: 2400 },
  { name: 'Tue', engagement: 3000, performance: 1398 },
  { name: 'Wed', engagement: 2000, performance: 9800 },
  { name: 'Thu', engagement: 2780, performance: 3908 },
  { name: 'Fri', engagement: 1890, performance: 4800 },
  { name: 'Sat', engagement: 2390, performance: 3800 },
  { name: 'Sun', engagement: 3490, performance: 4300 },
];

const AIInsights = () => {
  return (
    <section id="ai-insights" className="section-padding bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-bold mb-6">
              <Sparkles size={18} /> AI-Powered Analysis
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Get Smart Insights into <br />
              <span className="text-primary-500">Employee Well-being</span>
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Our advanced AI algorithms analyze thousands of data points to provide actionable 
              recommendations, sentiment scores, and reward suggestions.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { 
                  icon: BrainCircuit, 
                  title: 'Sentiment Analysis', 
                  desc: 'Understand the mood and morale of your team through AI analysis of feedback.' 
                },
                { 
                  icon: Zap, 
                  title: 'Real-time Trends', 
                  desc: 'Spot performance dips or peaks as they happen and intervene early.' 
                },
                { 
                  icon: HeartHandshake, 
                  title: 'Reward Prediction', 
                  desc: 'AI suggests the most impactful rewards for individual employees.' 
                },
                { 
                  icon: Sparkles, 
                  title: 'Smart Badging', 
                  desc: 'Automatically award badges based on verified skill growth.' 
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl border border-gray-100 hover:border-primary-200 transition-colors">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-primary-500">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="glass-dark p-8 rounded-[2.5rem] shadow-2xl relative">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-white text-xl font-bold">Engagement Analytics</h3>
                  <p className="text-gray-400 text-sm">Real-time performance tracking</p>
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary-500"></div>
                  <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                </div>
              </div>

              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#94a3b8" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="engagement" 
                      stroke="#0ea5e9" 
                      fillOpacity={1} 
                      fill="url(#colorEngagement)" 
                      strokeWidth={3}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="performance" 
                      stroke="#6366f1" 
                      fillOpacity={1} 
                      fill="url(#colorPerformance)" 
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-center">
                  <div className="text-gray-400 text-xs mb-1">Growth</div>
                  <div className="text-white font-bold text-lg">+12.5%</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-center">
                  <div className="text-gray-400 text-xs mb-1">Efficiency</div>
                  <div className="text-white font-bold text-lg">94%</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-center">
                  <div className="text-gray-400 text-xs mb-1">Satisfaction</div>
                  <div className="text-white font-bold text-lg">4.8/5</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AIInsights;
