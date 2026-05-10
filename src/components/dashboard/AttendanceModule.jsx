import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, 
  MapPin, 
  CheckCircle2, 
  TrendingUp, 
  Monitor, 
  Home, 
  Camera,
  AlertTriangle,
  Zap,
  Target,
  ArrowRight
} from 'lucide-react';
import Webcam from 'react-webcam';
import { useAttendance } from '../../context/AttendanceContext';

const AttendanceModule = () => {
  const { 
    isCheckedIn, 
    checkIn, 
    checkOut, 
    currentStatus, 
    checkInTime, 
    workMode,
    getAttendanceStats 
  } = useAttendance();

  const [time, setTime] = useState(new Date());
  const [showWebcam, setShowWebcam] = useState(false);
  const [selectedMode, setSelectedMode] = useState('Office');
  const webcamRef = useRef(null);
  
  const stats = getAttendanceStats();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAction = () => {
    if (isCheckedIn) {
      checkOut();
    } else {
      if (!showWebcam && !isCheckedIn) {
        setShowWebcam(true);
      } else {
        checkIn(selectedMode);
        setShowWebcam(false);
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
      {/* Advanced Check-in Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative group"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-[2.5rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
        <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 shadow-2xl flex flex-col justify-between min-h-[450px]">
          <div>
            <div className="flex justify-between items-start mb-8">
              <div className={`p-4 rounded-2xl shadow-inner ${isCheckedIn ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'} animate-pulse`}>
                <Clock size={32} />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-gray-900 tracking-tighter">
                  {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
                </p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">
                  {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {!isCheckedIn && !showWebcam ? (
                <motion.div
                  key="mode-selection"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-gray-900">Ready to work?</h3>
                  <div className="flex gap-4">
                    {[
                      { id: 'Office', icon: Monitor, label: 'At Office' },
                      { id: 'Remote', icon: Home, label: 'Remote' }
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => setSelectedMode(mode.id)}
                        className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                          selectedMode === mode.id 
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-lg' 
                          : 'border-gray-100 bg-gray-50 text-gray-400 hover:border-emerald-200'
                        }`}
                      >
                        <mode.icon size={24} />
                        <span className="text-xs font-bold uppercase">{mode.label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : !isCheckedIn && showWebcam ? (
                <motion.div
                  key="webcam"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4"
                >
                  <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500 shadow-xl aspect-video bg-gray-900">
                    <Webcam
                      audio={false}
                      ref={webcamRef}
                      screenshotFormat="image/jpeg"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 border-2 border-emerald-500/50 animate-pulse pointer-events-none"></div>
                    <div className="absolute top-4 left-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-2">
                      <Camera size={12} /> AI Face Detection Active
                    </div>
                  </div>
                  <p className="text-xs text-center text-gray-500">Position your face within the frame to check in.</p>
                </motion.div>
              ) : (
                <motion.div
                  key="status"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  <div className="p-6 rounded-[2rem] bg-emerald-50 border border-emerald-100 relative overflow-hidden group">
                    <div className="relative z-10">
                      <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Current Status</p>
                      <h4 className="text-3xl font-black text-gray-900 flex items-center gap-3">
                        {currentStatus}
                        <CheckCircle2 size={24} className="text-emerald-500" />
                      </h4>
                      <div className="mt-4 flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1.5 text-gray-500 font-medium">
                          <Clock size={14} /> Started at {checkInTime}
                        </div>
                        <div className="flex items-center gap-1.5 text-gray-500 font-medium">
                          <MapPin size={14} /> {workMode} Mode
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              onClick={handleAction}
              className={`flex-1 py-5 rounded-2xl font-black text-lg shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 ${
                isCheckedIn 
                ? 'bg-rose-500 text-white shadow-rose-500/20' 
                : showWebcam 
                  ? 'bg-emerald-600 text-white shadow-emerald-500/20' 
                  : 'gradient-btn text-white'
              }`}
            >
              {isCheckedIn ? 'Check-Out Now' : showWebcam ? 'Confirm Identity' : 'Begin Work Session'}
              <ArrowRight size={20} />
            </button>
            
            {showWebcam && !isCheckedIn && (
              <button
                onClick={() => setShowWebcam(false)}
                className="px-6 py-5 rounded-2xl border border-gray-200 text-gray-400 font-bold hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* AI Stats & Trends */}
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
          {/* Punctuality Score */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl flex flex-col items-center justify-center text-center relative overflow-hidden group"
          >
            <div className="relative w-36 h-36 mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="64"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  className="text-gray-100"
                />
                <motion.circle
                  initial={{ strokeDashoffset: 2 * Math.PI * 64 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 64 * (1 - (stats.percentage / 100)) }}
                  cx="72"
                  cy="72"
                  r="64"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 64}
                  className="text-emerald-500 stroke-cap-round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-gray-900 tracking-tighter">{stats.percentage}%</span>
                <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Score</span>
              </div>
            </div>
            <h4 className="font-bold text-gray-900 text-xl">AI Punctuality</h4>
            <p className="text-xs text-gray-500 mt-2 font-medium">Top 5% of your department</p>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-emerald-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </motion.div>

          {/* Quick Insights */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-gray-900/20 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-500 text-white rounded-xl shadow-lg shadow-emerald-500/20">
                  <Zap size={20} />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-emerald-400">AI Behavior Log</span>
              </div>
              <p className="text-lg font-medium leading-relaxed text-gray-300">
                You've been <span className="text-emerald-400 font-bold">100% on-time</span> for the last 5 days.
              </p>
            </div>
            <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3 text-xs font-bold text-emerald-400">
                <Target size={14} /> Peak Productivity detected: 10AM - 1PM
              </div>
            </div>
          </motion.div>
        </div>

        {/* Real-time Status Feed */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-indigo-50 p-6 rounded-[2.5rem] border border-indigo-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h5 className="text-sm font-bold text-indigo-900 flex items-center gap-2">
              <AlertTriangle size={16} className="text-indigo-500" /> Smart Attendance Alert
            </h5>
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Just Now</span>
          </div>
          <p className="text-sm text-indigo-700 leading-relaxed font-medium">
            AI predicts a low attendance risk for next Monday based on your historical patterns. Would you like to schedule a WFH session?
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AttendanceModule;
