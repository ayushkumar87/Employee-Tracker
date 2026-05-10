import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Settings, LogOut, Bell, Sun, Moon, ChevronDown,
  Gift, CalendarCheck, TrendingUp, Edit3,
  Star, Trophy, Flame, CheckCircle2, X, Zap, Users
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useProfile } from '../../context/ProfileContext';
import { useRewards } from '../../context/RewardsContext';
import { usePerformance } from '../../context/PerformanceContext';
import { useAttendance } from '../../context/AttendanceContext';
import EditProfileModal from './EditProfileModal';

// ─── STAT PILL ────────────────────────────────────────────────────────────────
const StatPill = ({ icon: Icon, label, value, color }) => (
  <div className="flex flex-col items-center px-2.5 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
    <Icon size={13} className={color} />
    <span className="text-[11px] font-black text-white/90 mt-0.5 leading-none">{value}</span>
    <span className="text-[8px] font-bold text-white/50 uppercase tracking-wide mt-0.5">{label}</span>
  </div>
);

// ─── COMPLETION RING ──────────────────────────────────────────────────────────
const CompletionRing = ({ pct }) => {
  const r = 18, circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="relative w-12 h-12 shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3.5" />
        <circle cx="22" cy="22" r={r} fill="none" stroke="#10b981" strokeWidth="3.5"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[9px] font-black text-white leading-none">{pct}%</span>
        <span className="text-[7px] text-white/40 leading-none">profile</span>
      </div>
    </div>
  );
};

