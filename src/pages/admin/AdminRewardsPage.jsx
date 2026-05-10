import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gift, Star, CheckCircle2, Clock, Users,
  Award, Plus, X, Coins, Sparkles
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

const AdminRewardsPage = () => {
  const { employees, grantPoints } = useAdmin();
  const [showModal, setShowModal] = useState(false);
  const [awardForm, setAwardForm] = useState({ employeeId: '', points: '', reason: '' });
  const [awardedList, setAwardedList] = useState([
    { id: 1, employee: 'Sarah Miller', points: 500, reason: 'Q2 Excellence', date: '2026-05-08', status: 'Approved' },
    { id: 2, employee: 'sk', points: 200, reason: 'Sprint Hero', date: '2026-05-09', status: 'Approved' },
  ]);
  const [redemptions, setRedemptions] = useState([
    { id: 1, employee: 'Alice Johnson', item: 'Amazon Gift Card', cost: 2000, date: '2026-05-10', status: 'Pending' },
    { id: 2, employee: 'Mike Ross', item: 'Extra Leave Day', cost: 5000, date: '2026-05-07', status: 'Approved' },
  ]);

  const handleAward = (e) => {
    e.preventDefault();
    const emp = employees.find(e => e.id === awardForm.employeeId);
    setAwardedList(prev => [{
      id: Date.now(), employee: emp ? emp.name : 'Unknown',
      points: parseInt(awardForm.points), reason: awardForm.reason,
      date: new Date().toLocaleDateString(), status: 'Approved'
    }, ...prev]);
    grantPoints(awardForm.employeeId, parseInt(awardForm.points), awardForm.reason);
    setAwardForm({ employeeId: '', points: '', reason: '' });
    setShowModal(false);
  };

  const updateRedemption = (id, status) => {
    setRedemptions(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Reward Management</h1>
          <p className="text-gray-500 mt-1">Award points, manage badges, and approve redemptions.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20">
          <Plus size={20} /> Award Points
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Awarded', value: '48,500', icon: Coins, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Pending Redemptions', value: redemptions.filter(r=>r.status==='Pending').length.toString(), icon: Clock, color: 'text-rose-500', bg: 'bg-rose-50' },
          { label: 'Active Badges', value: '12', icon: Award, color: 'text-purple-500', bg: 'bg-purple-50' },
          { label: 'Eligible Employees', value: '28', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className={`w-11 h-11 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}><stat.icon size={22} /></div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Redemption Requests */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">Redemption Requests</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{redemptions.filter(r=>r.status==='Pending').length} Pending</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50">
              <tr>{['Employee','Reward','Points','Date','Status','Action'].map(h=><th key={h} className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {redemptions.map(r => (
                <tr key={r.id} className="hover:bg-gray-50/30 transition-colors">
                  <td className="px-8 py-5 text-sm font-bold text-gray-900">{r.employee}</td>
                  <td className="px-8 py-5 text-sm text-gray-500">{r.item}</td>
                  <td className="px-8 py-5 text-sm font-black text-amber-600">{r.cost.toLocaleString()} pts</td>
                  <td className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase">{r.date}</td>
                  <td className="px-8 py-5"><span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest border ${r.status==='Approved'?'bg-emerald-50 text-emerald-600 border-emerald-100':'bg-amber-50 text-amber-600 border-amber-100'}`}>{r.status}</span></td>
                  <td className="px-8 py-5">
                    {r.status === 'Pending' && <div className="flex gap-2">
                      <button onClick={() => updateRedemption(r.id,'Approved')} className="px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-colors">Approve</button>
                      <button onClick={() => updateRedemption(r.id,'Rejected')} className="px-3 py-1.5 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold hover:bg-rose-100 transition-colors">Reject</button>
                    </div>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Award History */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50"><h3 className="text-xl font-bold text-gray-900">Award History</h3></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50"><tr>{['Employee','Points','Reason','Date','Status'].map(h=><th key={h} className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-gray-50">
              {awardedList.map(a => (
                <tr key={a.id} className="hover:bg-gray-50/30 transition-colors">
                  <td className="px-8 py-5 text-sm font-bold text-gray-900">{a.employee}</td>
                  <td className="px-8 py-5 text-sm font-black text-emerald-600">+{a.points} pts</td>
                  <td className="px-8 py-5 text-sm text-gray-500">{a.reason}</td>
                  <td className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase">{a.date}</td>
                  <td className="px-8 py-5"><span className="px-3 py-1 rounded-lg text-[10px] font-bold uppercase bg-emerald-50 text-emerald-600 border border-emerald-100">{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Award Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={()=>setShowModal(false)} />
            <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}} className="relative bg-white rounded-[3rem] p-10 shadow-2xl w-full max-w-md z-10">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-gray-900">Award Points</h3>
                <button onClick={()=>setShowModal(false)} className="p-2 hover:bg-gray-50 rounded-xl transition-colors"><X size={20} /></button>
              </div>
              <form onSubmit={handleAward} className="space-y-5">
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Select Employee</label>
                  <select required value={awardForm.employeeId} onChange={e=>setAwardForm({...awardForm, employeeId: e.target.value})} className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all">
                    <option value="" disabled>Select an employee</option>
                    {employees.map(e => <option key={e.id} value={e.id}>{e.name} ({e.dept})</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Points</label>
                  <input required type="number" min={1} placeholder="e.g. 500" value={awardForm.points} onChange={e=>setAwardForm({...awardForm, points: e.target.value})} className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all" />
                </div>
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Reason</label>
                  <textarea required rows={3} placeholder="e.g. Exceptional Q2 performance" value={awardForm.reason} onChange={e=>setAwardForm({...awardForm,reason:e.target.value})} className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all resize-none" />
                </div>
                <button type="submit" className="w-full py-4 bg-emerald-600 text-white font-black rounded-2xl text-sm hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2">
                  <Sparkles size={18} /> Confirm Award
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminRewardsPage;
