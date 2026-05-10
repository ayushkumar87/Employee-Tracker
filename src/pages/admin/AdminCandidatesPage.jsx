import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Search, 
  Filter, 
  UserPlus, 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  MoreVertical,
  FileText,
  Briefcase,
  ExternalLink,
  MapPin,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';

const AdminCandidatesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

  const candidates = [
    { id: 1, name: 'Emily Watson', role: 'Frontend Developer', status: 'Interviewing', email: 'emily.w@example.com', score: 92, appliedDate: '2026-05-08', source: 'LinkedIn' },
    { id: 2, name: 'David Chen', role: 'Backend Engineer', status: 'Applied', email: 'd.chen@example.com', score: 85, appliedDate: '2026-05-09', source: 'Referral' },
    { id: 3, name: 'Sophia Garcia', role: 'UI/UX Designer', status: 'Offered', email: 'sophia.g@example.com', score: 98, appliedDate: '2026-05-05', source: 'Direct' },
    { id: 4, name: 'James Wilson', role: 'Product Manager', status: 'Rejected', email: 'j.wilson@example.com', score: 64, appliedDate: '2026-05-07', source: 'Indeed' },
    { id: 5, name: 'Olivia Brown', role: 'Data Scientist', status: 'Technical Task', email: 'olivia.b@example.com', score: 89, appliedDate: '2026-05-10', source: 'Glassdoor' },
  ];

  const filteredCandidates = candidates.filter(c => 
    (filter === 'All' || c.status === filter) &&
    (c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.role.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Talent Pipeline</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Candidate Management</h1>
          <p className="text-gray-500 mt-1">Track applicants, manage interviews, and monitor candidate attendance for trials.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl text-gray-600 font-bold hover:bg-gray-50 transition-all shadow-sm">
            <FileText size={20} /> Export Pipeline
          </button>
          <button className="gradient-btn px-6 py-3 rounded-2xl text-white font-black flex items-center gap-2 shadow-xl shadow-emerald-500/20">
            <UserPlus size={20} /> Add Candidate
          </button>
        </div>
      </div>

      {/* Analytics Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Applicants', value: '142', sub: 'Last 30 Days', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Avg. Match Score', value: '84%', sub: 'AI Verified', icon: BrainCircuit, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Interviews Today', value: '08', sub: 'Next: 2:00 PM', icon: Calendar, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Hiring Velocity', value: '12d', sub: 'Application to Offer', icon: TrendingUp, color: 'text-indigo-500', bg: 'bg-indigo-50' },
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

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-xl flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, role, or unique ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:bg-white transition-all text-sm font-medium"
          />
        </div>
        
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          {['All', 'Applied', 'Interviewing', 'Technical Task', 'Offered', 'Rejected'].map(t => (
            <button 
              key={t}
              onClick={() => setFilter(t)}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black transition-all whitespace-nowrap uppercase tracking-widest ${
                filter === t 
                ? 'bg-gray-900 text-white shadow-lg' 
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Candidate Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredCandidates.map((c, i) => (
            <motion.div
              key={c.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-gray-200/40 transition-all group relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="relative">
                  <div className="w-16 h-16 rounded-3xl bg-gray-50 p-1">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${c.name}`} alt="" className="w-full h-full rounded-2xl bg-white" />
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-white ${
                    c.status === 'Offered' ? 'bg-emerald-500' : c.status === 'Rejected' ? 'bg-rose-500' : 'bg-amber-500'
                  }`}></div>
                </div>
                
                <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2.5 bg-gray-50 text-gray-400 hover:bg-emerald-500 hover:text-white rounded-xl transition-all"><ExternalLink size={16} /></button>
                  <button className="p-2.5 bg-gray-50 text-gray-400 hover:bg-gray-900 hover:text-white rounded-xl transition-all"><MoreVertical size={16} /></button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">{c.name}</h3>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{c.role}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                    c.status === 'Offered' ? 'bg-emerald-50 text-emerald-600' : 
                    c.status === 'Rejected' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {c.status}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">
                    <Sparkles size={12} /> AI: {c.score}
                  </div>
                </div>

                <hr className="border-gray-50" />

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Source</p>
                    <p className="text-xs font-bold text-gray-700">{c.source}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Applied</p>
                    <p className="text-xs font-bold text-gray-700">{c.appliedDate}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                    <Mail size={14} className="text-gray-300" /> {c.email}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                    <Clock size={14} className="text-gray-300" /> Trial Attendance: <span className="text-emerald-600 font-bold">100%</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-8 py-4 bg-gray-50 hover:bg-gray-900 hover:text-white rounded-2xl text-[10px] font-black text-gray-500 transition-all uppercase tracking-widest flex items-center justify-center gap-2">
                View Full Dossier <ArrowUpRight size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Trial Attendance Section (Requested "check in, checkout all stuffs") */}
      <div className="bg-white p-10 rounded-[4rem] border border-gray-100 shadow-2xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-2xl font-black text-gray-900 flex items-center gap-3">
              <Clock className="text-emerald-500" /> Trial & Intern Attendance
            </h3>
            <p className="text-sm text-gray-500 mt-1 font-medium">Monitor real-time check-in/out for candidates on trial periods.</p>
          </div>
          <button className="px-6 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-100 transition-all">
            Live View
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Candidate</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Check-In</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Check-Out</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Trial Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { name: 'David Chen', status: 'In Office', checkin: '08:55 AM', checkout: '—', progress: 85 },
                { name: 'Olivia Brown', status: 'Remote', checkin: '09:12 AM', checkout: '—', progress: 40 },
                { name: 'Emily Watson', status: 'Checked Out', checkin: '09:00 AM', checkout: '05:30 PM', progress: 100 },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-black text-gray-400">{row.name[0]}</div>
                      <span className="text-sm font-bold text-gray-900">{row.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                      row.status === 'In Office' ? 'bg-emerald-50 text-emerald-600' : row.status === 'Remote' ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm font-medium text-gray-700">{row.checkin}</td>
                  <td className="px-8 py-6 text-sm font-medium text-gray-700">{row.checkout}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden min-w-[100px]">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${row.progress}%` }} />
                      </div>
                      <span className="text-[10px] font-black text-gray-400">{row.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCandidatesPage;
