import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight, 
  ArrowUpRight,
  UserPlus,
  FileText,
  Trash2,
  Edit3,
  AlertCircle,
  ShieldCheck,
  History,
  Activity
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

const AdminEmployeesPage = () => {
  const { employees, addEmployee, updateEmployee, deleteEmployee, suspendEmployee } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newEmp, setNewEmp] = useState({ name: '', email: '', dept: 'Engineering', designation: '', status: 'Active' });
  const [viewLogId, setViewLogId] = useState(null);

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          emp.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'All' || emp.dept === selectedDept;
    return matchesSearch && matchesDept;
  });

  const handleAdd = (e) => {
    e.preventDefault();
    addEmployee(newEmp);
    setIsAddModalOpen(false);
    setNewEmp({ name: '', email: '', dept: 'Engineering', designation: '', status: 'Active' });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Global Directory</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Workforce Management</h1>
          <p className="text-gray-500 mt-1">Full control over employee lifecycle, security, and departmental structure.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl text-gray-600 font-bold hover:bg-gray-50 transition-all shadow-sm">
            <FileText size={20} /> Export Records
          </button>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="gradient-btn px-6 py-3 rounded-2xl text-white font-bold flex items-center gap-2 shadow-lg shadow-emerald-600/20"
          >
            <UserPlus size={20} /> Onboard Employee
          </button>
        </div>
      </div>

      {/* Control Bar */}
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
          {['All', 'Engineering', 'Design', 'Sales', 'HR'].map(dept => (
            <button 
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-6 py-3 rounded-2xl text-xs font-black transition-all whitespace-nowrap ${
                selectedDept === dept 
                ? 'bg-gray-900 text-white shadow-lg' 
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredEmployees.map((emp, i) => (
            <motion.div
              key={emp.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05 }}
              className={`bg-white p-8 rounded-[3rem] border transition-all group relative overflow-hidden ${
                emp.status === 'Suspended' ? 'border-rose-100 bg-rose-50/10' : 'border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-gray-200/40'
              }`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="relative">
                  <div className={`w-20 h-20 rounded-3xl p-1 bg-gradient-to-br ${
                    emp.status === 'Suspended' ? 'from-rose-500 to-rose-700' : 'from-emerald-500 to-blue-600'
                  }`}>
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${emp.name}`} 
                      alt="" 
                      className="w-full h-full rounded-2xl bg-white" 
                    />
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-white ${
                    emp.status === 'Active' ? 'bg-emerald-500 animate-pulse' : emp.status === 'Suspended' ? 'bg-rose-500' : 'bg-amber-500'
                  }`}></div>
                </div>
                
                <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => suspendEmployee(emp.id)}
                    title={emp.status === 'Suspended' ? 'Unsuspend' : 'Suspend Account'}
                    className={`p-3 rounded-2xl transition-all ${
                      emp.status === 'Suspended' 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white'
                    }`}
                  >
                    <ShieldCheck size={18} />
                  </button>
                  <button 
                    onClick={() => setViewLogId(emp.id)}
                    className="p-3 bg-indigo-50 text-indigo-600 hover:bg-indigo-500 hover:text-white rounded-2xl transition-all"
                    title="Activity Logs"
                  >
                    <History size={18} />
                  </button>
                  <button 
                    onClick={() => deleteEmployee(emp.id)}
                    className="p-3 bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white rounded-2xl transition-all"
                    title="Delete Permanently"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">{emp.name}</h3>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{emp.designation}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-[10px] font-black uppercase tracking-widest">{emp.dept}</span>
                  <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600">
                    <Activity size={12} /> Score: {emp.score}
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                    <Mail size={14} className="text-gray-300" /> {emp.email}
                  </div>
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    emp.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    {emp.status}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add Employee Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-10 border border-gray-100 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 to-blue-600"></div>
              <h2 className="text-3xl font-black text-gray-900 mb-8">Onboard New Employee</h2>
              <form onSubmit={handleAdd} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input 
                      required
                      placeholder="e.g. John Doe"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-4 focus:ring-emerald-500/10 focus:bg-white transition-all"
                      value={newEmp.name}
                      onChange={e => setNewEmp({...newEmp, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Work Email</label>
                    <input 
                      required
                      type="email"
                      placeholder="name@company.com"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-4 focus:ring-emerald-500/10 focus:bg-white transition-all"
                      value={newEmp.email}
                      onChange={e => setNewEmp({...newEmp, email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Department</label>
                    <select 
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-4 focus:ring-emerald-500/10 focus:bg-white transition-all"
                      value={newEmp.dept}
                      onChange={e => setNewEmp({...newEmp, dept: e.target.value})}
                    >
                      {['Engineering', 'Design', 'Sales', 'HR', 'Marketing'].map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Professional Designation</label>
                    <input 
                      required
                      placeholder="e.g. Lead Designer"
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-4 focus:ring-emerald-500/10 focus:bg-white transition-all"
                      value={newEmp.designation}
                      onChange={e => setNewEmp({...newEmp, designation: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-10">
                  <button 
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 py-5 bg-gray-100 text-gray-500 font-black rounded-2xl hover:bg-gray-200 transition-colors uppercase tracking-widest text-xs"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-5 gradient-btn text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 uppercase tracking-widest text-xs"
                  >
                    Authorize Account
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Activity Log Modal */}
      <AnimatePresence>
        {viewLogId && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="bg-white w-full max-w-lg h-[600px] rounded-[3rem] shadow-2xl p-10 border border-gray-100 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                  <History size={24} className="text-indigo-600" /> Activity Logs
                </h2>
                <button onClick={() => setViewLogId(null)} className="p-2 bg-gray-100 rounded-xl">
                  <Plus size={20} className="rotate-45" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-6 pr-2 scrollbar-hide">
                {[
                  { time: 'Today, 10:24 AM', action: 'Account Login', device: 'Chrome / Windows', status: 'Success' },
                  { time: 'Yesterday, 06:12 PM', action: 'Rewards Redeemed', device: 'Amazon Voucher', status: 'Pending' },
                  { time: 'May 08, 09:02 AM', action: 'Attendance Check-in', device: 'Mobile App', status: 'On-Time' },
                  { time: 'May 07, 04:30 PM', action: 'Bonus Received', device: 'System Assigned', status: 'Completed' },
                  { time: 'May 05, 11:45 AM', action: 'Profile Updated', device: 'MacBook Pro', status: 'Success' },
                ].map((log, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full group-hover:scale-150 transition-transform" />
                      <div className="flex-1 w-px bg-gray-100 my-1" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{log.time}</p>
                      <p className="text-sm font-bold text-gray-800 mt-1">{log.action}</p>
                      <p className="text-xs text-gray-500">{log.device} · <span className="text-emerald-500 font-bold">{log.status}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminEmployeesPage;
