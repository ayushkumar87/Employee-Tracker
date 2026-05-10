import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Smile, 
  Meh, 
  Frown, 
  Send, 
  Search, 
  Filter, 
  ThumbsUp, 
  BrainCircuit,
  MessageCircle,
  TrendingUp,
  BarChart3,
  Heart,
  AlertCircle,
  Sparkles,
  Cloud,
  ChevronRight,
  User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';

const sentimentData = [
  { name: 'Positive', value: 65, color: '#10b981' },
  { name: 'Neutral', value: 25, color: '#94a3b8' },
  { name: 'Negative', value: 10, color: '#f43f5e' },
];

const emotionData = [
  { emotion: 'Joy', value: 75, color: 'bg-emerald-500' },
  { emotion: 'Trust', value: 82, color: 'bg-blue-500' },
  { emotion: 'Frustration', value: 12, color: 'bg-rose-500' },
  { emotion: 'Surprise', value: 45, color: 'bg-amber-500' },
];

const moodHistory = [
  { date: 'Mon', score: 8.2 },
  { date: 'Tue', score: 7.8 },
  { date: 'Wed', score: 8.5 },
  { date: 'Thu', score: 8.0 },
  { date: 'Fri', score: 9.1 },
];

const FeedbackPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [feedbackType, setFeedbackType] = useState('anonymous');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const displayName = user?.name || 'Employee';

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowForm(false);
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">AI Feedback Analysis</h1>
          <p className="text-gray-500 mt-1">Real-time sentiment tracking and NLP-driven emotion detection.</p>
        </div>
        
        <button 
          onClick={() => setShowForm(true)}
          className="gradient-btn px-8 py-4 rounded-2xl text-white font-bold flex items-center gap-3 shadow-xl hover:scale-105 transition-transform"
        >
          <MessageCircle size={20} /> Submit New Feedback
        </button>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Mood Trend Analysis */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                <TrendingUp size={20} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Weekly Mood Index</h3>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Current Happiness</p>
              <p className="text-2xl font-black text-emerald-600">8.4/10</p>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={moodHistory}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={4} fill="url(#colorMood)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* AI Emotion Detection */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <Sparkles size={20} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Emotion Profile</h3>
          </div>
          
          <div className="space-y-6">
            {emotionData.map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                  <span className="text-gray-400">{item.emotion}</span>
                  <span className="text-gray-900">{item.value}%</span>
                </div>
                <div className="w-full bg-gray-50 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    className={`h-full ${item.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <BrainCircuit size={16} className="text-blue-500" />
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">AI Observation</span>
            </div>
            <p className="text-[11px] text-gray-600 leading-relaxed italic">
              "Trust levels are peaking this week following the transparent release of the new bonus roadmap."
            </p>
          </div>
        </motion.div>
      </div>

      {/* Second Row: Word Cloud & Sentiment Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Word Cloud Visualization (Mocked UI) */}
        <div className="bg-gray-900 p-8 rounded-[2.5rem] text-white overflow-hidden relative min-h-[300px] flex flex-col justify-center">
          <h3 className="text-lg font-bold mb-8 relative z-10">Common Feedback Themes</h3>
          <div className="flex flex-wrap gap-4 justify-center relative z-10">
            {[
              { word: 'Remote Work', size: 'text-3xl', color: 'text-emerald-400' },
              { word: 'Culture', size: 'text-xl', color: 'text-white' },
              { word: 'Rewards', size: 'text-4xl', color: 'text-blue-400' },
              { word: 'Communication', size: 'text-lg', color: 'text-gray-400' },
              { word: 'Bonus', size: 'text-2xl', color: 'text-amber-400' },
              { word: 'Meetings', size: 'text-xl', color: 'text-rose-400' },
              { word: 'Flexibility', size: 'text-2xl', color: 'text-emerald-200' },
            ].map((tag, i) => (
              <motion.span 
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className={`${tag.size} font-black hover:scale-110 transition-transform cursor-pointer ${tag.color}`}
              >
                {tag.word}
              </motion.span>
            ))}
          </div>
          <div className="absolute top-[-20%] left-[-20%] w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]"></div>
        </div>

        {/* Positive/Negative Ratio */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-gray-900">Sentiment Distribution</h3>
            <div className="flex gap-4">
              {sentimentData.map(item => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={8} dataKey="value">
                    {sentimentData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-6">
              {[
                { label: 'Positive', val: 65, color: 'bg-emerald-500' },
                { label: 'Negative', val: 10, color: 'bg-rose-500' },
              ].map(stat => (
                <div key={stat.label} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <h4 className="text-sm font-bold text-gray-900">{stat.label} Feedback Ratio</h4>
                    <span className="text-xl font-black text-gray-900">{stat.val}%</span>
                  </div>
                  <div className="w-full bg-gray-50 h-3 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stat.val}%` }}
                      className={`h-full ${stat.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Submission Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isSubmitting && setShowForm(false)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                      <MessageSquare size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Submit Feedback</h3>
                  </div>
                  <button onClick={() => setShowForm(false)} className="p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-all">
                    <AlertCircle size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Feedback Type Toggle */}
                  <div className="bg-gray-50 p-1.5 rounded-2xl flex gap-2">
                    <button 
                      type="button"
                      onClick={() => setFeedbackType('anonymous')}
                      className={`flex-1 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                        feedbackType === 'anonymous' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      <Sparkles size={14} /> Anonymous
                    </button>
                    <button 
                      type="button"
                      onClick={() => setFeedbackType('named')}
                      className={`flex-1 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                        feedbackType === 'named' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      <User size={14} /> As {displayName}
                    </button>
                  </div>

                  {/* Text Input */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">How can we improve?</label>
                    <textarea 
                      required
                      placeholder="Share your thoughts, concerns, or suggestions..."
                      className="w-full h-40 p-6 bg-gray-50 border border-gray-100 rounded-3xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:bg-white focus:border-emerald-500 transition-all resize-none"
                    ></textarea>
                  </div>

                  {/* Emotion Picker */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">How do you feel today?</label>
                    <div className="flex justify-between gap-2">
                      {[
                        { icon: Smile, label: 'Happy', color: 'hover:bg-emerald-50 hover:text-emerald-500' },
                        { icon: Meh, label: 'Neutral', color: 'hover:bg-amber-50 hover:text-amber-500' },
                        { icon: Frown, label: 'Frustrated', color: 'hover:bg-rose-50 hover:text-rose-500' },
                        { icon: Heart, label: 'Grateful', color: 'hover:bg-pink-50 hover:text-pink-500' },
                      ].map((item, i) => (
                        <button 
                          key={i} 
                          type="button"
                          className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-50 transition-all group ${item.color}`}
                        >
                          <item.icon size={24} />
                          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-current">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="w-full py-5 rounded-2xl gradient-btn text-white font-bold flex items-center justify-center gap-3 shadow-xl disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Analyzing Sentiment...
                      </>
                    ) : (
                      <>
                        <Send size={20} /> Send Feedback
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FeedbackPage;
