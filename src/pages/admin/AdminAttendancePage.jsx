import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CalendarCheck, 
  Users, 
  Clock, 
  AlertCircle, 
  TrendingUp, 
  Search, 
  Filter, 
  Download,
  CheckCircle2,
  XCircle,
  BarChart3,
  BrainCircuit,
  Calendar,
  Check,
  X,
  ArrowUpRight,
  User,
  Coffee,
  MapPin,
  Laptop
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { useAttendance } from '../../context/AttendanceContext';

const attendanceTrends = [
  { day: 'Mon', rate: 94, late: 2 },
  { day: 'Tue', rate: 92, late: 5 },
  { day: 'Wed', rate: 96, late: 1 },
  { day: 'Thu', rate: 95, late: 3 },
  { day: 'Fri', rate: 88, late: 8 },
];

const AdminAttendancePage = () => {
  const { leaveRequests, updateLeaveStatus, records } = useAttendance();
  const [activeTab, setActiveTab] = useState('Overview'); // Overview, Leaves, Reports

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Real-Time Monitoring</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Attendance Intelligence</h1>
          <p className="text-gray-500 mt-1">Live tracking, leave approvals, and behavioral trend analysis.</p>
        </div>
        
        <div className="flex bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm">
          {['Overview', 'Leaves', 'Reports'].map(tab => (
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

      <AnimatePresence mode="wait">
        {activeTab === 'Overview' && (
          <motion.div 
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Live Active', value: '82%', sub: 'Currently Online', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                { label: 'Late Arrivals', value: '04', sub: 'Today (Avg: 6)', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
                { label: 'Leave Today', value: '08', sub: '3 Pending Approval', icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-50' },
                { label: 'Anomaly Score', value: '0.2', sub: 'Pattern: Stable', icon: BrainCircuit, color: 'text-indigo-500', bg: 'bg-indigo-50' },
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

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                    <BarChart3 className="text-emerald-500" /> Organizational Trend
                  </h3>
                  <div className="flex gap-2">
                    <span className="flex items-center gap-1 text-[10px] font-black uppercase text-emerald-600">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full" /> Attendance
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-black uppercase text-amber-500">
                      <div className="w-2 h-2 bg-amber-500 rounded-full" /> Late
                    </span>
                  </div>
                </div>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={attendanceTrends}>
                      <defs>
                        <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ fontWeight: 900, fontSize: '12px' }}
                      />
                      <Area type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorRate)" />
                      <Line type="monotone" dataKey="late" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Active Status Feed */}
              <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden flex flex-col">
                <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
                  <Activity className="text-rose-500" /> Live Feed
                </h3>
                <div className="flex-1 space-y-6 overflow-y-auto pr-2 scrollbar-hide">
                  {[
                    { name: 'sk', status: 'Office', time: '09:02 AM', icon: MapPin, color: 'text-emerald-500' },
                    { name: 'Sarah Miller', status: 'Remote', time: '08:45 AM', icon: Laptop, color: 'text-blue-500' },
                    { name: 'Mike Ross', status: 'Late', time: '09:45 AM', icon: Clock, color: 'text-amber-500' },
                    { name: 'Alice Johnson', status: 'Office', time: '08:55 AM', icon: MapPin, color: 'text-emerald-500' },
                    { name: 'Harvey Specter', status: 'Remote', time: '09:15 AM', icon: Laptop, color: 'text-blue-500' },
                  ].map((entry, i) => (
                    <div key={i} className="flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center font-black text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
                          {entry.name[0]}
                        </div>
                        <div>
                          <p className="text-sm font-black text-gray-900">{entry.name}</p>
                          <p className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                            <entry.icon size={10} className={entry.color} /> {entry.status}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-black text-gray-400">{entry.time}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-8 py-4 bg-gray-50 rounded-2xl text-xs font-black text-gray-500 hover:bg-gray-100 transition-all uppercase tracking-widest">
                  View Full Roster
                </button>
              </div>
            </div>

            {/* AI Insight Bar */}
            <div className="bg-gray-900 p-8 rounded-[3rem] text-white relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 mb-4 text-emerald-400">
                    <BrainCircuit size={24} />
                    <span className="text-xs font-black uppercase tracking-widest">AI Behavioral Predictor</span>
                  </div>
                  <h3 className="text-2xl font-black mb-4 tracking-tight">Work-From-Home Surge Detected</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium">
                    Our AI models indicate a <span className="text-emerald-400 font-bold">25% increase</span> in remote work requests for next Wednesday. We recommend checking team server capacities and scheduling virtual synchronization sessions to maintain productivity.
                  </p>
                </div>
                <button className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-emerald-500/20 whitespace-nowrap">
                  Prepare Infrastructure
                </button>
              </div>
              <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px]"></div>
            </div>
          </motion.div>
        )}

        {activeTab === 'Leaves' && (
          <motion.div 
            key="leaves"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
              <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                <h3 className="text-xl font-black text-gray-900">Pending Approvals</h3>
                <span className="px-4 py-1.5 bg-amber-50 text-amber-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {leaveRequests.filter(r => r.status === 'Pending').length} Active Requests
                </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Employee</th>
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</th>
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Period</th>
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Reason</th>
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {leaveRequests.map((req) => (
                      <tr key={req.id} className="group hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center font-black text-gray-500">
                              {req.empName[0]}
                            </div>
                            <div>
                              <p className="text-sm font-black text-gray-900">{req.empName}</p>
                              <p className="text-[10px] font-bold text-gray-400">ID: {req.empId}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                            req.type === 'Sick' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'
                          }`}>
                            {req.type}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <p className="text-xs font-bold text-gray-900">{req.startDate} → {req.endDate}</p>
                          <p className="text-[10px] text-gray-400 font-medium">{req.totalDays} Work Days</p>
                        </td>
                        <td className="px-8 py-6">
                          <p className="text-xs text-gray-500 font-medium max-w-xs truncate">{req.reason}</p>
                        </td>
                        <td className="px-8 py-6">
                          {req.status === 'Pending' ? (
                            <div className="flex gap-2">
                              <button 
                                onClick={() => updateLeaveStatus(req.id, 'Approved')}
                                className="p-2.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-xl transition-all"
                              >
                                <Check size={18} />
                              </button>
                              <button 
                                onClick={() => updateLeaveStatus(req.id, 'Rejected')}
                                className="p-2.5 bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white rounded-xl transition-all"
                              >
                                <X size={18} />
                              </button>
                            </div>
                          ) : (
                            <span className={`text-[10px] font-black uppercase ${
                              req.status === 'Approved' ? 'text-emerald-500' : 'text-rose-500'
                            }`}>
                              {req.status}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                    {leaveRequests.length === 0 && (
                      <tr>
                        <td colSpan="5" className="px-8 py-20 text-center">
                          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Coffee size={32} className="text-gray-200" />
                          </div>
                          <p className="text-sm font-bold text-gray-400">No pending leave requests found.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'Reports' && (
          <motion.div 
            key="reports"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl">
              <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-3">
                <Download className="text-blue-500" /> Monthly Summary
              </h3>
              <p className="text-sm text-gray-500 mb-8">Generate detailed attendance reports for payroll and performance evaluation.</p>
              <div className="space-y-4">
                {['May 2026', 'April 2026', 'March 2026'].map(month => (
                  <div key={month} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl group cursor-pointer hover:bg-gray-900 transition-all">
                    <span className="text-sm font-black text-gray-600 group-hover:text-white">{month} Attendance Data</span>
                    <button className="p-2 bg-white rounded-lg shadow-sm text-gray-400 group-hover:text-gray-900">
                      <Download size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[3rem] text-white shadow-xl shadow-indigo-500/20">
              <h3 className="text-xl font-black mb-4">Advanced Analytics Export</h3>
              <p className="text-white/70 text-sm mb-8">Export raw data for PowerBI, Tableau, or custom organizational dashboards.</p>
              <ul className="space-y-3 mb-8">
                {['CSV Roster', 'JSON Data Feed', 'PDF Dashboard Summary'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-xs font-bold">
                    <CheckCircle2 size={16} className="text-emerald-400" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 bg-white text-indigo-700 font-black rounded-2xl shadow-xl hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2">
                Generate Custom Report <ArrowUpRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminAttendancePage;
