import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  DollarSign, 
  TrendingUp, 
  BarChart3, 
  Users, 
  Calendar, 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight,
  PieChart as PieIcon,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Sparkles,
  Zap,
  Target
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
  Cell,
  LineChart,
  Line
} from 'recharts';
import { useAdmin } from '../../context/AdminContext';

const bonusData = [
  { month: 'Jan', amount: 4500 },
  { month: 'Feb', amount: 3200 },
  { month: 'Mar', amount: 5800 },
  { month: 'Apr', amount: 4900 },
  { month: 'May', amount: 6200 },
];

const deptBonus = [
  { name: 'Engineering', value: 45, color: '#10b981' },
  { name: 'Sales', value: 30, color: '#f59e0b' },
  { name: 'Marketing', value: 15, color: '#818cf8' },
  { name: 'HR', value: 10, color: '#f43f5e' },
];

const AdminBonusesPage = () => {
  const { employees, bonuses, grantBonus } = useAdmin();
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ empName: '', amount: '', type: 'Performance', reason: '' });

  const handleGrant = (e) => {
    e.preventDefault();
    grantBonus(formData);
    setShowModal(false);
    setFormData({ empName: '', amount: '', type: 'Performance', reason: '' });
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Financial Analytics</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Bonus Management</h1>
          <p className="text-gray-500 mt-1">Configure incentives, track bonus distributions, and AI-driven budgeting.</p>
        </div>
        
        <button 
          onClick={() => setShowModal(true)}
          className="gradient-btn px-8 py-4 rounded-2xl text-white font-black flex items-center gap-2 shadow-xl shadow-emerald-500/20 transition-all hover:scale-105"
        >
          <Plus size={20} /> Grant Bonus
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Disbursed', value: '$24,600', sub: '+12% from last month', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Avg. Bonus/Emp', value: '$875', sub: 'Calculated monthly', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Active Campaigns', value: '03', sub: '2 Performance, 1 Festival', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Incentive Score', value: '92/100', sub: 'High ROI detected', icon: Target, color: 'text-indigo-500', bg: 'bg-indigo-50' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm"
          >
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-black text-gray-900 mt-1 tracking-tighter">{stat.value}</h3>
            <p className="text-[10px] text-gray-500 mt-1 font-bold">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
              <BarChart3 className="text-emerald-500" /> Disbursement Trends
            </h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-gray-50 rounded-lg text-[10px] font-black uppercase text-gray-400 hover:bg-gray-100">Monthly</button>
              <button className="px-3 py-1 bg-gray-900 rounded-lg text-[10px] font-black uppercase text-white shadow-lg">Quarterly</button>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bonusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 900, fontSize: '12px' }}
                />
                <Bar dataKey="amount" fill="#10b981" radius={[8, 8, 8, 8]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl">
          <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
            <PieIcon className="text-indigo-500" /> Dept. Distribution
          </h3>
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deptBonus}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {deptBonus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-gray-900">$24K</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total</span>
            </div>
          </div>
          <div className="mt-8 space-y-4">
            {deptBonus.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-bold text-gray-600">{item.name}</span>
                </div>
                <span className="text-xs font-black text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bonus History Table */}
      <div className="bg-white rounded-[3.5rem] border border-gray-100 shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center justify-between flex-wrap gap-4">
          <h3 className="text-2xl font-black text-gray-900">Recent Transactions</h3>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search history..."
                className="pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <button className="p-2.5 bg-gray-50 rounded-xl text-gray-400 hover:bg-gray-100 transition-all">
              <Filter size={18} />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Employee</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Department</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {bonuses.map((bonus, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center font-black text-white shadow-lg">
                        {bonus.empName[0]}
                      </div>
                      <span className="text-sm font-black text-gray-900 group-hover:text-emerald-600 transition-colors">{bonus.empName}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-xs font-bold text-gray-500">{bonus.dept}</td>
                  <td className="px-8 py-6 text-sm font-black text-gray-900">${bonus.amount.toLocaleString()}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                      bonus.type === 'Performance' ? 'bg-indigo-50 text-indigo-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {bonus.type}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{bonus.date}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${bonus.status === 'Paid' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-700">{bonus.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grant Bonus Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-10 border border-gray-100 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Grant Monetary Bonus</h2>
                <button onClick={() => setShowModal(false)} className="p-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
                  <X className="rotate-45" size={20} />
                </button>
              </div>

              <form onSubmit={handleGrant} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Select Employee</label>
                    <select 
                      required
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-black focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none"
                      value={formData.empName}
                      onChange={e => setFormData({...formData, empName: e.target.value, dept: employees.find(emp => emp.name === e.target.value)?.dept || 'Engineering'})}
                    >
                      <option value="" disabled>Choose Employee</option>
                      {employees.map(emp => <option key={emp.id} value={emp.name}>{emp.name} ({emp.dept})</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Bonus Amount ($)</label>
                    <input 
                      required
                      type="number"
                      placeholder="e.g. 1500"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-black focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none"
                      value={formData.amount}
                      onChange={e => setFormData({...formData, amount: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Bonus Category</label>
                    <select 
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-black focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none"
                      value={formData.type}
                      onChange={e => setFormData({...formData, type: e.target.value})}
                    >
                      <option>Performance</option>
                      <option>Festival</option>
                      <option>Referral</option>
                      <option>Anniversary</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Payment Method</label>
                    <div className="flex items-center gap-2 p-4 bg-gray-50 rounded-2xl">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                      <span className="text-xs font-bold text-gray-600">Standard Payroll</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Justification / Remarks</label>
                  <textarea 
                    required
                    rows="3"
                    placeholder="Provide a brief reason for this bonus..."
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none resize-none"
                    value={formData.reason}
                    onChange={e => setFormData({...formData, reason: e.target.value})}
                  />
                </div>

                <div className="flex items-center gap-3 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <Sparkles size={20} className="text-indigo-600 shrink-0" />
                  <p className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider leading-relaxed">
                    AI Budget Analyst: This grant fits within the Q2 Engineering incentive pool. High ROI predicted.
                  </p>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 gradient-btn text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 uppercase tracking-widest text-xs"
                >
                  Authorize Payment
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const X = ({ size, className, ...props }) => (
  <Plus size={size} className={className} style={{ transform: 'rotate(45deg)' }} {...props} />
);

export default AdminBonusesPage;
