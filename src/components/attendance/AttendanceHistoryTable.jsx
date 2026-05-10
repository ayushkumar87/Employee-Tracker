import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Download, 
  ChevronRight, 
  ChevronLeft, 
  FileText, 
  FileCode,
  Calendar,
  Monitor,
  Home,
  CheckCircle2,
  Clock,
  XCircle,
  Zap,
  ArrowRight
} from 'lucide-react';
import { useAttendance } from '../../context/AttendanceContext';

const AttendanceHistoryTable = () => {
  const { records } = useAttendance();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const getStatusStyle = (status) => {
    switch (status) {
      case 'On Time': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Late': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Absent': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'Overtime': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Work From Home': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'Leave Approved': return 'bg-gray-50 text-gray-500 border-gray-100';
      case 'Half Day': return 'bg-orange-50 text-orange-600 border-orange-100';
      default: return 'bg-gray-50 text-gray-400 border-gray-100';
    }
  };

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.date.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         record.status.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || record.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);
  const currentRecords = filteredRecords.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleExport = (type) => {
    alert(`Exporting attendance data as ${type.toUpperCase()}...`);
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden mt-12">
      {/* Table Header Controls */}
      <div className="p-8 border-b border-gray-50 flex flex-col xl:flex-row items-center justify-between gap-6 bg-gray-50/30">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 tracking-tight">Attendance History</h3>
          <p className="text-xs text-gray-500 font-medium mt-1">Detailed log of your work sessions</p>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 w-full xl:w-auto">
          <div className="relative w-full md:w-64 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search by date or status..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all shadow-sm"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative group flex-1 md:flex-none">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="pl-12 pr-8 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-bold text-gray-600 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all appearance-none shadow-sm min-w-[140px]"
              >
                {['All', 'On Time', 'Late', 'Absent', 'Overtime', 'Work From Home', 'Half Day'].map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => handleExport('excel')}
                className="p-3 bg-white border border-gray-200 rounded-2xl text-gray-500 hover:text-emerald-600 hover:border-emerald-500 transition-all shadow-sm group"
                title="Export Excel"
              >
                <Download size={20} className="group-hover:scale-110 transition-transform" />
              </button>
              <button 
                onClick={() => handleExport('pdf')}
                className="p-3 bg-white border border-gray-200 rounded-2xl text-gray-500 hover:text-rose-600 hover:border-rose-500 transition-all shadow-sm group"
                title="Export PDF"
              >
                <FileText size={20} className="group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Date</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Mode</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Check-In</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Check-Out</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Duration</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Status</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            <AnimatePresence mode="popLayout">
              {currentRecords.map((record, i) => (
                <motion.tr 
                  key={record.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ delay: i * 0.05 }}
                  className="group hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 rounded-xl text-gray-500">
                        <Calendar size={16} />
                      </div>
                      <span className="text-sm font-bold text-gray-900">{record.date}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      {record.mode === 'Office' ? (
                        <Monitor size={14} className="text-blue-500" />
                      ) : (
                        <Home size={14} className="text-purple-500" />
                      )}
                      <span className="text-xs font-medium text-gray-600">{record.mode}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-gray-900">{record.checkIn}</td>
                  <td className="px-8 py-6 text-sm font-medium text-gray-500">{record.checkOut || '--:--'}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-900">{record.duration}h</span>
                      {record.duration > 8 && <Zap size={14} className="text-amber-500 animate-pulse" />}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusStyle(record.status)}`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 hover:bg-white hover:shadow-md rounded-xl transition-all text-gray-400 hover:text-emerald-500">
                      <ArrowRight size={18} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
            {currentRecords.length === 0 && (
              <tr>
                <td colSpan="7" className="px-8 py-20 text-center">
                  <div className="flex flex-col items-center gap-4 text-gray-400">
                    <Search size={48} className="opacity-20" />
                    <p className="text-lg font-medium">No attendance records found</p>
                    <button 
                      onClick={() => {setSearchTerm(''); setFilterStatus('All');}}
                      className="text-sm font-bold text-emerald-600 hover:underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="px-8 py-6 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Showing <span className="text-gray-900">{currentRecords.length}</span> of <span className="text-gray-900">{filteredRecords.length}</span> records
          </p>
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2.5 rounded-xl border border-gray-200 text-gray-400 hover:bg-white hover:text-emerald-500 disabled:opacity-30 disabled:hover:bg-transparent transition-all shadow-sm"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-xl text-xs font-bold transition-all shadow-sm ${
                    currentPage === i + 1 
                    ? 'bg-emerald-500 text-white border-emerald-500' 
                    : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2.5 rounded-xl border border-gray-200 text-gray-400 hover:bg-white hover:text-emerald-500 disabled:opacity-30 disabled:hover:bg-transparent transition-all shadow-sm"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceHistoryTable;
