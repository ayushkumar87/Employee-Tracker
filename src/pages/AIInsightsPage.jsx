import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BrainCircuit, 
  Sparkles, 
  Zap, 
  Target, 
  TrendingUp, 
  ArrowRight, 
  Lightbulb, 
  AlertCircle, 
  CheckCircle2, 
  MessageSquare,
  ChevronRight,
  ShieldCheck,
  Award,
  Gift
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const recommendations = [
  { 
    id: 1, 
    type: 'reward', 
    title: 'Smart Reward Suggestion', 
    text: "Based on your recent 'Excellence in Sprint 24' review, you are eligible for the 'Gold Coffee Kit' or 'Extra Time Off'.", 
    confidence: 98,
    icon: Gift,
    color: 'text-amber-500',
    bg: 'bg-amber-50'
  },
  { 
    id: 2, 
    type: 'improvement', 
    title: 'Performance Tip', 
    text: "AI has detected that your code quality peaks between 9 AM and 11 AM. Try scheduling your complex debugging sessions during this window.", 
    confidence: 94,
    icon: Lightbulb,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50'
  },
  { 
    id: 3, 
    type: 'attendance', 
    title: 'Behavior Analysis', 
    text: "Your Friday attendance is 15% lower than your weekly average. AI suggests a 'Flex-Friday' schedule to maintain productivity.", 
    confidence: 88,
    icon: Target,
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
];

const predictionData = [
  { name: 'Mon', current: 75, predicted: 80 },
  { name: 'Tue', current: 82, predicted: 85 },
  { name: 'Wed', current: 80, predicted: 88 },
  { name: 'Thu', current: 85, predicted: 92 },
  { name: 'Fri', current: 90, predicted: 95 },
];

const AIInsightsPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* AI Hub Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-gray-900/40"
      >
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 animate-pulse">
                <BrainCircuit size={28} />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">RewardAI Intelligence Hub</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Meet Your AI Assistant</h1>
            <p className="text-gray-400 max-w-xl text-lg leading-relaxed">
              "Hello John! I've analyzed 42 new data points from your performance today. I have 3 new recommendations to boost your rewards."
            </p>
          </div>
          
          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] text-center w-full md:w-auto">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Overall Confidence</p>
            <h3 className="text-5xl font-black text-emerald-400">96%</h3>
            <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
              <ShieldCheck size={16} className="text-blue-400" /> Model: GPT-4 Rewards-v2
            </div>
          </div>
        </div>
        
        {/* Background Animation */}
        <div className="absolute bottom-[-50%] right-[-10%] w-[60%] h-[150%] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Recommendation Feed */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-900">Personalized Insights</h2>
            <div className="flex gap-2">
              {['all', 'reward', 'performance'].map(t => (
                <button 
                  key={t} 
                  onClick={() => setActiveTab(t)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                    activeTab === t ? 'bg-gray-900 text-white shadow-lg' : 'bg-white text-gray-400 border border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {recommendations.map((rec, i) => (
                <motion.div
                  key={rec.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 group cursor-pointer"
                >
                  <div className={`w-16 h-16 ${rec.bg} ${rec.color} rounded-[1.5rem] flex items-center justify-center shrink-0 shadow-inner group-hover:rotate-6 transition-transform`}>
                    <rec.icon size={32} />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-gray-900">{rec.title}</h4>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                        {rec.confidence}% Confidence
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed italic">"{rec.text}"</p>
                    <div className="flex items-center gap-4 pt-2">
                      <button className="text-xs font-bold text-gray-900 flex items-center gap-2 hover:underline">
                        Apply Now <ArrowRight size={14} />
                      </button>
                      <button className="text-xs font-bold text-gray-400 hover:text-gray-900">Dismiss</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Prediction Widgets */}
        <div className="space-y-8">
          {/* Productivity Prediction Graph */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-gray-900">Productivity Forecast</h3>
              <TrendingUp size={20} className="text-emerald-500" />
            </div>
            
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={predictionData}>
                  <defs>
                    <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Tooltip contentStyle={{ borderRadius: '16px', border: 'none' }} />
                  <Area type="monotone" dataKey="predicted" stroke="#10b981" strokeWidth={3} fill="url(#colorPred)" />
                  <Area type="monotone" dataKey="current" stroke="#818cf8" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest mt-4">
              Projected +15% output increase for Friday
            </p>
          </div>

          {/* Quick AI Tip Widget */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles size={24} className="text-amber-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Daily Pro-Tip</span>
              </div>
              <h4 className="text-2xl font-bold mb-4">Focus Mode Alpha</h4>
              <p className="text-white/80 text-sm leading-relaxed mb-8">
                "Based on your recent activity, turning off Slack notifications for 90 minutes today could boost your output by 22%."
              </p>
              <button className="w-full py-4 bg-white/20 hover:bg-white/30 rounded-2xl font-bold text-xs transition-all flex items-center justify-center gap-2">
                Enable Focus Mode <Zap size={14} />
              </button>
            </div>
            {/* Background Blur Shape */}
            <div className="absolute top-[-20%] right-[-20%] w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsPage;
