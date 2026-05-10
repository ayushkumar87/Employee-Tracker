import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Download, 
  Plus, 
  Search,
  CheckCircle2,
  BrainCircuit,
  Zap,
  Sparkles,
  RefreshCcw,
  X,
  Calendar,
  AlertCircle,
  Clock3
} from 'lucide-react';

import AttendanceModule from '../components/dashboard/AttendanceModule';
import AttendanceStatsGrid from '../components/attendance/AttendanceStatsGrid';
import AttendanceAnalytics from '../components/attendance/AttendanceAnalytics';
import AttendanceHistoryTable from '../components/attendance/AttendanceHistoryTable';
import AIBehaviorInsights from '../components/attendance/AIBehaviorInsights';
import PunctualityLeaderboard from '../components/attendance/PunctualityLeaderboard';
import AttendanceCalendar from '../components/attendance/AttendanceCalendar';
import AttendanceHeatmap from '../components/attendance/AttendanceHeatmap';
import { useAttendance } from '../context/AttendanceContext';

const AttendancePage = () => {
  const { requestLeave, leaveRequests } = useAttendance();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [leaveForm, setLeaveForm] = useState({
    type: 'Annual',
    startDate: '',
    endDate: '',
    reason: '',
    totalDays: 1
  });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    requestLeave(leaveForm);
    setIsLeaveModalOpen(false);
    setLeaveForm({ type: 'Annual', startDate: '', endDate: '', reason: '', totalDays: 1 });
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      {/* Dynamic Header Section */}
      <div className="relative">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] border border-emerald-100 flex items-center gap-2">
                <Sparkles size={12} /> AI Powered System
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter">
              Attendance <span className="text-emerald-600">Intelligence.</span>
            </h1>
            <p className="text-gray-500 text-lg mt-4 max-w-2xl font-medium">
              Track, analyze, and optimize your work patterns with our advanced AI-driven management system.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-2xl flex flex-col items-center justify-center min-w-[280px] relative overflow-hidden"
          >
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Live Network Time</p>
            <h2 className="text-4xl font-black text-gray-900 tracking-tighter">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
            </h2>
            <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mt-2 flex items-center gap-1">
              <RefreshCcw size={10} className="animate-spin-slow" /> Syncing with AI Server
            </p>
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full blur-3xl opacity-50 -mr-12 -mt-12"></div>
          </motion.div>
        </div>
      </div>

      {/* Main Attendance Action */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1.5 h-8 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Active Session</h2>
        </div>
        <AttendanceModule />
      </section>

      {/* Analytics & Insights Hybrid Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-12">
          {/* AI Stats Grid */}
          <section>
            <AttendanceStatsGrid />
          </section>

          {/* Leave Requests Status Table */}
          <section className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                <CalendarIcon className="text-blue-500" /> Recent Leave Requests
              </h3>
            </div>
            
            <div className="space-y-4">
              {leaveRequests.map((req) => (
                <div key={req.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-[2rem] border border-transparent hover:border-gray-200 transition-all">
                  <div className="flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      req.status === 'Approved' ? 'bg-emerald-100 text-emerald-600' : 
                      req.status === 'Rejected' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      <Calendar size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-gray-900">{req.type} Leave</span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{req.createdAt}</span>
                      </div>
                      <p className="text-xs text-gray-500 font-medium">{req.startDate} to {req.endDate} ({req.totalDays} days)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      req.status === 'Approved' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 
                      req.status === 'Rejected' ? 'bg-rose-500 text-white' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                </div>
              ))}
              {leaveRequests.length === 0 && (
                <div className="py-10 text-center">
                  <p className="text-sm font-bold text-gray-400 italic">No recent leave history.</p>
                </div>
              )}
            </div>
          </section>

          {/* Analytics Graphs */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 bg-indigo-500 rounded-full"></div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">Deep Analytics</h2>
            </div>
            <AttendanceAnalytics />
          </section>

          {/* Heatmap */}
          <section>
            <AttendanceHeatmap />
          </section>

          {/* Detailed History */}
          <section>
            <AttendanceHistoryTable />
          </section>
        </div>

        {/* Sidebar: AI Insights & Leaderboard */}
        <aside className="space-y-12">
          {/* Quick Leave Request CTA */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            onClick={() => setIsLeaveModalOpen(true)}
            className="bg-gradient-to-br from-emerald-600 to-blue-700 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group cursor-pointer"
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-4 tracking-tighter">Planning Time Off?</h3>
              <p className="text-white/80 text-sm mb-8 leading-relaxed font-medium">
                Our AI suggests next week as the best time to leave based on your current project velocity.
              </p>
              <div className="w-full py-4 bg-white text-emerald-700 font-black rounded-2xl shadow-xl flex items-center justify-center gap-2 group-hover:bg-emerald-50 transition-colors uppercase tracking-widest text-xs">
                <Plus size={18} /> Request Leave
              </div>
            </div>
            <div className="absolute bottom-[-20%] right-[-10%] w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
          </motion.div>

          <section>
            <AttendanceCalendar />
          </section>

          <section>
            <AIBehaviorInsights />
          </section>
          
          <section>
            <PunctualityLeaderboard />
          </section>
        </aside>
      </div>

      {/* Leave Request Modal */}
      <AnimatePresence>
        {isLeaveModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-10 border border-gray-100 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Leave Application</h2>
                <button onClick={() => setIsLeaveModalOpen(false)} className="p-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleLeaveSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Leave Type</label>
                    <select 
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none"
                      value={leaveForm.type}
                      onChange={e => setLeaveForm({...leaveForm, type: e.target.value})}
                    >
                      <option>Annual</option>
                      <option>Sick</option>
                      <option>Casual</option>
                      <option>Unpaid</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Total Days</label>
                    <input 
                      required
                      type="number"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none"
                      value={leaveForm.totalDays}
                      onChange={e => setLeaveForm({...leaveForm, totalDays: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Start Date</label>
                    <input 
                      required
                      type="date"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none"
                      value={leaveForm.startDate}
                      onChange={e => setLeaveForm({...leaveForm, startDate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">End Date</label>
                    <input 
                      required
                      type="date"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none"
                      value={leaveForm.endDate}
                      onChange={e => setLeaveForm({...leaveForm, endDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Reason for Leave</label>
                  <textarea 
                    required
                    rows="3"
                    placeholder="Describe your reason briefly..."
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none resize-none"
                    value={leaveForm.reason}
                    onChange={e => setLeaveForm({...leaveForm, reason: e.target.value})}
                  />
                </div>

                <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <AlertCircle size={20} className="text-amber-600 shrink-0" />
                  <p className="text-[10px] font-bold text-amber-700 uppercase tracking-wider leading-relaxed">
                    Submission will be routed to your department head and HR for final approval.
                  </p>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 gradient-btn text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 uppercase tracking-widest text-xs"
                >
                  Confirm Application
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AttendancePage;
