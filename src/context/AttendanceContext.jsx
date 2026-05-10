import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const AttendanceContext = createContext();

export const useAttendance = () => useContext(AttendanceContext);

export const AttendanceProvider = ({ children }) => {
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem('attendance_records');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentStatus, setCurrentStatus] = useState('Absent');
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);
  const [workMode, setWorkMode] = useState('Office'); // Office or Remote

  const [leaveRequests, setLeaveRequests] = useState(() => {
    const saved = localStorage.getItem('attendance_leave_requests');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('attendance_records', JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    localStorage.setItem('attendance_leave_requests', JSON.stringify(leaveRequests));
  }, [leaveRequests]);

  const calculateStatus = (time, mode) => {
    if (mode === 'Remote') return 'Work From Home';
    
    const [hours, minutes] = time.split(':').map(Number);
    const checkInDate = new Date();
    checkInDate.setHours(hours, minutes, 0);

    const deadline = new Date();
    deadline.setHours(9, 0, 0);

    return checkInDate <= deadline ? 'On Time' : 'Late';
  };

  const checkIn = (mode) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    const status = calculateStatus(timeString, mode);
    
    setCheckInTime(timeString);
    setIsCheckedIn(true);
    setCurrentStatus(status);
    setWorkMode(mode);

    const newRecord = {
      date: now.toLocaleDateString(),
      checkIn: timeString,
      checkOut: null,
      status: status,
      mode: mode,
      duration: 0,
      id: Date.now()
    };

    setRecords([newRecord, ...records]);
  };

  const checkOut = () => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    
    setIsCheckedIn(false);
    
    const updatedRecords = records.map((record, index) => {
      if (index === 0 && !record.checkOut) {
        // Calculate duration and status (Overtime/Half Day)
        const checkInParts = record.checkIn.split(':').map(Number);
        const checkOutParts = timeString.split(':').map(Number);
        
        const start = new Date();
        start.setHours(checkInParts[0], checkInParts[1], 0);
        
        const end = new Date();
        end.setHours(checkOutParts[0], checkOutParts[1], 0);
        
        const durationHours = (end - start) / (1000 * 60 * 60);
        let finalStatus = record.status;
        
        if (durationHours > 9) finalStatus = 'Overtime';
        else if (durationHours < 4) finalStatus = 'Half Day';
        
        return { ...record, checkOut: timeString, duration: durationHours.toFixed(1), status: finalStatus };
      }
      return record;
    });

    setRecords(updatedRecords);
  };

  const { user } = useAuth();

  const requestLeave = (leaveData) => {
    const newRequest = {
      id: `lv_${Date.now()}`,
      empId: user?.id || 'emp_1',
      empName: user?.name || 'Anonymous User',
      ...leaveData,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString()
    };
    setLeaveRequests(prev => [newRequest, ...prev]);
  };

  const updateLeaveStatus = (id, status) => {
    setLeaveRequests(prev => prev.map(req => 
      req.id === id ? { ...req, status } : req
    ));
  };

  const getAttendanceStats = () => {
    const total = records.length;
    if (total === 0) return { percentage: 0, onTime: 0, late: 0, absent: 0, wfh: 0, total: 0 };
    
    const onTimeCount = records.filter(r => r.status === 'On Time').length;
    const lateCount = records.filter(r => r.status === 'Late').length;
    const wfhCount = records.filter(r => r.status === 'Work From Home').length;
    
    const percentage = ((onTimeCount + wfhCount) / total * 100).toFixed(1);
    
    return {
      percentage,
      onTime: onTimeCount,
      late: lateCount,
      wfh: wfhCount,
      total
    };
  };

  const getWeeklyPunctualityData = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const scores = [0, 0, 0, 0, 0, 0, 0];
    const counts = [0, 0, 0, 0, 0, 0, 0];

    records.forEach(r => {
      const date = new Date(r.date);
      const dayIndex = date.getDay();
      counts[dayIndex]++;
      if (r.status === 'On Time' || r.status === 'Work From Home') {
        scores[dayIndex] += 100;
      } else if (r.status === 'Late') {
        scores[dayIndex] += 50;
      }
    });

    return {
      labels: days,
      data: scores.map((s, i) => counts[i] > 0 ? s / counts[i] : 0)
    };
  };

  const getMonthlyStatusDistribution = () => {
    const dist = {
      'On Time': 0,
      'Late': 0,
      'Absent': 0,
      'Overtime': 0,
      'Work From Home': 0
    };

    records.forEach(r => {
      if (dist[r.status] !== undefined) {
        dist[r.status]++;
      }
    });

    return Object.values(dist);
  };

  const getHeatmapData = () => {
    const weeks = 24;
    const days = 7;
    const grid = [];
    
    // Map records to a date-based intensity
    const intensityMap = {};
    records.forEach(r => {
      intensityMap[r.date] = (intensityMap[r.date] || 0) + 1;
    });

    const now = new Date();
    for (let w = 0; w < weeks; w++) {
      const column = [];
      for (let d = 0; d < days; d++) {
        const date = new Date(now);
        date.setDate(now.getDate() - ((weeks - 1 - w) * 7 + (6 - d)));
        const dateString = date.toLocaleDateString();
        column.push(intensityMap[dateString] || 0);
      }
      grid.push(column);
    }
    return grid;
  };

  return (
    <AttendanceContext.Provider value={{
      records,
      currentStatus,
      isCheckedIn,
      checkInTime,
      workMode,
      checkIn,
      checkOut,
      leaveRequests,
      requestLeave,
      updateLeaveStatus,
      getAttendanceStats,
      getWeeklyPunctualityData,
      getMonthlyStatusDistribution,
      getHeatmapData
    }}>
      {children}
    </AttendanceContext.Provider>
  );
};
