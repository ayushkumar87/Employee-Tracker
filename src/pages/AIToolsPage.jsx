import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit, BarChart3, Palette, Code2, Sparkles, TrendingUp,
  MessageSquare, Zap, Target, CheckCircle2, ArrowRight, Activity,
  Award, AlertCircle, Cpu, GitBranch, Layers
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line
} from 'recharts';

const mlData = [
  { month: 'Jan', score: 72, predicted: 75 },
  { month: 'Feb', score: 78, predicted: 80 },
  { month: 'Mar', score: 75, predicted: 82 },
  { month: 'Apr', score: 85, predicted: 87 },
  { month: 'May', score: 88, predicted: 91 },
  { month: 'Jun', score: 91, predicted: 94 },
];

const deptData = [
  { dept: 'Engineering', rewards: 420, attendance: 95, performance: 88 },
  { dept: 'Sales', rewards: 380, attendance: 90, performance: 92 },
  { dept: 'HR', rewards: 310, attendance: 97, performance: 85 },
  { dept: 'Design', rewards: 290, attendance: 93, performance: 90 },
  { dept: 'Finance', rewards: 260, attendance: 96, performance: 87 },
];

const radarData = [
  { subject: 'Attendance', A: 92 }, { subject: 'Performance', A: 88 },
  { subject: 'Feedback', A: 95 }, { subject: 'Productivity', A: 85 },
  { subject: 'Teamwork', A: 90 }, { subject: 'Innovation', A: 78 },
];

