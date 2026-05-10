import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { useAttendance } from '../../context/AttendanceContext';

const AttendanceCalendar = () => {
  const { records } = useAttendance();
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  const totalDays = daysInMonth(year, month);
  const firstDay = firstDayOfMonth(year, month);

  const getRecordForDay = (day) => {
    const dateString = new Date(year, month, day).toLocaleDateString();
    return records.find(r => r.date === dateString);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Time': return 'bg-emerald-500';
      case 'Late': return 'bg-amber-500';
      case 'Absent': return 'bg-rose-500';
      case 'Overtime': return 'bg-blue-500';
      case 'Work From Home': return 'bg-purple-500';
      default: return 'bg-gray-300';
    }
  };

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gray-100 text-gray-500 rounded-xl">
            <CalendarIcon size={20} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">{monthName} {year}</h3>
        </div>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-2 hover:bg-gray-50 rounded-xl transition-all">
            <ChevronLeft size={20} />
          </button>
          <button onClick={nextMonth} className="p-2 hover:bg-gray-50 rounded-xl transition-all">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {days.map(day => (
          <div key={day} className="text-center text-[10px] font-black uppercase tracking-widest text-gray-400 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {[...Array(firstDay)].map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square"></div>
        ))}
        {[...Array(totalDays)].map((_, i) => {
          const day = i + 1;
          const record = getRecordForDay(day);
          const isToday = new Date().toLocaleDateString() === new Date(year, month, day).toLocaleDateString();

          return (
            <motion.div
              key={day}
              whileHover={{ scale: 1.1 }}
              className={`aspect-square rounded-2xl flex flex-col items-center justify-center relative cursor-pointer group transition-all ${
                isToday ? 'bg-emerald-50 border-2 border-emerald-500' : 'bg-gray-50 hover:bg-white hover:shadow-lg'
              }`}
            >
              <span className={`text-sm font-bold ${isToday ? 'text-emerald-600' : 'text-gray-900'}`}>{day}</span>
              {record && (
                <div className={`absolute bottom-2 w-1.5 h-1.5 rounded-full ${getStatusColor(record.status)} shadow-lg shadow-black/5`}></div>
              )}
              
              {/* Tooltip on hover */}
              {record && (
                <div className="absolute bottom-full mb-2 hidden group-hover:block z-50 bg-gray-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl whitespace-nowrap shadow-xl">
                  {record.status} • {record.checkIn}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap gap-4 pt-6 border-t border-gray-50">
        {[
          { label: 'On Time', color: 'bg-emerald-500' },
          { label: 'Late', color: 'bg-amber-500' },
          { label: 'Overtime', color: 'bg-blue-500' },
          { label: 'WFH', color: 'bg-purple-500' },
          { label: 'Absent', color: 'bg-rose-500' },
        ].map(legend => (
          <div key={legend.label} className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${legend.color}`}></div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{legend.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AttendanceCalendar;
