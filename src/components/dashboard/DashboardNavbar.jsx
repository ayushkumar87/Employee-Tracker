import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Rocket, Bell, Search, Menu, X,
  LayoutDashboard, CalendarCheck, TrendingUp,
  Gift, Coins, BrainCircuit, MessageSquare, Trophy, Award, Cpu
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import NavbarProfileDropdown from '../navbar/NavbarProfileDropdown';
import { useProfile } from '../../context/ProfileContext';

const navLinks = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Attendance', path: '/dashboard/attendance', icon: CalendarCheck },
  { name: 'Performance', path: '/dashboard/performance', icon: TrendingUp },
  { name: 'Rewards', path: '/dashboard/rewards', icon: Gift },
  { name: 'Bonuses', path: '/dashboard/bonuses', icon: Coins },
  { name: 'AI Insights', path: '/dashboard/ai-insights', icon: BrainCircuit },
  { name: 'Feedback', path: '/dashboard/feedback', icon: MessageSquare },
  { name: 'Leaderboard', path: '/dashboard/leaderboard', icon: Trophy },
  { name: 'Gamification', path: '/dashboard/gamification', icon: Award },
  { name: 'AI Tools', path: '/dashboard/ai-tools', icon: Cpu },
];

const DashboardNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { profile } = useProfile();

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm">
      <div className="w-full px-4 md:px-6">
        {/* ── SINGLE ROW: Logo | Nav Links | [spacer] | Actions + Avatar ── */}
        <div className="flex items-center h-[68px] gap-0">

          {/* ── Logo (shrink-0 so it never collapses) ── */}
          <Link to="/" className="flex items-center gap-2.5 no-underline text-gray-900 shrink-0 mr-4">
            <div className="w-9 h-9 gradient-btn rounded-xl flex items-center justify-center text-white shadow-md">
              <Rocket size={20} />
            </div>
            <span className="text-lg font-bold tracking-tight hidden lg:block">
              Reward<span className="text-emerald-600">AI</span>
            </span>
          </Link>

          {/* ── Desktop Nav Links — flex-1 + min-w-0 so they can shrink ── */}
          <div className="hidden xl:flex items-center gap-0.5 flex-1 min-w-0 overflow-hidden">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive =
                location.pathname === link.path ||
                (link.path !== '/dashboard' && location.pathname.startsWith(link.path));
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-2.5 py-2 text-[11px] font-semibold transition-all no-underline flex items-center gap-1 rounded-lg whitespace-nowrap shrink-0
                    ${isActive
                      ? 'text-emerald-600 bg-emerald-50'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                >
                  <Icon size={14} />
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute bottom-[-19px] left-0 right-0 h-[2px] bg-emerald-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Spacer (only on non-xl where nav links are hidden) ── */}
          <div className="flex-1 xl:hidden" />

          {/* ── Right Actions — shrink-0 so avatar NEVER gets pushed off ── */}
          <div className="flex items-center gap-1.5 shrink-0 ml-2">

            {/* Search — visible at md and above */}
            <div className="hidden md:flex items-center relative group">
              <Search className="absolute left-3 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={15} />
              <input
                type="text"
                placeholder="Search..."
                className="pl-9 pr-3 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all w-32 lg:w-44"
              />
            </div>

            {/* Notifications Bell */}
            <button className="relative p-2.5 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all">
              <Bell size={18} />
              {profile?.notifications > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1 right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full flex items-center justify-center text-[9px] font-black text-white"
                >
                  {profile.notifications > 9 ? '9+' : profile.notifications}
                </motion.span>
              )}
            </button>

            {/* ── Avatar Profile Dropdown — always visible ── */}
            <NavbarProfileDropdown />

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2.5 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white border-t border-gray-100 overflow-hidden shadow-lg"
          >
            <div className="p-3 grid grid-cols-2 gap-1">
              {navLinks.map((link) => {
                const isActive =
                  location.pathname === link.path ||
                  (link.path !== '/dashboard' && location.pathname.startsWith(link.path));
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-2.5 px-4 py-3 text-sm font-semibold rounded-xl transition-all no-underline
                      ${isActive
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
                      }`}
                  >
                    <link.icon size={16} />
                    {link.name}
                    {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Search */}
            <div className="px-4 pb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                <input
                  type="text"
                  placeholder="Search dashboard..."
                  className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default DashboardNavbar;
