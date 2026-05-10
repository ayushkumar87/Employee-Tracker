import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Coins, 
  TrendingUp, 
  Award, 
  Target, 
  History, 
  ArrowRight, 
  Zap, 
  Trophy, 
  Gift,
  CheckCircle2,
  Calendar,
  Download,
  BrainCircuit,
  Filter,
  Search,
  PieChart as PieIcon,
  DollarSign,
  PlusCircle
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

const bonusData = [
  { month: 'Jan', bonus: 1200 },
  { month: 'Feb', bonus: 1500 },
  { month: 'Mar', bonus: 1800 },
  { month: 'Apr', bonus: 2200 },
  { month: 'May', bonus: 2500 },
];

const deptData = [
  { name: 'Engineering', value: 45, color: '#10b981' },
  { name: 'Marketing', value: 20, color: '#818cf8' },
  { name: 'Sales', value: 25, color: '#f59e0b' },
  { name: 'HR', value: 10, color: '#f43f5e' },
];

const employeeBonuses = [
  { id: 1, name: 'John Doe', dept: 'Engineering', amount: '$2,500', performance: '9.2', status: 'Approved' },
  { id: 2, name: 'Sarah Miller', dept: 'Design', amount: '$1,800', performance: '9.5', status: 'Pending' },
  { id: 3, name: 'Mike Ross', dept: 'Legal', amount: '$3,200', performance: '8.8', status: 'Paid' },
  { id: 4, name: 'Alice Johnson', dept: 'Engineering', amount: '$2,100', performance: '9.0', status: 'Approved' },
];

const BonusesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Bonus Management Dashboard</h1>
          <p className="text-gray-500 mt-1">Allocation, performance rewards, and AI-driven recommendations.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition-all shadow-sm"
          >
            {isExporting ? (
              <>
                <div className="w-4 h-4 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
                Generating PDF...
              </>
            ) : (
              <>
                <Download size={20} /> Export Report
              </>
            )}
          </button>
          <button className="gradient-btn px-6 py-3 rounded-xl text-white font-bold flex items-center gap-2 shadow-lg">
            <PlusCircle size={20} className="hidden md:block" /> Allocate Bonus
          </button>
        </div>
      </div>

      {/* Financial Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Budget', value: '$250,000', sub: 'Q2 Allocation', icon: DollarSign, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Allocated', value: '$185,400', sub: '74% used', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Avg. Bonus', value: '$2,450', sub: '+12% vs Q1', icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Top Reward', value: '$12,000', sub: 'Sales High', icon: Award, color: 'text-indigo-500', bg: 'bg-indigo-50' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
          >
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
            <p className="text-[10px] text-gray-500 mt-1">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Department Distribution */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
              <PieIcon size={20} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Dept. Distribution</h3>
          </div>
          
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={deptData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {deptData.map(item => (
              <div key={item.name} className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-gray-400">{item.name}</span>
                </div>
                <span className="text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bonus Trends */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <TrendingUp size={20} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Annual Bonus Trends</h3>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bonusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '16px', border: 'none' }} />
                <Bar dataKey="bonus" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* AI Recommendations & Employee Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Recommendations */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden h-full"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6 text-emerald-400">
                <BrainCircuit size={24} />
                <span className="text-xs font-bold uppercase tracking-widest">AI Recommendations</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Top Eligibility</h3>
              <div className="space-y-4">
                {[
                  { name: 'Sarah Miller', reason: '9.5 Performance + Zero Absents', bonus: '$2,500' },
                  { name: 'John Doe', reason: 'High velocity in Q2 Sprints', bonus: '$1,800' },
                ].map((rec, i) => (
                  <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <div className="flex justify-between items-center mb-1">
                      <h5 className="text-sm font-bold">{rec.name}</h5>
                      <span className="text-emerald-400 font-bold text-xs">{rec.bonus}</span>
                    </div>
                    <p className="text-[10px] text-gray-500 italic">{rec.reason}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 rounded-xl bg-white text-gray-900 font-bold text-xs hover:bg-emerald-50 transition-all">
                Approve All Suggestions
              </button>
            </div>
            <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-emerald-500/10 rounded-full blur-[60px]"></div>
          </motion.div>
        </div>

        {/* Employee Bonus Table */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-gray-900">Employee Bonus Log</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search employee..." 
                className="pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Employee</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Dept.</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Perf.</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {employeeBonuses.map((emp) => (
                  <tr key={emp.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-8 py-5 text-sm font-bold text-gray-900">{emp.name}</td>
                    <td className="px-8 py-5 text-sm text-gray-500">{emp.dept}</td>
                    <td className="px-8 py-5 text-sm font-bold text-emerald-600">{emp.performance}</td>
                    <td className="px-8 py-5 text-sm font-black text-gray-900">{emp.amount}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest border ${
                        emp.status === 'Paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                        emp.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                        'bg-blue-50 text-blue-600 border-blue-100'
                      }`}>
                        {emp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BonusesPage;