// ─── MENU ITEM ────────────────────────────────────────────────────────────────
const MenuItem = ({ icon: Icon, label, to, badge, onClick, danger, rightEl, desc }) => {
  const inner = (
    <motion.div
      whileHover={{ x: 2 }}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer group
        ${danger ? 'hover:bg-red-50' : 'hover:bg-gray-50'}`}
      onClick={onClick}
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all
        ${danger
          ? 'bg-red-50 text-red-400 group-hover:bg-red-100 group-hover:text-red-600'
          : 'bg-gray-100 text-gray-500 group-hover:bg-emerald-50 group-hover:text-emerald-600'
        }`}>
        <Icon size={14} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold leading-none ${danger ? 'text-red-500' : 'text-gray-700 group-hover:text-gray-900'}`}>{label}</p>
        {desc && <p className="text-[10px] text-gray-400 mt-0.5 truncate">{desc}</p>}
      </div>
      {badge !== undefined && badge > 0 && (
        <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[9px] font-black flex items-center justify-center shrink-0">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
      {rightEl}
    </motion.div>
  );
  return to
    ? <Link to={to} className="no-underline block" onClick={onClick}>{inner}</Link>
    : inner;
};

// ─── TOAST ────────────────────────────────────────────────────────────────────
export const Toast = ({ msg }) => (
  <AnimatePresence>
    {msg && (
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.9 }}
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[700] flex items-center gap-3 px-6 py-3.5 rounded-2xl shadow-2xl
          ${msg.type === 'success' ? 'bg-gray-900 text-white' : 'bg-red-600 text-white'}`}
      >
        {msg.type === 'success'
          ? <CheckCircle2 size={17} className="text-emerald-400 shrink-0" />
          : <X size={17} className="shrink-0" />}
        <span className="text-sm font-semibold">{msg.text}</span>
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── MAIN DROPDOWN ────────────────────────────────────────────────────────────
const NavbarProfileDropdown = () => {
  const { user, isAdmin } = useAuth();
  const { profile, darkMode, setDarkMode, toastMsg, logout } = useProfile();

  // ── Real data from actual contexts ──
  const { points, level, streak, levelDetails, badges } = useRewards();
  const { aiPerformanceData } = usePerformance();
  const { getAttendanceStats } = useAttendance();

  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const dropRef = useRef();

  // ── Derived real values ──
  const attendanceStats = getAttendanceStats();
  const attendancePct = attendanceStats.total > 0
    ? parseFloat(attendanceStats.percentage)
    : 0;
  const aiScore = aiPerformanceData?.score ?? 0;
  const rewardLevelTitle = levelDetails?.title ?? 'Beginner';
  const unlockedBadges = badges?.filter(b => b.unlocked).map(b => b.name) ?? [];
  const profileCompletion = profile.profileCompletion ?? 40;

  const displayName = user?.name || 'Employee';
  const displayEmail = user?.email || '';
  const avatarSeed = encodeURIComponent(displayName);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const close = () => setOpen(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    close();
    await new Promise(r => setTimeout(r, 700));
    logout();
    navigate('/login');
  };

  const MENU_ITEMS = isAdmin ? [
    {
      icon: Settings,
      label: 'Admin Settings',
      desc: 'System preferences & security',
      to: '/admin/settings',
    },
    {
      icon: Users,
      label: 'Manage Employees',
      desc: 'Add, edit, or suspend users',
      to: '/admin/employees',
    },
    {
      icon: Gift,
      label: 'Reward Manager',
      desc: 'Approve and grant points',
      to: '/admin/rewards',
    },
  ] : [
    {
      icon: User,
      label: 'My Profile',
      desc: `${displayName} • ${profile.designation || 'Employee'}`,
      to: '/dashboard',
    },
    {
      icon: Edit3,
      label: 'Edit Profile',
      desc: `${profileCompletion}% complete`,
      action: () => { close(); setShowEditModal(true); },
    },
    {
      icon: Gift,
      label: 'My Rewards',
      desc: `${(points ?? 0).toLocaleString()} points • Level ${level ?? 1}`,
      to: '/dashboard/rewards',
    },
    {
      icon: CalendarCheck,
      label: 'Attendance',
      desc: attendanceStats.total > 0
        ? `${attendancePct}% attendance (${attendanceStats.total} days)`
        : 'No records yet — check in!',
      to: '/dashboard/attendance',
    },
    {
      icon: TrendingUp,
      label: 'Performance',
      desc: `AI Score: ${aiScore}/100 • ${aiPerformanceData?.growth ?? '+0%'}`,
      to: '/dashboard/performance',
    },
    {
      icon: Bell,
      label: 'Notifications',
      desc: profile.notifications > 0 ? `${profile.notifications} unread alerts` : 'All caught up!',
      badge: profile.notifications,
      to: '/dashboard/ai-insights',
      action: () => { close(); navigate('/dashboard/ai-insights'); },
    },
    {
      icon: Settings,
      label: 'Settings',
      desc: 'Preferences & security',
      to: '/dashboard/gamification',
    },
  ];

  return (
    <>
      <Toast msg={toastMsg} />

      <AnimatePresence>
        {showEditModal && <EditProfileModal onClose={() => setShowEditModal(false)} />}
      </AnimatePresence>

      <div ref={dropRef} className="relative">
        {/* ── Trigger ── */}
        <motion.button
          onClick={() => setOpen(o => !o)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-2xl hover:bg-gray-100 transition-all border border-transparent hover:border-gray-200"
        >
          {/* Avatar circle */}
          <div className="relative shrink-0">
            <motion.div
              animate={{ boxShadow: open ? '0 0 0 3px rgba(16,185,129,0.4)' : '0 0 0 0px rgba(16,185,129,0)' }}
              transition={{ duration: 0.25 }}
              className="w-9 h-9 rounded-xl overflow-hidden bg-gradient-to-br from-emerald-400 to-teal-600"
            >
              {profile.avatar
                ? <img src={profile.avatar} alt={displayName} className="w-full h-full object-cover" />
                : <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`} alt={displayName} className="w-full h-full object-cover" />
              }
            </motion.div>
            {/* Pulsing online dot */}
            <motion.div
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ repeat: Infinity, duration: 2.2 }}
              className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"
            />
          </div>

          {/* Name + status */}
          <div className="hidden md:block text-left">
            <p className="text-xs font-bold text-gray-900 leading-none">{displayName}</p>
            <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">● Online</p>
          </div>

          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.22 }}>
            <ChevronDown size={13} className="text-gray-400" />
          </motion.div>
        </motion.button>

        {/* ── Dropdown ── */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: -6 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="absolute right-0 top-[calc(100%+10px)] w-[300px] bg-white rounded-[1.25rem] shadow-2xl border border-gray-100 overflow-hidden z-[500]"
              style={{ boxShadow: '0 20px 60px -10px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04)' }}
            >
              {/* ── Profile Card ── */}
              <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 px-4 pt-4 pb-12 overflow-hidden">
                <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-start justify-between mb-3 relative z-10">
                  <div className="flex items-center gap-3">
                    {/* Pulsing Avatar */}
                    <div className="relative">
                      <motion.div
                        animate={{ boxShadow: ['0 0 0 2px rgba(16,185,129,0.3)', '0 0 0 5px rgba(16,185,129,0.08)', '0 0 0 2px rgba(16,185,129,0.3)'] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white/20"
                      >
                        {profile.avatar
                          ? <img src={profile.avatar} alt={displayName} className="w-full h-full object-cover" />
                          : <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`} alt={displayName} className="w-full h-full object-cover" />
                        }
                      </motion.div>
                      <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-gray-900 rounded-full" />
                    </div>

                    <div>
                      <p className="text-white font-bold text-sm leading-tight">{displayName}</p>
                      <p className="text-emerald-400 text-[11px] font-medium">{isAdmin ? 'Super Admin' : (profile.designation || 'Employee')}</p>
                      <p className="text-gray-400 text-[10px]">{isAdmin ? 'System Operations' : (profile.department || 'Engineering')}</p>
                    </div>
                  </div>

                  {!isAdmin && <CompletionRing pct={profileCompletion} />}
                </div>

                {/* Real Stats */}
                {!isAdmin && (
                  <div className="grid grid-cols-4 gap-1.5 relative z-10">
                    <StatPill icon={Trophy} label="Level" value={rewardLevelTitle.split(' ')[0]} color="text-amber-400" />
                    <StatPill icon={CalendarCheck} label="Attend" value={`${attendancePct}%`} color="text-blue-400" />
                    <StatPill icon={TrendingUp} label="Score" value={aiScore} color="text-emerald-400" />
                    <StatPill icon={Flame} label="Streak" value={`${streak ?? 0}d`} color="text-orange-400" />
                  </div>
                )}
              </div>

              {/* ── Badges strip (real unlocked badges) ── */}
              {!isAdmin && unlockedBadges.length > 0 && (
                <div className="px-4 -mt-5 mb-1 relative z-10 flex gap-1.5 flex-wrap">
                  {unlockedBadges.slice(0, 3).map((b, i) => (
                    <motion.span
                      key={b}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: i * 0.06, type: 'spring', stiffness: 450 }}
                      className="flex items-center gap-1 px-2 py-1 bg-white rounded-lg shadow-md border border-gray-100 text-[10px] font-bold text-gray-700 whitespace-nowrap"
                    >
                      <Star size={8} className="text-amber-400" /> {b}
                    </motion.span>
                  ))}
                  {unlockedBadges.length === 0 && (
                    <span className="flex items-center gap-1 px-2 py-1 bg-white rounded-lg shadow-md border border-gray-100 text-[10px] font-bold text-gray-400">
                      <Zap size={8} /> No badges yet
                    </span>
                  )}
                </div>
              )}

              {/* ── Menu Items ── */}
              <div className="px-2 pt-1 pb-1 space-y-0.5">
                {MENU_ITEMS.map(({ icon, label, desc, to, badge, action }) => (
                  <MenuItem
                    key={label}
                    icon={icon}
                    label={label}
                    desc={desc}
                    to={action ? undefined : to}
                    badge={badge}
                    onClick={action ?? (() => close())}
                  />
                ))}
              </div>

              <div className="mx-3 border-t border-gray-100 my-1" />

              {/* ── Dark Mode Toggle ── */}
              <div className="px-2 py-1">
                <div
                  onClick={() => setDarkMode(d => !d)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 cursor-pointer group transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-100 group-hover:bg-indigo-50 text-gray-500 group-hover:text-indigo-600 flex items-center justify-center transition-all">
                    {darkMode ? <Sun size={14} /> : <Moon size={14} />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-700">{darkMode ? 'Light Mode' : 'Dark Mode'}</p>
                    <p className="text-[10px] text-gray-400">Toggle appearance</p>
                  </div>
                  <div className={`w-9 h-5 rounded-full relative transition-colors ${darkMode ? 'bg-indigo-500' : 'bg-gray-200'}`}>
                    <motion.div
                      animate={{ x: darkMode ? 18 : 2 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow"
                    />
                  </div>
                </div>
              </div>

              <div className="mx-3 border-t border-gray-100 my-1" />

              {/* ── Logout ── */}
              <div className="px-2 pb-2">
                <MenuItem
                  icon={LogOut}
                  label="Sign Out"
                  desc="Clear session & return to login"
                  danger
                  onClick={handleLogout}
                  rightEl={
                    loggingOut
                      ? <div className="w-3.5 h-3.5 border-2 border-red-300 border-t-red-500 rounded-full animate-spin shrink-0" />
                      : null
                  }
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default NavbarProfileDropdown;
