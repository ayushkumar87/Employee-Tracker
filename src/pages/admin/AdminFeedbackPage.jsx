import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Smile, 
  Frown, 
  Meh, 
  BrainCircuit, 
  Search, 
  Filter, 
  TrendingUp, 
  CheckCircle2, 
  XCircle,
  MoreVertical,
  Reply,
  Sparkles,
  Zap,
  BarChart3,
  Heart
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useAdmin } from '../../context/AdminContext';

const sentimentData = [
  { name: 'Positive', value: 65, color: '#10b981' },
  { name: 'Neutral', value: 25, color: '#818cf8' },
  { name: 'Negative', value: 10, color: '#f43f5e' },
];

const satisfactionTrend = [
  { month: 'Jan', score: 82 },
  { month: 'Feb', score: 85 },
  { month: 'Mar', score: 80 },
  { month: 'Apr', score: 88 },
  { month: 'May', score: 92 },
];

const AdminFeedbackPage = () => {
  const { feedback, showToast } = useAdmin();
  const [filter, setFilter] = useState('All');
  const [replyId, setReplyId] = useState(null);
  const [replyText, setReplyText] = useState('');

  const filteredFeedback = feedback.filter(fb => filter === 'All' || fb.sentiment === filter);

  const handleReply = (e) => {
    e.preventDefault();
    showToast(`Reply sent to ${feedback.find(f => f.id === replyId)?.empName}`);
    setReplyId(null);
    setReplyText('');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Sentiment Analytics</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Voice of Employees</h1>
          <p className="text-gray-500 mt-1">Real-time feedback monitoring, sentiment analysis, and AI culture insights.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl text-gray-600 font-bold hover:bg-gray-50 transition-all shadow-sm">
            <TrendingUp size={20} /> Satisfaction: 92%
          </button>
        </div>
      </div>

      {/* Top Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sentiment Distribution */}
        <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl">
          <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
            <BrainCircuit className="text-emerald-500" /> Sentiment Mix
          </h3>
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <Smile size={32} className="text-emerald-500 mb-1" />
              <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Positive</span>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-2">
            {sentimentData.map((item, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-2xl text-center">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{item.name}</p>
                <p className="text-sm font-black text-gray-900">{item.value}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Culture Trend Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
              <BarChart3 className="text-indigo-500" /> Happiness Index
            </h3>
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">Up 4.2%</span>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={satisfactionTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 900, fontSize: '12px' }}
                />
                <Bar dataKey="score" fill="#818cf8" radius={[10, 10, 10, 10]} barSize={45} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Main Feedback Feed */}
      <div className="bg-white rounded-[3.5rem] border border-gray-100 shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h3 className="text-2xl font-black text-gray-900">Interactive Activity Feed</h3>
          <div className="flex gap-2 bg-gray-50 p-1.5 rounded-2xl">
            {['All', 'Positive', 'Neutral', 'Negative'].map(t => (
              <button 
                key={t}
                onClick={() => setFilter(t)}
                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === t ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-400 hover:text-gray-900'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          <AnimatePresence mode="popLayout">
            {filteredFeedback.map((fb, i) => (
              <motion.div
                key={fb.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className="p-8 hover:bg-gray-50/50 transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center font-black text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all shadow-inner relative">
                      {fb.empName[0]}
                      <div className={`absolute -bottom-1 -right-1 p-1 rounded-lg bg-white shadow-md ${
                        fb.sentiment === 'Positive' ? 'text-emerald-500' : fb.sentiment === 'Negative' ? 'text-rose-500' : 'text-amber-500'
                      }`}>
                        {fb.sentiment === 'Positive' ? <Smile size={14} /> : fb.sentiment === 'Negative' ? <Frown size={14} /> : <Meh size={14} />}
                      </div>
                    </div>
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center gap-3">
                        <span className="text-base font-black text-gray-900">{fb.empName}</span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{fb.date}</span>
                        <span className="px-3 py-0.5 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest">
                          {fb.type}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-gray-600 leading-relaxed italic">
                        "{fb.text}"
                      </p>
                      
                      <div className="pt-4 flex gap-6">
                        <button 
                          onClick={() => setReplyId(fb.id)}
                          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-700"
                        >
                          <Reply size={14} /> Respond
                        </button>
                        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-rose-600 transition-colors">
                          <Heart size={14} /> Celebrate
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className={`px-4 py-2 rounded-2xl border text-[10px] font-black uppercase tracking-widest ${
                      fb.sentiment === 'Positive' ? 'border-emerald-100 bg-emerald-50 text-emerald-600' : 
                      fb.sentiment === 'Negative' ? 'border-rose-100 bg-rose-50 text-rose-600' : 'border-amber-100 bg-amber-50 text-amber-600'
                    }`}>
                      {fb.sentiment} Sentiment
                    </div>
                    <button className="p-2 text-gray-300 hover:text-gray-900 transition-colors">
                      <MoreVertical size={20} />
                    </button>
                  </div>
                </div>

                {/* Reply Section */}
                <AnimatePresence>
                  {replyId === fb.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-6 overflow-hidden"
                    >
                      <form onSubmit={handleReply} className="flex gap-4">
                        <input 
                          autoFocus
                          placeholder="Type your motivational response..."
                          className="flex-1 bg-white border border-gray-100 rounded-2xl px-6 py-4 text-sm font-medium focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all"
                          value={replyText}
                          onChange={e => setReplyText(e.target.value)}
                        />
                        <button className="gradient-btn px-8 py-4 rounded-2xl text-white font-black text-xs uppercase tracking-widest shadow-xl">
                          Send
                        </button>
                        <button type="button" onClick={() => setReplyId(null)} className="px-6 py-4 bg-gray-100 text-gray-500 rounded-2xl font-black text-xs uppercase tracking-widest">
                          Cancel
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* AI Recommendation Bar */}
      <div className="bg-gray-900 p-10 rounded-[3rem] text-white relative overflow-hidden">
        <div className="relative z-10 grid md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6 text-emerald-400">
              <Sparkles size={24} />
              <span className="text-xs font-black uppercase tracking-widest">AI Culture Strategist</span>
            </div>
            <h3 className="text-3xl font-black mb-6 tracking-tight">Focus on "Coffee Culture"</h3>
            <p className="text-gray-400 text-base leading-relaxed font-medium">
              AI has detected 4 mentions of "Coffee" in improvement requests. <span className="text-emerald-400 font-bold">Sentiment Analysis</span> suggests that upgrading the office refreshments would result in a predicted <span className="text-white font-bold">15% boost</span> in office attendance on Mondays.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <button className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl shadow-2xl shadow-emerald-600/30 transition-all uppercase tracking-widest text-xs">
              Execute Upgrade
            </button>
            <button className="w-full py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest text-xs">
              Review Mentions
            </button>
          </div>
        </div>
        <div className="absolute top-[-30%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>
    </div>
  );
};

export default AdminFeedbackPage;
