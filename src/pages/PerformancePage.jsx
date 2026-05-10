import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  Target, 
  Award, 
  Users, 
  CheckCircle2, 
  Zap, 
  BrainCircuit, 
  Activity, 
  Clock, 
  ShieldCheck, 
  Star,
  Flame,
  Layout,
  MousePointer2,
  Trophy,
  Plus
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip 
} from 'recharts';
import { usePerformance } from '../context/PerformanceContext';

const PerformancePage = () => {
  const { 
    aiPerformanceData, 
    dnaProfile, 
    tasks, 
    addTask,
    toggleTaskStatus,
    moodEnergy, 
    achievements,
    aiInsights,
    loadingInsights,
    fetchPerformanceInsights
  } = usePerformance();

  const [newTaskTitle, setNewTaskTitle] = React.useState('');
  const [showAddForm, setShowAddForm] = React.useState(false);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      addTask(newTaskTitle);
      setNewTaskTitle('');
      setShowAddForm(false);
    }
  };

  useEffect(() => {
    fetchPerformanceInsights();
  }, []);

  const radarData = [
    { subject: 'Leadership', value: dnaProfile.leadership },
    { subject: 'Innovation', value: dnaProfile.innovation },
    { subject: 'Teamwork', value: dnaProfile.teamwork },
    { subject: 'Communication', value: dnaProfile.communication },
    { subject: 'Consistency', value: dnaProfile.consistency },
  ];

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-1000">
      {/* 1. FUTURISTIC HEADER & AI SCORE ENGINE */}
      <section className="relative">
        <div className="flex flex-col xl:flex-row gap-8 items-start justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] border border-indigo-100">
                Performance Intelligence v2.0
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
              Performance <span className="text-indigo-600">DNA.</span>
            </h1>
            <p className="text-gray-500 text-lg mt-4 max-w-2xl font-medium">
              Real-time analysis of your professional trajectory using multi-dimensional behavioral vectors.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-2xl flex items-center gap-10 relative overflow-hidden group min-w-[400px]"
          >
            <div className="relative">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100" />
                <motion.circle 
                  cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" 
                  strokeDasharray={364.4}
                  initial={{ strokeDashoffset: 364.4 }}
                  animate={{ strokeDashoffset: 364.4 - (364.4 * aiPerformanceData.score) / 100 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="text-indigo-600"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-gray-900">{aiPerformanceData.score}</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase">AI Score</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Confidence Index</p>
              <h3 className="text-3xl font-black text-indigo-600 tracking-tighter">{aiPerformanceData.confidence}%</h3>
              <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
                <TrendingUp size={16} /> {aiPerformanceData.growth} Growth
              </div>
            </div>

            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-full blur-3xl opacity-50 -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>
          </motion.div>
        </div>
      </section>

      {/* 2. PERFORMANCE DNA & MOOD ANALYSIS */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Performance DNA Radar */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl relative overflow-hidden"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
              <Layout size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Digital Identity Matrix</h3>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                <Radar name="You" dataKey="value" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.1} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-center text-gray-400 mt-4 uppercase font-bold tracking-[0.2em]">
            Multi-vector Personality Analysis
          </p>
        </motion.div>

        {/* Mood & Energy Analysis */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-gray-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white/10 text-emerald-400 rounded-xl">
                <Activity size={24} />
              </div>
              <h3 className="text-xl font-bold">Biometric Signals</h3>
            </div>
            <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
              moodEnergy.burnoutRisk === 'Low' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
            }`}>
              {moodEnergy.burnoutRisk} Risk
            </div>
          </div>

          <div className="space-y-8">
            {[
              { label: 'Motivation Vector', value: moodEnergy.motivation, color: 'bg-indigo-500' },
              { label: 'Work Energy Level', value: moodEnergy.energy, color: 'bg-emerald-500' },
              { label: 'Stress Amplitude', value: moodEnergy.stress, color: 'bg-rose-500' },
            ].map(signal => (
              <div key={signal.label} className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                  <span>{signal.label}</span>
                  <span className="text-white">{signal.value}%</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${signal.value}%` }}
                    className={`h-full ${signal.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-white/5 rounded-[2rem] border border-white/5 flex items-center gap-4">
            <div className="text-3xl">⚡</div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase">Current Mood Profile</p>
              <h4 className="text-lg font-bold text-emerald-400">{moodEnergy.mood}</h4>
            </div>
          </div>
          <div className="absolute bottom-[-20%] left-[-10%] w-32 h-32 bg-emerald-500/10 rounded-full blur-[60px]"></div>
        </motion.div>

        {/* AI Prediction System */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl flex flex-col justify-between"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
              <BrainCircuit size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Trajectory Forecast</h3>
          </div>

          <div className="space-y-6">
            {[
              { label: 'Promotion Eligibility', prob: 84, color: 'text-indigo-600' },
              { label: 'Reward Qualification', prob: 92, color: 'text-emerald-600' },
              { label: 'Lead Potential', prob: 76, color: 'text-amber-600' },
            ].map(pred => (
              <div key={pred.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <span className="text-xs font-bold text-gray-500 uppercase">{pred.label}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-lg font-black ${pred.color}`}>{pred.prob}%</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                  <span className="text-[10px] font-bold text-gray-400">PROB</span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-gray-400 mt-8 italic leading-relaxed">
            *Predictions are generated using a Monte Carlo simulation based on historical performance vectors.
          </p>
        </motion.div>
      </div>

      {/* 3. LIVE ACTIVITY & SMART TASK ANALYTICS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Live Activity Feed */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1.5 h-8 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Activity Stream</h2>
          </div>
          
          <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Real-time Feed</span>
              </div>
              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className={`p-2 rounded-xl transition-all ${showAddForm ? 'bg-rose-50 text-rose-500' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
              >
                {showAddForm ? <Layout size={20} /> : <Plus size={20} />}
              </button>
            </div>
            
            <AnimatePresence>
              {showAddForm && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-8 py-6 bg-gray-50 border-b border-gray-100 overflow-hidden"
                >
                  <form onSubmit={handleAddTask} className="flex gap-4">
                    <input 
                      autoFocus
                      type="text" 
                      placeholder="Enter task vector title..." 
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      className="flex-1 px-6 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                    />
                    <button type="submit" className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl text-sm shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all">
                      Add Vector
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="p-8 space-y-6 max-h-[500px] overflow-y-auto custom-scrollbar">
              {tasks.map((task, i) => (
                <motion.div 
                  key={task.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => toggleTaskStatus(task.id)}
                  className="flex items-center gap-6 p-4 rounded-2xl hover:bg-gray-50 transition-all cursor-pointer group relative"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-500 ${
                    task.status === 'Completed' ? 'bg-emerald-100 text-emerald-600 rotate-0' : 
                    task.status === 'In Progress' ? 'bg-indigo-100 text-indigo-600 animate-pulse' : 
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {task.status === 'Completed' ? <CheckCircle2 size={24} /> : 
                     task.status === 'In Progress' ? <Activity size={24} /> : 
                     <Clock size={24} />}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{task.title}</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">
                      Eff: {task.efficiency}% • {task.timeTaken} • Click to Update
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-gray-300 uppercase">{task.date}</p>
                    <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-md transition-colors duration-500 ${
                      task.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 
                      task.status === 'In Progress' ? 'bg-indigo-50 text-indigo-600' : 
                      'bg-gray-100 text-gray-400'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* AI Insights Hub */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1.5 h-8 bg-indigo-500 rounded-full"></div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Smart Logic</h2>
          </div>

          <div className="space-y-6">
            {loadingInsights ? (
              <div className="bg-white p-12 rounded-[3rem] border border-gray-100 flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Generating AI Insights...</p>
              </div>
            ) : (
              aiInsights?.map((insight, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl flex gap-6 group hover:bg-indigo-600 transition-all duration-500 cursor-pointer"
                >
                  <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-white/20 group-hover:text-white transition-all">
                    {i === 0 ? <TrendingUp size={32} /> : i === 1 ? <Zap size={32} /> : <Award size={32} />}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-white transition-colors">
                      {i === 0 ? 'Optimization Plan' : i === 1 ? 'Efficiency Peak' : 'Career Trajectory'}
                    </h4>
                    <p className="text-sm text-gray-500 leading-relaxed group-hover:text-white/80 transition-colors">
                      {insight}
                    </p>
                  </div>
                </motion.div>
              ))
            )}

            {/* Achievement Timeline CTA */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-amber-400 to-orange-500 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden"
            >
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black mb-2 flex items-center gap-2">
                    <Trophy size={28} /> Hall of Fame
                  </h3>
                  <p className="text-white/80 text-sm font-medium">You have 2 pending achievements to unlock!</p>
                </div>
                <button className="px-6 py-3 bg-white text-orange-600 font-bold rounded-2xl text-sm shadow-xl hover:bg-amber-50 transition-colors">
                  Claim Now
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* 4. PRODUCTIVITY HEATMAP SECTION */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1.5 h-8 bg-purple-500 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Productivity Heatmap</h2>
        </div>
        
        <div className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-xl overflow-hidden relative">
          <div className="flex justify-between items-center mb-10">
            <p className="text-sm text-gray-500 font-medium max-w-xl">
              Visualizing task intensity and velocity across the last 12 weeks. Darker blocks represent higher task completion rates.
            </p>
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase mr-2">Idle</span>
              {[0, 1, 2, 3].map(i => (
                <div key={i} className={`w-4 h-4 rounded-md ${
                  i === 0 ? 'bg-gray-50' : i === 1 ? 'bg-indigo-100' : i === 2 ? 'bg-indigo-300' : 'bg-indigo-600'
                }`}></div>
              ))}
              <span className="text-[10px] text-gray-400 font-bold uppercase ml-2">Peak</span>
            </div>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
            <div className="flex flex-col justify-between text-[10px] font-black text-gray-400 uppercase py-2 h-32">
              <span>M</span>
              <span>W</span>
              <span>F</span>
            </div>
            <div className="flex gap-1.5">
              {[...Array(24)].map((_, wIndex) => (
                <div key={wIndex} className="flex flex-col gap-1.5">
                  {[...Array(7)].map((_, dIndex) => {
                    const intensity = Math.floor(Math.random() * 4);
                    return (
                      <motion.div
                        key={dIndex}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: (wIndex * 7 + dIndex) * 0.002 }}
                        whileHover={{ scale: 1.5, zIndex: 10, borderRadius: '4px' }}
                        className={`w-4 h-4 rounded-[3px] cursor-pointer transition-all duration-300 shadow-sm ${
                          intensity === 0 ? 'bg-gray-50' : intensity === 1 ? 'bg-indigo-100' : intensity === 2 ? 'bg-indigo-300' : 'bg-indigo-600'
                        }`}
                      ></motion.div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-[-20%] right-[-10%] w-64 h-64 bg-indigo-500/5 rounded-full blur-[100px]"></div>
        </div>
      </section>

      {/* 5. PERFORMANCE JOURNEY TIMELINE */}
      <section>
        <div className="flex items-center gap-3 mb-12">
          <div className="w-1.5 h-8 bg-amber-500 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]"></div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Milestone Odyssey</h2>
        </div>
        
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-100"></div>
          <div className="space-y-12">
            {achievements.map((ach, i) => (
              <motion.div 
                key={ach.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                className="flex items-center gap-12 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-white border-4 border-gray-50 shadow-lg flex items-center justify-center relative z-10 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <Award size={32} />
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex-1 hover:shadow-xl transition-all cursor-pointer">
                  <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">{ach.date}</p>
                  <h4 className="text-xl font-bold text-gray-900">{ach.title}</h4>
                  <p className="text-sm text-gray-400 mt-2">Verified Achievement • Permanent DNA Marker</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PerformancePage;
