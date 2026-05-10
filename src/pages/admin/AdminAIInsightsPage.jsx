import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BrainCircuit, 
  Search, 
  Filter, 
  MessageSquare, 
  Eye, 
  ShieldCheck, 
  Zap, 
  Sparkles,
  BarChart3,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  XCircle,
  MoreVertical,
  Activity,
  User,
  History
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const aiInteractionData = [
  { time: '09:00', interactions: 12, accuracy: 98 },
  { time: '10:00', interactions: 45, accuracy: 95 },
  { time: '11:00', interactions: 68, accuracy: 97 },
  { time: '12:00', interactions: 32, accuracy: 94 },
  { time: '01:00', interactions: 85, accuracy: 96 },
  { time: '02:00', interactions: 92, accuracy: 98 },
  { time: '03:00', interactions: 74, accuracy: 95 },
];

const AdminAIInsightsPage = () => {
  const [activeTab, setActiveTab] = useState('Monitoring'); // Monitoring, Accuracy, Settings
  const [selectedLog, setSelectedLog] = useState(null);

  const aiLogs = [
    { id: 1, user: 'sk', query: 'How many reward points do I have?', response: 'You currently have 1,250 points. You are only 250 points away from a Coffee Kit!', sentiment: 'Helpful', accuracy: 99, time: '2 mins ago' },
    { id: 2, user: 'Sarah Miller', query: 'Can I take a leave next Friday?', response: 'Friday, May 15th is available. AI projects low team impact for that date.', sentiment: 'Predictive', accuracy: 95, time: '15 mins ago' },
    { id: 3, user: 'Mike Ross', query: 'Show me my performance trends.', response: 'Your punctuality has increased by 12% this month. Keep it up!', sentiment: 'Motivational', accuracy: 98, time: '1 hour ago' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Neural Network Monitoring</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">AI Insights Control</h1>
          <p className="text-gray-500 mt-1">Audit AI interactions, monitor accuracy, and refine neural responses.</p>
        </div>
        
        <div className="flex bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm">
          {['Monitoring', 'Accuracy', 'Training'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all ${
                activeTab === tab 
                ? 'bg-gray-900 text-white shadow-lg' 
                : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total AI Sessions', value: '1,420', sub: '+18% this week', icon: MessageSquare, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Avg. Accuracy', value: '97.2%', sub: 'Based on 4k logs', icon: ShieldCheck, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Latency', value: '1.2s', sub: 'Optimal performance', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Neural Health', value: 'Stable', sub: 'Gemini 1.5 Flash', icon: BrainCircuit, color: 'text-indigo-500', bg: 'bg-indigo-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-black text-gray-900 mt-1 tracking-tighter">{stat.value}</h3>
            <p className="text-[10px] text-gray-500 mt-1 font-bold">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
              <TrendingUp className="text-emerald-500" /> Neural Activity Feed
            </h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Live Updates</span>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={aiInteractionData}>
                <defs>
                  <linearGradient id="colorInter" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 900, fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="interactions" stroke="#818cf8" strokeWidth={4} fillOpacity={1} fill="url(#colorInter)" />
                <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Performance Card */}
        <div className="bg-gray-900 p-8 rounded-[3rem] text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8 text-indigo-400">
              <Sparkles size={24} />
              <span className="text-xs font-black uppercase tracking-widest">Model Intelligence</span>
            </div>
            <h3 className="text-3xl font-black mb-4 tracking-tighter leading-tight">Gemini 1.5 Flash <br/><span className="text-indigo-400">Pro-Optimized</span></h3>
            <p className="text-gray-400 text-sm font-medium leading-relaxed mb-8">
              The neural engine is currently operating at <span className="text-emerald-400 font-bold">peak efficiency</span>. No halluncination risks detected in the last 500 sessions.
            </p>
            
            <div className="space-y-4">
              {[
                { label: 'Inference Speed', value: '0.8s' },
                { label: 'Context Window', value: '1M tokens' },
                { label: 'Safety Filters', value: 'Maximum' },
              ].map(m => (
                <div key={m.label} className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{m.label}</span>
                  <span className="text-xs font-black text-indigo-400">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full mt-10 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-black text-xs uppercase tracking-widest transition-all relative z-10 shadow-xl shadow-indigo-600/20">
            Recalibrate Weights
          </button>
          <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]" />
        </div>
      </div>

      {/* Interaction Logs */}
      <div className="bg-white rounded-[3.5rem] border border-gray-100 shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center justify-between flex-wrap gap-4">
          <h3 className="text-2xl font-black text-gray-900">Interaction Auditor</h3>
          <div className="flex gap-2">
            <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:bg-gray-100"><Search size={18} /></button>
            <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:bg-gray-100"><Filter size={18} /></button>
          </div>
        </div>
        
        <div className="divide-y divide-gray-50">
          {aiLogs.map((log) => (
            <div key={log.id} className="p-8 hover:bg-gray-50/50 transition-all group flex items-start justify-between">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center font-black text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all shadow-inner">
                  {log.user[0]}
                </div>
                <div className="space-y-2 max-w-xl">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black text-gray-900">{log.user}</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{log.time}</span>
                  </div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-[0.15em] mb-1">User Query:</p>
                  <p className="text-sm font-bold text-gray-600">"{log.query}"</p>
                  <p className="text-xs font-black text-indigo-600 uppercase tracking-[0.15em] mt-4 mb-1">AI Response:</p>
                  <p className="text-sm font-medium text-gray-800 leading-relaxed italic">"{log.response}"</p>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-4">
                <div className="flex items-center gap-2">
                  <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    log.accuracy > 97 ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {log.accuracy}% Confident
                  </div>
                  <button className="p-2 text-gray-300 hover:text-gray-900 transition-colors">
                    <MoreVertical size={20} />
                  </button>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all">
                    Approve
                  </button>
                  <button className="px-4 py-2 bg-rose-50 text-rose-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all">
                    Flag
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminAIInsightsPage;
