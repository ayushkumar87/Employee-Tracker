import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Star, BrainCircuit, Trophy, ChevronUp, Loader2 } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
import { getGeminiResponse } from '../../services/geminiService';

const employees = [
  { id: 1, name: 'John Doe', dept: 'Engineering', score: 92, attendance: 96, tasks: 88, avatar: '1' },
  { id: 2, name: 'Sarah Miller', dept: 'Design', score: 95, attendance: 100, tasks: 94, avatar: '2' },
  { id: 3, name: 'Mike Ross', dept: 'Sales', score: 88, attendance: 90, tasks: 85, avatar: '3' },
  { id: 4, name: 'Alice Johnson', dept: 'Engineering', score: 90, attendance: 94, tasks: 91, avatar: '4' },
];

const AdminPerformancePage = () => {
  const [selected, setSelected] = useState(employees[0]);
  const [insight, setInsight] = useState('');
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [ratings, setRatings] = useState({});

  const radarData = [
    { subject: 'Score', value: selected.score },
    { subject: 'Attendance', value: selected.attendance },
    { subject: 'Tasks', value: selected.tasks },
    { subject: 'Punctuality', value: Math.round((selected.attendance + selected.score) / 2) },
    { subject: 'Teamwork', value: Math.round(selected.tasks * 0.95) },
  ];

  const fetchInsight = async () => {
    setLoadingInsight(true);
    try {
      const prompt = `Act as an HR Analytics AI. Generate a 2-sentence professional performance insight for ${selected.name} (Dept: ${selected.dept}): Score=${selected.score}/100, Attendance=${selected.attendance}%, Tasks=${selected.tasks}%. Include one improvement suggestion. Keep it concise and professional.`;
      const res = await getGeminiResponse(prompt);
      setInsight(res);
    } catch {
      setInsight(`${selected.name} demonstrates strong performance metrics. Consider increasing cross-team collaboration for further growth.`);
    } finally {
      setLoadingInsight(false);
    }
  };

  useEffect(() => { fetchInsight(); }, [selected.id]);

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Performance Review</h1>
        <p className="text-gray-500 mt-1">AI-powered employee performance analytics and comparison.</p>
      </div>

      {/* Employee Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {employees.map(emp => (
          <motion.button
            key={emp.id}
            whileHover={{ y: -3 }}
            onClick={() => setSelected(emp)}
            className={`p-5 rounded-2xl border text-left transition-all ${selected.id === emp.id ? 'border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-500/10' : 'border-gray-100 bg-white hover:border-gray-200'}`}
          >
            <div className="flex items-center gap-3 mb-3">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${emp.avatar}`} alt="" className="w-10 h-10 rounded-xl bg-gray-50" />
              <div>
                <p className="text-sm font-bold text-gray-900 leading-none">{emp.name}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">{emp.dept}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className={`text-lg font-black ${selected.id===emp.id?'text-emerald-600':'text-gray-900'}`}>{emp.score}</div>
              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{width:`${emp.score}%`}} />
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Radar Chart */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl"><TrendingUp size={20} /></div>
            <h3 className="text-lg font-bold text-gray-900">Performance DNA — {selected.name}</h3>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                <Radar dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight */}
        <div className="lg:col-span-2 bg-gray-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-6 text-emerald-400">
              <BrainCircuit size={24} />
              <span className="text-xs font-bold uppercase tracking-widest">Gemini AI Performance Insight</span>
            </div>
            <h3 className="text-xl font-bold mb-6">{selected.name} · {selected.dept}</h3>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: 'AI Score', value: `${selected.score}/100` },
                { label: 'Attendance', value: `${selected.attendance}%` },
                { label: 'Task Rate', value: `${selected.tasks}%` },
              ].map(m => (
                <div key={m.label} className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{m.label}</p>
                  <h4 className="text-xl font-black text-emerald-400">{m.value}</h4>
                </div>
              ))}
            </div>

            {loadingInsight ? (
              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl">
                <Loader2 size={18} className="animate-spin text-emerald-400" />
                <p className="text-sm text-gray-500">Generating AI insight...</p>
              </div>
            ) : (
              <div className="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                <p className="text-sm text-gray-300 leading-relaxed">{insight}</p>
              </div>
            )}
          </div>

          <div className="mt-8 flex gap-4 relative z-10">
            <button
              onClick={() => setRatings(prev => ({...prev, [selected.id]: 'Top Performer'}))}
              className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 transition-all flex items-center justify-center gap-2"
            >
              <Trophy size={16} /> {ratings[selected.id] || 'Mark Top Performer'}
            </button>
            <button
              onClick={fetchInsight}
              className="px-4 py-3 rounded-xl bg-white/10 text-white font-bold text-xs hover:bg-white/20 transition-all"
            >
              Refresh AI
            </button>
          </div>
          <div className="absolute top-[-10%] right-[-5%] w-32 h-32 bg-emerald-500/10 rounded-full blur-[60px]" />
        </div>
      </div>

      {/* Full Rankings Table */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">Team Performance Rankings</h3>
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <ChevronUp size={14} className="text-emerald-500" /> Sorted by AI Score
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50">
              <tr>{['Rank','Employee','Department','Score','Attendance','Tasks','Rating'].map(h=><th key={h} className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[...employees].sort((a,b)=>b.score-a.score).map((emp, i) => (
                <tr key={emp.id} className={`hover:bg-gray-50/30 transition-colors ${selected.id===emp.id?'bg-emerald-50/30':''}`} onClick={()=>setSelected(emp)}>
                  <td className="px-8 py-5">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black ${i===0?'bg-amber-100 text-amber-600':i===1?'bg-gray-100 text-gray-600':'bg-orange-50 text-orange-600'}`}>{i+1}</div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${emp.avatar}`} alt="" className="w-9 h-9 rounded-xl bg-gray-50" />
                      <span className="text-sm font-bold text-gray-900">{emp.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm text-gray-500">{emp.dept}</td>
                  <td className="px-8 py-5 text-sm font-black text-emerald-600">{emp.score}/100</td>
                  <td className="px-8 py-5 text-sm font-bold text-gray-700">{emp.attendance}%</td>
                  <td className="px-8 py-5 text-sm font-bold text-gray-700">{emp.tasks}%</td>
                  <td className="px-8 py-5">
                    {ratings[emp.id] ? (
                      <span className="px-3 py-1 rounded-lg text-[10px] font-bold uppercase bg-amber-50 text-amber-600 border border-amber-100">{ratings[emp.id]}</span>
                    ) : (
                      <span className="text-[10px] text-gray-300 font-bold uppercase">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPerformancePage;
