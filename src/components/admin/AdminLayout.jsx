import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  Gift, 
  TrendingUp, 
  Settings, 
  Bell, 
  Search, 
  LogOut, 
  Menu, 
  X,
  Sun,
  Moon,
  BrainCircuit,
  Coins,
  MessageSquare,
  Wallet,
  Briefcase,
  Activity
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import NavbarProfileDropdown from '../navbar/NavbarProfileDropdown';

const adminLinks = [
  { name: 'Overview', path: '/admin', icon: LayoutDashboard },
  { name: 'Employees', path: '/admin/employees', icon: Users },
  { name: 'Candidates', path: '/admin/candidates', icon: Briefcase },
  { name: 'Attendance', path: '/admin/attendance', icon: CalendarCheck },
  { name: 'My Attendance', path: '/admin/my-attendance', icon: Activity },
  { name: 'Reward Manager', path: '/admin/rewards', icon: Coins },
  { name: 'Bonuses', path: '/admin/bonuses', icon: Wallet },
  { name: 'Performance', path: '/admin/performance', icon: TrendingUp },
  { name: 'Feedback Hub', path: '/admin/feedback', icon: MessageSquare },
  { name: 'AI Monitor', path: '/admin/ai-insights', icon: BrainCircuit },
  { name: 'Settings', path: '/admin/settings', icon: Settings },
];

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-950 text-white' : 'bg-[#f8fafc] text-gray-900'}`}>
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className={`fixed left-0 top-0 h-full z-[150] border-r transition-colors duration-300 ${
          darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100 shadow-xl shadow-gray-200/20'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="h-20 flex items-center px-6 gap-3">
            <div className="w-10 h-10 gradient-btn rounded-xl flex items-center justify-center text-white shrink-0">
              <Gift size={24} />
            </div>
            <AnimatePresence>
              {sidebarOpen && (
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xl font-bold tracking-tight whitespace-nowrap"
                >
                  Reward<span className="text-emerald-600">AI</span> <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 bg-gray-100 px-1.5 py-0.5 rounded">Admin</span>
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {adminLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all no-underline group relative ${
                    isActive 
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
                      : darkMode 
                        ? 'text-gray-400 hover:bg-gray-800 hover:text-white' 
                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon size={22} className={isActive ? 'text-white' : 'group-hover:scale-110 transition-transform'} />
                  <AnimatePresence>
                    {sidebarOpen && (
                      <motion.span 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="text-sm font-bold whitespace-nowrap"
                      >
                        {link.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {!sidebarOpen && (
                    <div className="absolute left-16 px-3 py-1 bg-gray-900 text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      {link.name}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-gray-100">
            <button 
              onClick={handleLogout}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-bold text-sm`}
            >
              <LogOut size={22} />
              {sidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main 
        className="transition-all duration-300 min-h-screen flex flex-col"
        style={{ paddingLeft: sidebarOpen ? 280 : 80 }}
      >
        {/* Top Navbar */}
        <header className={`h-20 fixed top-0 right-0 z-[100] border-b flex items-center justify-between px-8 transition-all duration-300 ${
          darkMode ? 'bg-gray-950 border-gray-800' : 'bg-white/80 backdrop-blur-xl border-gray-100'
        }`}
        style={{ left: sidebarOpen ? 280 : 80 }}
        >
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`p-2 rounded-xl transition-all ${
                darkMode ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-50 text-gray-500'
              }`}
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            {/* Search */}
            <div className="relative group hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search global records..." 
                className={`pl-10 pr-4 py-2 rounded-xl text-sm transition-all w-64 focus:outline-none focus:ring-4 ${
                  darkMode 
                    ? 'bg-gray-900 border-gray-800 text-white focus:ring-emerald-500/10 focus:border-emerald-500' 
                    : 'bg-gray-50 border-gray-100 focus:ring-emerald-500/10 focus:bg-white focus:border-emerald-500'
                }`}
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-xl transition-all ${
                darkMode ? 'text-amber-400 hover:bg-gray-800' : 'text-gray-500 hover:bg-gray-50 hover:text-emerald-600'
              }`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="p-2.5 text-gray-500 hover:bg-gray-50 rounded-xl relative transition-all">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
            </button>

            <div className="pl-4 border-l border-gray-100 flex items-center">
              <NavbarProfileDropdown />
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="pt-28 pb-12 px-8 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
