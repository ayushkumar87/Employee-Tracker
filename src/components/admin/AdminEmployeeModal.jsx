import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { 
  X, User, Mail, Phone, MapPin, Briefcase, Building2, 
  TrendingUp, Award, Coins, CalendarCheck, MessageSquare, 
  Star, Wallet, Sparkles, CheckCircle2
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

const TABS = ['Overview', 'Attendance', 'Performance', 'Rewards', 'Bonuses', 'Feedback'];

const AdminEmployeeModal = ({ employeeId, onClose }) => {
  const { employees, grantPoints, grantBonus, addFeedback } = useAdmin();
  const [activeTab, setActiveTab] = useState('Overview');
  
  // Forms
  const [rewardForm, setRewardForm] = useState({ points: '', reason: '' });
  const [bonusForm, setBonusForm] = useState({ amount: '', type: 'Performance' });
  const [feedbackForm, setFeedbackForm] = useState({ text: '', type: 'Improvement', sentiment: 'Neutral' });

  const emp = employees.find(e => e.id === employeeId);
  if (!emp) return null;

  const handleGrantReward = (e) => {
    e.preventDefault();
    grantPoints(emp.id, parseInt(rewardForm.points), rewardForm.reason);
    setRewardForm({ points: '', reason: '' });
  };

  const handleGrantBonus = (e) => {
    e.preventDefault();
    grantBonus({ empName: emp.name, dept: emp.dept, amount: parseInt(bonusForm.amount), type: bonusForm.type });
    setBonusForm({ amount: '', type: 'Performance' });
  };

  const handleSendFeedback = (e) => {
    e.preventDefault();
    addFeedback({ empId: emp.id, empName: emp.name, text: feedbackForm.text, type: feedbackForm.type, sentiment: feedbackForm.sentiment, date: new Date().toLocaleDateString() });
    setFeedbackForm({ text: '', type: 'Improvement', sentiment: 'Neutral' });
  };

  return createPortal(
    <div className="fixed inset-0 z-[700] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-gray-900/80 backdrop-blur-md" onClick={onClose} />

      {/* Modal Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative z-10 w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header - Employee Profile Card */}
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-indigo-900 px-8 py-8 shrink-0 relative overflow-hidden">
          <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px]" />
          
          <div className="flex items-start justify-between relative z-10">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-3xl bg-white/10 p-1.5 backdrop-blur-md border border-white/20 shadow-2xl">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${emp.avatar}`} alt={emp.name} className="w-full h-full rounded-2xl bg-gray-50 object-cover" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-3xl font-black text-white tracking-tight">{emp.name}</h2>
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest border ${emp.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border-amber-500/30'}`}>
                    {emp.status}
                  </span>
                </div>
                <p className="text-indigo-200 font-medium text-lg flex items-center gap-2">
                  <Briefcase size={16}/> {emp.designation || emp.role}
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <span className="flex items-center gap-1.5 text-xs text-gray-300 font-medium"><Building2 size={14} className="text-indigo-400"/> {emp.dept}</span>
                  <span className="flex items-center gap-1.5 text-xs text-gray-300 font-medium"><Mail size={14} className="text-indigo-400"/> {emp.email}</span>
                </div>
              </div>
            </div>
            
            <button onClick={onClose} className="p-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all backdrop-blur-sm">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center px-8 bg-gray-50 border-b border-gray-100 overflow-x-auto no-scrollbar shrink-0">
          {TABS.map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-4 text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all border-b-2 -mb-px
                ${activeTab === tab ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-gray-400 hover:text-gray-700 hover:border-gray-300'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-8 bg-white">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="h-full">
              
              {/* OVERVIEW TAB */}
              {activeTab === 'Overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 flex items-center gap-4">
                      <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0"><TrendingUp size={24}/></div>
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Perf. Score</p>
                        <p className="text-2xl font-black text-gray-900">{emp.performance || emp.score}/100</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 flex items-center gap-4">
                      <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center shrink-0"><Coins size={24}/></div>
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Reward Balance</p>
                        <p className="text-2xl font-black text-gray-900">4,250</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0"><CalendarCheck size={24}/></div>
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Attendance</p>
                        <p className="text-2xl font-black text-gray-900">98%</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-[2rem]">
                    <h4 className="text-sm font-bold text-indigo-900 mb-2 flex items-center gap-2"><Sparkles size={16}/> AI Quick Summary</h4>
                    <p className="text-sm text-indigo-700 leading-relaxed">
                      {emp.name} is a top performer in the {emp.dept} department, consistently exceeding targets. They have perfect attendance this month and recently received positive feedback from their peers. Recommended action: Grant performance bonus for Q2.
                    </p>
                  </div>
                </div>
              )}

              {/* REWARDS TAB */}
              {activeTab === 'Rewards' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Coins className="text-amber-500"/> Grant Points</h3>
                    <form onSubmit={handleGrantReward} className="space-y-4 bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                      <div>
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Points Amount</label>
                        <input required type="number" min="1" placeholder="e.g. 500" value={rewardForm.points} onChange={e=>setRewardForm({...rewardForm, points: e.target.value})} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all" />
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Reason for Reward</label>
                        <textarea required rows="3" placeholder="e.g. Exceptional leadership in project X" value={rewardForm.reason} onChange={e=>setRewardForm({...rewardForm, reason: e.target.value})} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all resize-none" />
                      </div>
                      <button type="submit" className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2">
                        <Gift size={18} /> Send Reward Points
                      </button>
                    </form>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Recent Rewards</h3>
                    <div className="space-y-3">
                      {[1,2].map(i=>(
                        <div key={i} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shadow-sm">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center"><Star size={18}/></div>
                            <div>
                              <p className="text-sm font-bold text-gray-900">Project Milestone</p>
                              <p className="text-[10px] text-gray-500">2 days ago</p>
                            </div>
                          </div>
                          <span className="text-sm font-black text-emerald-600">+500 pts</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* BONUSES TAB */}
              {activeTab === 'Bonuses' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Wallet className="text-indigo-500"/> Grant Monetary Bonus</h3>
                    <form onSubmit={handleGrantBonus} className="space-y-4 bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Amount ($)</label>
                          <input required type="number" min="1" placeholder="500" value={bonusForm.amount} onChange={e=>setBonusForm({...bonusForm, amount: e.target.value})} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" />
                        </div>
                        <div>
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Type</label>
                          <select value={bonusForm.type} onChange={e=>setBonusForm({...bonusForm, type: e.target.value})} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all">
                            <option>Performance</option>
                            <option>Festival</option>
                            <option>Milestone</option>
                          </select>
                        </div>
                      </div>
                      <button type="submit" className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2">
                        <Wallet size={18} /> Process Bonus Payment
                      </button>
                    </form>
                  </div>
                  <div className="flex flex-col justify-center items-center text-center p-8 bg-indigo-50 border border-indigo-100 rounded-[2rem]">
                    <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4"><CheckCircle2 size={32}/></div>
                    <h3 className="text-lg font-bold text-indigo-900">Total Bonuses YTD</h3>
                    <p className="text-4xl font-black text-indigo-600 mt-2">$2,500</p>
                    <p className="text-xs text-indigo-400 mt-2 uppercase tracking-widest font-bold">In top 10% of company</p>
                  </div>
                </div>
              )}

              {/* FEEDBACK TAB */}
              {activeTab === 'Feedback' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2"><MessageSquare className="text-blue-500"/> Submit Admin Feedback</h3>
                    <form onSubmit={handleSendFeedback} className="space-y-4 bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Feedback Type</label>
                          <select value={feedbackForm.type} onChange={e=>setFeedbackForm({...feedbackForm, type: e.target.value})} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                            <option>Improvement</option>
                            <option>Praise</option>
                            <option>Complaint</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Sentiment Alert</label>
                          <select value={feedbackForm.sentiment} onChange={e=>setFeedbackForm({...feedbackForm, sentiment: e.target.value})} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                            <option>Neutral</option>
                            <option>Positive</option>
                            <option>Negative</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Message</label>
                        <textarea required rows="4" placeholder="Enter constructive feedback or praise..." value={feedbackForm.text} onChange={e=>setFeedbackForm({...feedbackForm, text: e.target.value})} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" />
                      </div>
                      <button type="submit" className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2">
                        <MessageSquare size={18} /> Send Feedback to Employee
                      </button>
                    </form>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Past Reviews</h3>
                    <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-[2rem]">
                      <span className="px-2 py-1 bg-emerald-200 text-emerald-800 text-[10px] font-bold uppercase rounded mb-2 inline-block">Positive Praise</span>
                      <p className="text-emerald-900 text-sm italic">"Excellent work on the Q1 delivery. Leadership skills have significantly improved."</p>
                      <p className="text-[10px] text-emerald-600 uppercase font-bold mt-4">— By HR Manager (Jan 15)</p>
                    </div>
                  </div>
                </div>
              )}

              {/* PLACEHOLDER FOR OTHERS */}
              {['Attendance', 'Performance'].includes(activeTab) && (
                <div className="flex flex-col items-center justify-center h-full text-center p-12">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-300">
                    {activeTab === 'Attendance' ? <CalendarCheck size={32}/> : <TrendingUp size={32}/>}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{activeTab} Details</h3>
                  <p className="text-gray-500 max-w-md">Detailed logs for {emp.name}'s {activeTab.toLowerCase()} will appear here. They are currently synced with the main overview.</p>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>,
    document.body
  );
};

export default AdminEmployeeModal;
