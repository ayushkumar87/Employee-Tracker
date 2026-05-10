import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, Download, FileText, CheckCircle2, XCircle, Clock } from 'lucide-react';

const mockLogs = [
  { id: 1, date: 'May 10, 2026', checkIn: '09:05 AM', checkOut: '06:15 PM', hours: '9h 10m', status: 'Present' },
  { id: 2, date: 'May 09, 2026', checkIn: '-', checkOut: '-', hours: '-', status: 'Weekend' },
  { id: 3, date: 'May 08, 2026', checkIn: '10:15 AM', checkOut: '07:30 PM', hours: '9h 15m', status: 'Late' },
  { id: 4, date: 'May 07, 2026', checkIn: '08:55 AM', checkOut: '06:00 PM', hours: '9h 05m', status: 'Present' },
  { id: 5, date: 'May 06, 2026', checkIn: '-', checkOut: '-', hours: '-', status: 'Absent' },
  { id: 6, date: 'May 05, 2026', checkIn: '09:00 AM', checkOut: '06:30 PM', hours: '9h 30m', status: 'Present' },
];

const AttendanceLogTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredLogs = mockLogs.filter(log => {
    const matchesSearch = log.date.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || log.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Present': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Absent': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'Late': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Weekend': return 'bg-gray-50 text-gray-500 border-gray-100';
      default: return 'bg-gray-50 text-gray-500 border-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h3 className="text-xl font-bold text-gray-900">Attendance Log</h3>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search date..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:bg-white focus:border-emerald-500 transition-all w-full md:w-64"
            />
          </div>
          
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium text-gray-600 focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
          >
            <option value="All">All Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
            <option value="Weekend">Weekend</option>
          </select>

          <button className="flex items-center gap-2 px-4 py-2.5 bg-emerald-50 text-emerald-600 rounded-xl text-sm font-bold hover:bg-emerald-100 transition-all">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Date</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Check-In</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Check-Out</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Total Hours</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredLogs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50/30 transition-colors">
                <td className="px-8 py-5 text-sm font-bold text-gray-900">{log.date}</td>
                <td className="px-8 py-5 text-sm text-gray-500">{log.checkIn}</td>
                <td className="px-8 py-5 text-sm text-gray-500">{log.checkOut}</td>
                <td className="px-8 py-5 text-sm text-gray-500">{log.hours}</td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest border ${getStatusStyle(log.status)}`}>
                    {log.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="p-2 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-all">
                    <MoreHorizontal size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredLogs.length === 0 && (
        <div className="p-20 text-center">
          <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText size={32} />
          </div>
          <p className="text-gray-500 font-medium">No attendance records found for the selected criteria.</p>
        </div>
      )}

      <div className="p-8 border-t border-gray-50 flex items-center justify-between">
        <p className="text-sm text-gray-500">Showing {filteredLogs.length} of {mockLogs.length} entries</p>
        <div className="flex gap-2">
          <button className="px-4 py-2 text-sm font-bold text-gray-400 hover:text-gray-900 disabled:opacity-50" disabled>Previous</button>
          <button className="px-4 py-2 text-sm font-bold text-gray-900">1</button>
          <button className="px-4 py-2 text-sm font-bold text-gray-400 hover:text-gray-900">Next</button>
        </div>
      </div>
    </div>
  );
};

export default AttendanceLogTable;
