import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Trophy, 
  Calendar, 
  TrendingUp, 
  DollarSign, 
  Activity, 
  Sparkles, 
  BrainCircuit,
  ArrowUpRight,
  Target,
  Zap,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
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
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const analyticsData = [
  { month: 'Jan', performance: 85, attendance: 92, rewards: 4500 },
  { month: 'Feb', performance: 88, attendance: 90, rewards: 5200 },
  { month: 'Mar', performance: 84, attendance: 95, rewards: 4800 },
  { month: 'Apr', performance: 90, attendance: 94, rewards: 6100 },
  { month: 'May', performance: 92, attendance: 96, rewards: 5800 },
];

const distributionData = [
  { name: 'Engineering', value: 400, color: '#10b981' },
  { name: 'Sales', value: 300, color: '#818cf8' },
  { name: 'Marketing', value: 300, color: '#f59e0b' },
  { name: 'HR', value: 200, color: '#f43f5e' },
];

const AdminOverview = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      {/* Header with AI Insight */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Global Intelligence Center</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Executive Dashboard</h1>
          <p className="text-gray-500 mt-1 font-medium">Holistic organizational performance monitoring and neural predictive insights.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gray-900 px-8 py-6 rounded-[2.5rem] border border-gray-800 shadow-2xl relative overflow-hidden group"
        >
          <div className="relative z-10 flex items-center gap-6">
            <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-400 group-hover:scale-110 transition-transform">
              <Sparkles size={32} />
            </div>
            <div>
              <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">AI Smart Tip</p>
              <h3 className="text-white font-bold text-sm max-w-[250px] leading-relaxed">
                Reward engagement is up <span className="text-emerald-400">24%</span> this week. Recommend releasing "Summer Coffee" badge now.
              </h3>
            </div>
          </div>
          <div className="absolute top-[-50%] right-[-10%] w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px]" />
        </motion.div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Global Workforce', value: '1,248', sub: '4 New Onboarded', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Avg. Punctuality', value: '94.2%', sub: '+2.1% Growth', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Points Distributed', value: '854K', sub: '92% Redeemed', icon: Trophy, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Active Payroll', value: '$840K', sub: 'Budget: Healthy', icon: DollarSign, color: 'text-indigo-500', bg: 'bg-indigo-50' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all"
          >
            <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-6`}>
              <stat.icon size={28} />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-4xl font-black text-gray-900 mt-1 tracking-tighter">{stat.value}</h3>
            <p className="text-[10px] text-emerald-600 mt-2 font-black uppercase tracking-wider">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Analytics Central */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Performance Area Chart */}
        <div className="xl:col-span-2 bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <div>
              <h3 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                <TrendingUp className="text-emerald-500" /> Growth & Performance
              </h3>
              <p className="text-xs text-gray-400 font-bold uppercase mt-1">Holistic organizational KPIs over time</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-gray-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg">Weekly</button>
              <button className="px-4 py-2 bg-gray-50 text-gray-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100">Monthly</button>
            </div>
          </div>
          
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAtt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)' }}
                  itemStyle={{ fontWeight: 900, fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="performance" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorPerf)" />
                <Area type="monotone" dataKey="attendance" stroke="#818cf8" strokeWidth={4} fillOpacity={1} fill="url(#colorAtt)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dept. Distribution & Small Insights */}
        <div className="space-y-8">
          <div className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-2xl">
            <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
              <Target className="text-amber-500" /> Workforce Mix
            </h3>
            <div className="h-[250px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-black text-gray-900">1.2K</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Emp.</span>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              {distributionData.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs font-black text-gray-600 uppercase tracking-widest">{item.name}</span>
                  </div>
                  <span className="text-xs font-black text-gray-900">{((item.value / 1200) * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Alert Card */}
          <div className="bg-rose-500 p-8 rounded-[3rem] text-white shadow-xl shadow-rose-500/20 relative overflow-hidden group cursor-pointer">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle size={24} />
                <span className="text-xs font-black uppercase tracking-widest">Urgent Action</span>
              </div>
              <h4 className="text-xl font-black mb-2 tracking-tight">4 Leave Requests Pending</h4>
              <p className="text-white/80 text-xs font-medium leading-relaxed">
                Project "Titan" velocity might drop if all requests are approved today.
              </p>
            </div>
            <div className="absolute bottom-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
          </div>
        </div>
      </div>

      {/* AI Strategy Advisor Section */}
      <div className="bg-gray-900 p-12 rounded-[4rem] text-white relative overflow-hidden">
        <div className="relative z-10 grid lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6 text-emerald-400">
              <BrainCircuit size={32} />
              <span className="text-sm font-black uppercase tracking-[0.3em]">AI Strategy Advisor</span>
            </div>
            <h3 className="text-4xl font-black mb-8 tracking-tighter leading-tight">
              Burnout Risk Detected in <br/>
              <span className="text-emerald-400 italic">Engineering Department</span>
            </h3>
            <p className="text-gray-400 text-lg font-medium leading-relaxed max-w-3xl">
              Our neural models have analyzed work hour patterns and feedback sentiment. We've detected a <span className="text-white font-bold">14% increase</span> in late-night activity. We recommend an immediate "Rest & Recharge" bonus campaign for the team.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <button className="w-full py-6 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-[2rem] shadow-2xl shadow-emerald-600/30 transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-3">
              <Zap size={20} /> Deploy Initiative
            </button>
            <button className="w-full py-6 bg-white/5 border border-white/10 text-white font-black rounded-[2rem] hover:bg-white/10 transition-all uppercase tracking-widest text-sm">
              View Detailed Risk Map
            </button>
          </div>
        </div>
        <div className="absolute top-[-50%] right-[-10%] w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px]" />
      </div>

      {/* Bottom Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Generate Reports', icon: CheckCircle2, color: 'text-emerald-500' },
          { label: 'Manage Roles', icon: ShieldCheck, color: 'text-indigo-500' },
          { label: 'System Settings', icon: Zap, color: 'text-amber-500' },
        ].map((action, i) => (
          <button key={i} className="flex items-center justify-between p-6 bg-white border border-gray-100 rounded-3xl hover:border-emerald-500 group transition-all">
            <div className="flex items-center gap-4">
              <div className={`p-3 bg-gray-50 rounded-xl group-hover:bg-emerald-50 transition-colors ${action.color}`}>
                <action.icon size={20} />
              </div>
              <span className="text-sm font-black text-gray-700 uppercase tracking-widest">{action.label}</span>
            </div>
            <ArrowUpRight size={18} className="text-gray-300 group-hover:text-emerald-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
          </button>
        ))}
      </div>
    </div>
  );
};

const ShieldCheck = ({ size, className, ...props }) => (
  <CheckCircle2 size={size} className={className} {...props} />
);

export default AdminOverview;