const copilotSuggestions = [
  { id: 1, type: 'reward', text: 'John D. qualifies for "Star Performer" bonus — 3 consecutive top-rated sprints.', confidence: 97, icon: Award, color: 'text-amber-500', bg: 'bg-amber-50' },
  { id: 2, type: 'attendance', text: 'Attendance anomaly detected for Team Alpha on Fridays. Recommend Flex-Friday policy.', confidence: 91, icon: AlertCircle, color: 'text-rose-500', bg: 'bg-rose-50' },
  { id: 3, type: 'performance', text: 'ML model predicts 18% productivity gain if Sarah M. is assigned to Project Phoenix.', confidence: 94, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50' },
];

const badges = [
  { name: 'Excellence Award', color: 'from-amber-400 to-orange-500', icon: '🏆' },
  { name: 'Team Hero', color: 'from-emerald-400 to-teal-500', icon: '🦸' },
  { name: 'Innovation Star', color: 'from-blue-400 to-indigo-500', icon: '⭐' },
  { name: 'Perfect Attendance', color: 'from-rose-400 to-pink-500', icon: '📅' },
];

const mlAlerts = [
  { label: 'Burnout Risk', employee: 'Mike R.', risk: 'High', color: 'text-rose-600 bg-rose-50' },
  { label: 'Top Performer', employee: 'Alice J.', risk: 'Predicted', color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Reward Due', employee: 'Bob S.', risk: 'Eligible', color: 'text-amber-600 bg-amber-50' },
];

const SectionHeader = ({ icon: Icon, label, title, subtitle, color }) => (
  <div className="mb-10">
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${color} text-sm font-bold mb-4`}>
      <Icon size={16} /> {label}
    </div>
    <h2 className="text-3xl font-black text-gray-900 tracking-tight">{title}</h2>
    <p className="text-gray-500 mt-2 max-w-2xl">{subtitle}</p>
  </div>
);

const AIToolsPage = () => {
  const [copilotInput, setCopilotInput] = useState('');
  const [copilotResponse, setCopilotResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCopilotQuery = () => {
    if (!copilotInput.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setCopilotResponse(`Copilot Analysis: Based on current data, ${copilotInput.toLowerCase().includes('bonus') ? 'the top 3 employees eligible for bonuses this quarter are Alice J. (Score: 98), John D. (Score: 95), and Sarah M. (Score: 92). Total bonus pool recommended: ₹1,50,000.' : copilotInput.toLowerCase().includes('attendance') ? 'Attendance is averaging 93.4% across all departments this month. Engineering leads at 95.2%. Recommend attention to Sales team with 88.1%.' : 'AI has analyzed 1,240 data points. Overall employee engagement score is 87.3/100, up 4.2% from last month. Key driver: improved feedback cycle.'}`);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-20 pb-16 animate-in fade-in duration-500">
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 animate-pulse">
              <Cpu size={26} />
            </div>
            <span className="text-xs font-black uppercase tracking-widest text-indigo-400">AI Tools Integration Hub</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Powered by <span className="text-indigo-400">4 AI Platforms</span></h1>
          <p className="text-gray-400 max-w-2xl text-lg">Microsoft Copilot · Power BI · Canva AI · Python ML Models — all integrated to make your reward system data-driven, fair, and efficient.</p>
          <div className="flex flex-wrap gap-4 mt-8">
            {['Microsoft Copilot', 'Power BI', 'Canva AI', 'Python / ML'].map((tool, i) => (
              <span key={i} className="px-4 py-2 bg-white/10 border border-white/10 rounded-xl text-sm font-bold text-white/80 backdrop-blur-sm">{tool}</span>
            ))}
          </div>
        </div>
        <div className="absolute top-[-20%] right-[-5%] w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px]" />
      </motion.div>

      {/* 1. Microsoft Copilot */}
      <section>
        <SectionHeader icon={MessageSquare} label="Microsoft Copilot" title="AI Copilot for HR Decisions"
          subtitle="Natural language queries powered by Copilot to analyze performance, attendance, and reward data instantly."
          color="bg-blue-50 text-blue-700" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-8 space-y-6">
            <h3 className="font-black text-gray-900 text-lg flex items-center gap-2"><Sparkles size={18} className="text-blue-500" /> Ask Copilot</h3>
            <div className="space-y-3">
              {['Who deserves a bonus this quarter?', 'Show attendance trends for May', 'What is team engagement score?'].map((q, i) => (
                <button key={i} onClick={() => setCopilotInput(q)}
                  className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-2xl text-sm font-semibold text-blue-700 transition-all">
                  💬 {q}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={copilotInput} onChange={e => setCopilotInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleCopilotQuery()}
                placeholder="Ask Copilot anything about your team..."
                className="flex-1 px-4 py-3 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
              <button onClick={handleCopilotQuery}
                className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-bold transition-all flex items-center gap-2">
                {loading ? <span className="animate-spin">⟳</span> : <ArrowRight size={16} />}
              </button>
            </div>
            {copilotResponse && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="p-5 bg-blue-50 rounded-2xl border border-blue-100">
                <p className="text-xs font-black text-blue-600 uppercase tracking-widest mb-2">Copilot Response</p>
                <p className="text-sm text-gray-700 leading-relaxed">{copilotResponse}</p>
              </motion.div>
            )}
          </div>
          <div className="space-y-4">
            <h3 className="font-black text-gray-900 text-lg">Smart Recommendations</h3>
            {copilotSuggestions.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                whileHover={{ x: 6 }}
                className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex gap-5 cursor-pointer">
                <div className={`w-12 h-12 ${s.bg} ${s.color} rounded-2xl flex items-center justify-center shrink-0`}>
                  <s.icon size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-black uppercase tracking-widest text-gray-400">{s.type}</span>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">{s.confidence}% conf.</span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{s.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Power BI */}
      <section>
        <SectionHeader icon={BarChart3} label="Power BI" title="Power BI Analytics Dashboard"
          subtitle="Comprehensive visual reports on attendance, performance, and reward distribution — Power BI style."
          color="bg-yellow-50 text-yellow-700" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-black text-gray-900">Department Reward Distribution</h3>
              <span className="text-xs font-bold text-yellow-600 bg-yellow-50 px-3 py-1 rounded-xl">Power BI Report</span>
            </div>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptData} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                  <Bar dataKey="rewards" fill="#f59e0b" radius={[8, 8, 0, 0]} name="Reward Points" />
                  <Bar dataKey="attendance" fill="#10b981" radius={[8, 8, 0, 0]} name="Attendance %" />
                  <Bar dataKey="performance" fill="#6366f1" radius={[8, 8, 0, 0]} name="Performance" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="font-black text-gray-900 mb-6">Employee Radar</h3>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#f1f5f9" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} />
                  <Radar name="Score" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.15} strokeWidth={2} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[{ label: 'Avg Score', value: '88.0' }, { label: 'Top Dept', value: 'HR' },
                { label: 'Total Rewards', value: '1,660' }, { label: 'Reports', value: '24' }].map((s, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-2xl text-center">
                  <p className="text-lg font-black text-gray-900">{s.value}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Canva AI */}
      <section>
        <SectionHeader icon={Palette} label="Canva AI" title="Canva AI Badge & Certificate Designer"
          subtitle="Auto-generate beautiful reward certificates and achievement badges using Canva AI design templates."
          color="bg-pink-50 text-pink-700" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="font-black text-gray-900 mb-6">Badge Gallery — AI Generated</h3>
            <div className="grid grid-cols-2 gap-4">
              {badges.map((b, i) => (
                <motion.div key={i} whileHover={{ scale: 1.05, rotate: 2 }}
                  className={`bg-gradient-to-br ${b.color} p-6 rounded-[2rem] text-white text-center shadow-lg cursor-pointer`}>
                  <div className="text-4xl mb-3">{b.icon}</div>
                  <p className="text-xs font-black uppercase tracking-widest opacity-90">{b.name}</p>
                  <p className="text-[10px] mt-1 opacity-70">Canva AI • Auto-generated</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-pink-500 to-rose-600 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-xs font-black uppercase tracking-widest opacity-80 mb-2">Canva AI Certificate</p>
                <h3 className="text-2xl font-black mb-1">Certificate of Excellence</h3>
                <p className="opacity-80 text-sm mb-6">This certifies that <strong>John Doe</strong> has achieved outstanding performance in Q2 2026.</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] opacity-70 uppercase tracking-widest">Score</p>
                    <p className="text-3xl font-black">98/100</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl border-4 border-white/30">🏆</div>
                </div>
                <button className="mt-6 w-full py-3 bg-white/20 hover:bg-white/30 rounded-2xl text-sm font-black transition-all flex items-center justify-center gap-2">
                  <Palette size={16} /> Generate with Canva AI
                </button>
              </div>
              <div className="absolute -bottom-8 -right-8 w-36 h-36 bg-white/10 rounded-full blur-2xl" />
            </div>
            <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h4 className="font-black text-gray-900 mb-4 flex items-center gap-2"><Layers size={18} className="text-pink-500" /> Auto-Design Features</h4>
              {['AI selects brand colors from company palette', 'Employee photo auto-cropped and styled', 'Dynamic data fills score, date, and name', 'One-click PDF export and email delivery'].map((f, i) => (
                <div key={i} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
                  <CheckCircle2 size={16} className="text-pink-500 shrink-0" />
                  <p className="text-sm text-gray-600">{f}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Python / ML Models */}
      <section>
        <SectionHeader icon={Code2} label="Python / ML Models" title="Python ML Performance Predictor"
          subtitle="Scikit-learn and TensorFlow models analyze attendance, feedback, and KPI data to predict rewards and detect risks."
          color="bg-emerald-50 text-emerald-700" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-black text-gray-900">Performance Score Prediction (ML Model)</h3>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-xl flex items-center gap-1">
                <Activity size={12} /> Live Model
              </span>
            </div>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mlData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} />
                  <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                  <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fill="url(#colorScore)" name="Actual Score" />
                  <Area type="monotone" dataKey="predicted" stroke="#6366f1" strokeWidth={3} strokeDasharray="6 3" fill="url(#colorPred)" name="ML Predicted" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex gap-6 mt-4 justify-center">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500"><div className="w-4 h-1 bg-emerald-500 rounded" /> Actual Score</div>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500"><div className="w-4 h-1 bg-indigo-500 rounded border-dashed border-t-2 border-indigo-500" /> ML Predicted</div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-gray-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <GitBranch size={18} className="text-emerald-400" />
                  <span className="text-xs font-black uppercase tracking-widest text-emerald-400">Model Stack</span>
                </div>
                {[{ name: 'Scikit-learn', desc: 'Reward classification', badge: 'v1.4' },
                  { name: 'TensorFlow', desc: 'Burnout detection LSTM', badge: 'v2.15' },
                  { name: 'Pandas', desc: 'Data pipeline & ETL', badge: 'v2.1' },
                  { name: 'FastAPI', desc: 'ML model serving', badge: 'v0.110' }].map((m, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 mb-2">
                    <div>
                      <p className="text-xs font-black text-white">{m.name}</p>
                      <p className="text-[10px] text-gray-500">{m.desc}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">{m.badge}</span>
                  </div>
                ))}
              </div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-[60px]" />
            </div>
            <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h4 className="font-black text-gray-900 mb-4">ML Risk & Reward Alerts</h4>
              {mlAlerts.map((a, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{a.label}</p>
                    <p className="text-sm font-bold text-gray-900">{a.employee}</p>
                  </div>
                  <span className={`text-[10px] font-black px-3 py-1 rounded-xl ${a.color}`}>{a.risk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIToolsPage;
