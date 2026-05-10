import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, ShieldCheck, Bell, Moon, Sun, Save, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminSettingsPage = () => {
  const { user } = useAuth();
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({ leave: true, reward: true, performance: false, ai: true });
  const [saved, setSaved] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [aiPrompt, setAiPrompt] = useState('You are the RewardAI Admin Assistant. Be concise, professional, and data-driven.');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">System Settings</h1>
        <p className="text-gray-500 mt-1">Configure admin preferences, security, and AI behavior.</p>
      </div>

      {/* Admin Profile Card */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-emerald-50 overflow-hidden border-4 border-emerald-100 shrink-0">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="w-full h-full" />
        </div>
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-xl font-black text-gray-900">{user?.name || 'Super Admin'}</h2>
            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-emerald-100">SUPER_ADMIN</span>
          </div>
          <p className="text-sm text-gray-500">{user?.email || 'admin@rewardai.com'}</p>
          <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">
            Session Started: {user?.loginTime ? new Date(user.loginTime).toLocaleString() : '—'}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <ShieldCheck size={20} className="text-emerald-500" />
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Secure Session</span>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="p-2 bg-rose-50 text-rose-500 rounded-xl"><ShieldCheck size={18} /></div>
          Change Password
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { label: 'Current Password', key: 'current' },
            { label: 'New Password', key: 'newPw' },
            { label: 'Confirm Password', key: 'confirm' },
          ].map(f => (
            <div key={f.key}>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">{f.label}</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={pwForm[f.key]} onChange={e => setPwForm({...pwForm, [f.key]: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all pr-10"
                  placeholder="••••••••" />
                {f.key === 'current' && (
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="p-2 bg-amber-50 text-amber-500 rounded-xl"><Bell size={18} /></div>
          Notification Preferences
        </h3>
        <div className="space-y-4">
          {[
            { key: 'leave', label: 'Leave Requests', desc: 'Notify when employees submit leave requests' },
            { key: 'reward', label: 'Reward Redemptions', desc: 'Notify when employees redeem rewards' },
            { key: 'performance', label: 'Performance Alerts', desc: 'Notify on low performance scores' },
            { key: 'ai', label: 'AI Suggestions', desc: 'Notify when Gemini AI generates new insights' },
          ].map(n => (
            <div key={n.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div>
                <p className="text-sm font-bold text-gray-900">{n.label}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">{n.desc}</p>
              </div>
              <button
                onClick={() => setNotifications(prev => ({...prev, [n.key]: !prev[n.key]}))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifications[n.key] ? 'bg-emerald-500' : 'bg-gray-200'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${notifications[n.key] ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* AI Prompt Configuration */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="p-2 bg-indigo-50 text-indigo-500 rounded-xl"><Settings size={18} /></div>
          AI System Prompt
        </h3>
        <textarea
          rows={4}
          value={aiPrompt}
          onChange={e => setAiPrompt(e.target.value)}
          className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all resize-none font-mono"
        />
        <p className="text-[10px] text-gray-400 mt-3 font-bold uppercase tracking-widest">
          This prompt shapes all Gemini AI responses across the platform.
        </p>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <motion.button
          onClick={handleSave}
          whileTap={{ scale: 0.97 }}
          className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-sm transition-all shadow-lg ${saved ? 'bg-emerald-100 text-emerald-700 shadow-none' : 'bg-emerald-600 text-white shadow-emerald-500/20 hover:bg-emerald-700'}`}
        >
          {saved ? <CheckCircle2 size={18} /> : <Save size={18} />}
          {saved ? 'Settings Saved!' : 'Save All Settings'}
        </motion.button>
      </div>
    </div>
  );
};

export default AdminSettingsPage;
